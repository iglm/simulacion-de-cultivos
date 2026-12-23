🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# 作物模拟（Simulación de Cultivos）

一款类似 *Cities: Skylines* 但关于**咖啡农艺**的游戏：你是乡村村落（vereda）的农艺市长，修建道路、房屋、仓库、咖啡湿法加工站（beneficio）、苗圃、水箱、围栏、咖啡地块、大蕉（plátano）以及咖啡+大蕉间作、遮阴和灌溉；施用腐殖酸和施肥；控制咖啡果小蠹和咖啡叶锈病；并在气候、咖啡价格和信贷中生存。

**作者：Lucas Mateo Tabares Franco** · v0.7.1 手机可玩地图（检查器和图例在地图外，下滑到工具时地图固定，触摸不移动页面；电视/手柄完好），基于游戏化 Conceptos Informáticos v0.7.0、分类菜单 v0.6.1 和 Text3D props v0.6.0 · 100% 本地自主（2026-12-14）· MIT 许可证

📄 **完整说明 v0.3.0（PDF，21 页，带截图）：** [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) — 在无先前上下文时请另一 AI 提意见的文档：概念、机制、20 个工具、46 个带来源/标签的参数、Xbox 架构、限制、路线图和批评问题。v0.3.1 增加第 1 步，v0.3.2 第 2 步，v0.3.3 第 3 步，v0.4.0 规模跃升，v0.4.1 第 5 步，v0.4.2 Xbox/TV/MSIX，v0.4.3 第 7 步质量，v0.5.0 连续地图，v0.5.1 制图渲染，v0.6.0 下述 Text3D props。

## 立即游玩（无需安装）

- **单个文件：** 在任何浏览器（PC、手机、电视）打开 `Simulacion-de-Cultivos-jugable.html`。
- **PWA 文件夹：** 通过 HTTPS 或本地提供此文件夹：`python3 -m http.server 8000` 并打开 `http://localhost:8000/`。作为 PWA 可安装并离线运行（service worker + 本地存档）。

## 操作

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

为电视设计的界面：5% 安全区（TV safe area）、高对比黄色可见焦点（双边框光标和 `.pad-focus` 按钮）、大文字、紧凑布局和始终可见的状态栏（工具、图层、距离、速度和光标），以及无重复块的合并卡片。

**一致 HUD v0.4.3（第 7 步）：**单一来源（`hudSummary`）用于自有公顷、咖啡当量、已种植物、苗圃幼苗和工人：开局 0.08 ha ≈ 400 棵树（0.08 × 5,000/ha），苗圃 400 咖啡苗 + 120 大蕉苗，所需工人/容量；购买一公顷变为 1.08 ha ≈ 5,400。无地块、森林和溪流的格子不显示小蠹/锈病/香蕉叶斑病/象鼻虫压力（健康图层灰色 = 不适用），每个地块只显示其作物的害虫。

**本地存档 v2（v0.4.2）：**带版本和 UI 自动存档——已购土地/公顷、每地块距离、年龄/阶段、厄尔尼诺/拉尼娜气候、速度、光标/相机/图层/工具/面板——并迁移旧的平面存档和旧键 `vereda-viva` 而不破坏游戏；损坏的存档开始新游戏。

**MSIX / Dev Mode：**配置在 [`msix/partner-center.json`](msix/partner-center.json)（占位符 `REPLACE_WITH_*`：Identity/Publisher 从 Partner Center 精确复制，永不编造），完整清单在 [`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md)，不发布任何东西。

**第 A 步（加固 v0.5.0）：**service worker 在 `activate` 清除旧缓存，MSIX 对齐 `0.6.0.0` 而不触碰 Identity/Publisher/URL，`localStorage` 失败时显示可见的 `save-warning` 且不改变游戏，并有清除、存档错误、版本一致和手柄无孤立动作的测试。清单在 `docs/XBOX-DEV-MODE-MSIX.md`。

## v0.6.0 — Text3D props：真正的建筑，不是表情符号

![Text3D props v0.6.0](captura-paso10.png)

房屋、仓库、湿法加工站、苗圃、水箱和围栏不再是棱柱上的表情符号：它们是由 [Text3D Engine](https://github.com/iglm/text3d-engine) 生成的**真实参数化几何**，这是作者自己的文本 3D 引擎（MIT 许可证）。每件源自一行 DSL——`casa(ancho=6, fondo=5) | rotar(grados=180)`、`beneficiadero(ancho=6.4, fondo=4.6)`、`tanque(radio=1.0, alto=2.0)`、`cerca(largo=9, postes=5)`、`vivero(ancho=5.2, fondo=3.6, filas=2)`——带语义部件（屋顶、料斗、盖子、横杆、遮阴布）。网格（1,228 个三角形）**烘焙在 `props-text3d.js` 中**：游戏在 canvas 上等距投影，去除背面、按法线着色并按画家顺序绘制，不依赖引擎、无网络、无 GPL 依赖。用引擎本地副本一条命令即可重新生成 props：`python3 tools/generar-props-text3d.py --motor <ruta>`。

两个带效果的新建筑（标签：游戏平衡）：**水箱**（$1,600）给邻近地块 +10 湿度并缓冲干月的惩罚；**围栏**（$500）降低邻近地块的小蠹和象鼻虫压力。总计：23 个工具。

## v0.5.1 — 连续制图渲染

![制图渲染 v0.5.1](captura-paso9.png)

通过高程双线性插值（`elevationAt`）的连续地形表面、按梯度/坡向的山体阴影和 marching squares 等高线（`contourSegments`），没有硬边菱形。溪流和道路绘为平滑的 Catmull-Rom 折线；咖啡、大蕉、间作、遮阴和森林按年龄、健康、种植距离和缩放时的渐进细节变化密度/高度。六个主题图层（`normal`、`suelo`、`sanidad`、`humedad`、`aptitud`、`tierra`）带渐变和清晰图例；正常视图无重复 `$` 符号：确切价格在浮动的上下文检查器或土地图层中。地图上极简浮动 HUD（检查器 + 图例），Xbox/键盘/鼠标操作和本地存档完好，100% 无服务器自主。

## v0.5.0 — 真实农场的连续地图

视图不再像带卡片的网格：连续制图地图，有中央山谷、缓坡和山坡、高山、河岸/溪流、保护林、村路、等高线、区域标签、指南针、比例尺和检查网格。平滑相机可平移、缩放 0.65–2.6×、倾斜/起伏 28–78%（拖动、滚轮、`[ ]`、LT/RT 和右摇杆），HUD 干净，横向调色板。

**土地价值因地理而异：**按区域、坡度、海拔（咖啡最佳 1,200–1,800 m；大蕉 0–1,600）、与水和道路的距离定价及咖啡/大蕉潜力。基础种子中价值为每 0.1 ha $700 至 $2,800；一块示例优质平地值 $2,600，而陡峭高山为 $650。溪流和森林受保护，无价格。

**100% 本地自主：**地图、模拟、气候、苗圃、年龄、距离、经济和存档在设备上运行，无连接或外部服务器。没有要维护的端点、同步或部署。

## 机制（按月模拟，6 年任期）

- **资本与信贷 v0.4.1：**舒适的初始资本 **$50,000** 和从一开始 **$60,000** 信贷额度，年化按月 1.5%/月，面板/HUD 显示可用额度，以便在约 400 棵树的初始土地上不窒息地购买公顷和基础设施。信贷按钮 +$10,000，还款 $5,000。
- **建设：**道路（连通性 +15% 产量）、房屋（劳动力）、仓库（更少损失）、湿法加工（咖啡 +35%）、苗圃（更便宜、更健康的种植）、遮阴、灌溉。
- **地块：**咖啡、大蕉（月收入）和咖啡+大蕉间作；咖啡 18 个月首次收获、36 个月丰产；大蕉 9–12 个月起（图书数据）。
- **土壤/肥力：**单种咖啡会耗竭；大蕉、间作、遮阴和腐殖酸可恢复。施肥带来暂时提升。
- **健康 v0.3.3（第 3 步）：**综合管理，无魔法方案。咖啡：**小蠹**行动阈值 **5%** 受害果，**锈病**阈值 **10%** 发病率，按气候/湿度、遮阴、修剪、营养、诱捕和复采逐月演变。大蕉/间作：**香蕉叶斑病**选择性去叶，**开花留 8–9 片叶、收获 ≥5 片**（过度去叶被拒绝），**象鼻虫**用卫生诱捕和健康材料，**香蕉枯萎病（moko）**仅靠根除/卫生。腐殖酸适度改善土壤/根系，**不治**叶斑病、象鼻虫或 moko；锈病控制不治叶斑病，去叶不治象鼻虫/moko。农事只在该做处做：咖啡平茬 **60+ 个月**、**18 个月**恢复，修剪暂时效果 6 个月，石灰将 pH 推向 **5.5**，已达目标则拒绝。🩺 面板和检查说明**主要问题**、其相对于阈值的水平和**攻击病因的农事**；健康图层按作物绘真实压力，红点标记警报。
- **规模与土地 v0.4.0：**开局 **0.08 ha 已启用 ≈ 400 棵树**（0.08 × 5,000 咖啡/ha），苗圃 400 咖啡苗。地图其余部分需购买：**购买土地**工具（按适宜性和坡度的 0.1 ha 格）、**购买一公顷**按钮（10 格有折扣），或在非自有土地上建设时先购买。溪流/保护林不能买来建设。HUD 和面板显示公顷和树容量。
- **ENSO 气候 v0.4.0：**中性 / **厄尔尼诺**（降雨 ×0.55，+1.5 °C，无灌溉时大蕉敏感）/ **拉尼娜**（降雨 ×1.45，更多锈病和叶斑病，坡面侵蚀）阶段，地图可见晴/多云/雨。
- **海拔 v0.4.0：**每地块有海拔且效果真实：咖啡最佳 **1200–1800**，大蕉 **0–1600**；超出范围生长和生产力下降，另加坡度适宜性。
- **苗圃与年龄 v0.4.0：**带质量的咖啡/大蕉苗库存；苗圃建筑每月生产材料，种植消耗自有库存（初始健康更好）或外部材料。每地块有自己的**幼年 / 生长 / 生产 / 成年**阶段、营养、年龄、收获和健康。
- **3D 视图 v0.4.0：**等距地图按海拔起伏、侧面、植物体积/高度按年龄和作物、建筑有体积、待售土地以 🧭 变暗、动画雨和按气候的太阳。纯逻辑保持分离且可在 Node 测试；canvas/手柄只是视觉层。
- **基础气候：**咖啡区式季节性月降雨；干月无灌溉受罚，降雨过多锈病上升。
- **收获：**咖啡 4–5 月和 10–11 月（干羊皮纸咖啡载荷，游戏单位）；咖啡价格随机游走。
- **劳动力：**每种作物/建筑需要日工；房屋不足，一切产量降低。
- **地形 v0.3.0：**每格有海拔、坡度、pH、湿度和咖啡/大蕉适宜性；溪流和保护林不可建，保护邻近水/土。
- **农事 v0.3.0：**成年咖啡平茬、修剪、选择性去叶、永久小蠹诱捕和按 pH 施石灰。
- **图层 v0.3.0：**正常、土壤、健康、湿度和适宜性，带小地图和缩放。
- **节奏 v0.4.1：**暂停规划；**正常**每 1.6 秒 1 个月，**快速**每 0.8 秒，**Turbo** 每约 0.27 秒（月如分钟），也可按 X/空格逐月推进。
- **引导任务 v0.3.1（前 10 分钟）：**达到 3 块大蕉/间作（早期现金流）、3 块咖啡/间作（未来），应用 2 项文化管理农事（去叶 8–9 片、修剪、诱捕或石灰），在溪流/森林旁或坡面种遮阴；每项支付一次性 $300 奖金，与 72 个月任期共存。
- **教育信息 v0.3.1：**检查格子及应用或拒绝农事时，1–2 行解释原因（如腐殖酸不治叶斑病；平茬用于成年咖啡）。
- **平衡 v0.3.2（第 2 步）：**单种咖啡 = 中长期潜力最大（18–36 个月爬坡，4–5 月和 10–11 月收获，对年龄/平茬、小蠹/锈病和 pH/土壤敏感；湿法加工代码中真实 **+35%**，仓库避免 10% 采后损失，相邻道路增强）。大蕉 = 月现金流，9–12 个月爬坡（单作 6.6 t/ha；间作 4.5–4.9 t/ha/周期），受气候/灌溉、去叶 8–9 片和叶斑病/象鼻虫/moko 影响（moko 要根除，不去叶）。间作 = 月收入 + 遮阴/有机质，咖啡为**施肥 0.75 / 不施肥 0.72**，需要营养（钾）和每地块 2 名日工。屏幕面板比较 3 种选择。
- **现金流 v0.3.2：**每月在屏幕和日志中分解：咖啡 + 大蕉收入对日工、采摘（计件）、维护和信贷利息 1.5%/月，加上月间已付（农事、付款、建设、还债）和累计。现金下降时，游戏解释最大项目及是否为无咖啡收获月。
- **种植距离 v0.4.1：**选择咖啡、大蕉或间作时选**宽 / 标准 / 密**（按钮、F 键或右摇杆）。咖啡：2×2=2500、2×1=5000、1.5×1=6667 株/ha。大蕉：3×3=1111、3×2=1667、2×2=2500/ha。间作：每 14 m 屏障（357 大蕉/ha，咖啡 0.92/0.90）、标准丛 278/ha（咖啡 0.75/0.72 La Catalina）、密植竞争更多（0.68/0.64）。距离改变每格株数、初始成本、苗圃消耗、产量、日工、土壤/养分竞争和小蠹/锈病/叶斑病/象鼻虫压力：密植提高上限但需要投入、水、管理和收获；宽植更便宜、健康压力小但每格上限低。
- **目标：**25 载荷、现金 ≥ $90,000、平均土壤 ≥ 55 → 胜利。破产或任期结束未达目标 → 失败。自动本地存档。

## 你图书中的数据（v0.5.1 中 64 个参数）

Lucas 的命令（2026-12-13）：游戏使用他图书中的作物数据。每个参数位于 `datos-libros.json` / `datos.js`，在游戏内以 **«📚 Datos de tus libros»** 按钮显示，并带证据标签：**实测**、**文献**、**外推**或**游戏平衡**。编造的绝不冒充真实数据；例如腐殖酸不降低叶斑病，因为作者图书中腐殖酸盐对抗大蕉叶斑病/Foc 的试验为零。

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

## 在 Xbox 上试玩（不发布任何东西）

确切路线，依次：

1. **Dev Mode（在你的主机上测试）：**在 Xbox 启用开发者模式（*Xbox Dev Mode* 应用，Lucas 的开发者账户已批准），重启进入 Dev Mode，从 PC 打开远程门户：`https://<IP-de-tu-Xbox>:11443`。
2. **将 PWA 打包为 MSIX：**将此文件夹上传到自有 HTTPS 托管（如 lucasmateo.cloud 子域名），用 [PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows* 生成包，使用 Partner Center 的确切 `Package/Identity/Name` 和 `Publisher`。替代：用同一 manifest 打包本地 HTML。
3. **安装到主机：**在 Dev Mode 远程门户 → *Add* → 上传生成的 `.msix`（或 `.appx`）→ *Launch*。游戏全屏打开，手柄立即工作（Gamepad API）。
4. **Partner Center（Lucas 决定发布时）：**创建 *MSIX or PWA game* 产品，预留名称，上传以账户身份签名的包，完善列表（512×512 图标已含在 `icons/`、截图、描述、年龄分级）并提交认证。**这些都尚未发布。**

诚实说明：原型尚未在主机内运行；已在此 VM 以自动逻辑和渲染测试验证（见下）。Dev Mode 的首次真实测试是上述第 1–3 步。

## 验证

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

v0.4.1 结果：`node test_juego.js` 增加第 5 步——初始资本 $50,000、信贷额度 $60,000 可见且超额拒绝；咖啡距离每格 250/500/667 株，成本/苗圃/日工递增，产量宽 < 标准 < 密，屏障惩罚小于丛植，密植压锈病/叶斑病；节奏暂停/正常/快速/Turbo（Turbo 每正常间隔 6 个月）带 1x/2x 别名和逐步；64 个带标签参数。第 5 步截图：`captura-paso5.png`。
v0.4.0 结果：`node test_juego.js` 增加规模跃升——开局 0.08 ha/400 棵树，购买 0.1 ha 格，折扣公顷和建设时自动购买；厄尔尼诺/中性/拉尼娜气候降雨不同，锈病/叶斑病压力和坡面侵蚀；咖啡和大蕉最佳与差海拔；苗圃生产、种植消耗 400 苗；幼年/生长/生产/成年阶段；54 个带标签参数。第 4 步截图：`captura-paso4.png`（真实状态 PIL 渲染；此 VM 无图形浏览器，DOM/canvas stub smoke 为绿）。
v0.3.3 结果：`node test_juego.js` 增加第 3 步——主要诊断阈值小蠹 5% / 锈病 10% / 叶斑病-叶片 / 象鼻虫-诱捕 / moko-根除，作物外农事拒绝不收费，无交叉治愈（腐殖质/锈病/去叶不治不属于它们的），咖啡小蠹和大蕉象鼻虫卫生诱捕有月效果，平茬 60+ 个月、18 恢复，暂时修剪，石灰 pH→5.5，按湿度/遮阴/管理不同演变，健康图层按真实压力；46 个参数完好。第 3 步截图：`captura-paso3.png`。
v0.3.2 结果：`node test_juego.js` 增加第 2 步——自动策略（6 地块，72 个月：大蕉首笔收入第 9 月 vs 咖啡第 22 月；总收入单种咖啡 > 单种大蕉；间作月收入 + 咖啡），间作惩罚 0.75/0.72 和受控收获湿法加工 ×1.35，仓库/道路增强，透明现金流按项目以 1.5%/月利息求和，农事/付款/建设/还债记录，现金下降时解释；去叶降低叶斑病（象鼻虫/moko 不，v0.3.3 起），moko 解释为根除；46 个参数完好。第 2 步截图：`captura-paso2.png`。
v0.3.1 结果：`node test_juego.js` 验证完整流程、46 个带来源/标签参数、受保护地形、农事效果/成本、图层、旧存档迁移和第 1 步：暂停推进 0 个月，1x 推进 1，2x 每间隔推进 2；早期大蕉、文化管理和保护水任务以一次性奖金完成；腐殖质/叶斑病信息、去叶 8–9 片、平茬和溪流存在且简短。各图层截图：`captura-mapa.png`、`captura-capa-suelo.png`、`captura-capa-sanidad.png`、`captura-capa-humedad.png`、`captura-capa-aptitud.png`；第 1 步截图：`captura-paso1.png`。此 VM 无图形浏览器；截图是游戏真实状态的 PIL 渲染。

## 结构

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

无个人数据、无密钥、无网络：一切在玩家设备本地运行。

## 🎓 游戏中的计算机概念（v0.7.0）

播客 **Conceptos Informáticos con Ejemplos de Finca** 的概念以决策挑战而非被动测验存在于游戏中：每个挑战通过在农场做真实事情解锁（种植、推进月份、应用农事、建水箱、买土地……），通过选择正确的管理决策解决，并有即时反馈以农场类比解释概念。首次答对得 100 XP（失败后 50，另加连胜奖金）；有 5 个等级（从 🌱 村落学徒到 🎓 程序员农艺师），在 3/6/9/13 个概念时有徽章。共 13 个挑战：带标签数据及按日期和时区对齐（第 001 集 xarray）、变量、条件、缺失数据（NaN）、循环、列表、字典、缓存、函数、备份和调试。用 **7/8/9** 键或点选选项回答；进度保存在本地游戏，旧游戏无损迁移。奖励是 XP：不触及模拟经济。

从 [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) 收获的游戏化想法（MIT 许可证；fork `iglm/Game-Anything` 观察中）：在决策中学习、即时反馈、重玩改进、知识嵌入规则。挑战代码为自有，无依赖无网络：游戏保持 100% 离线自主。

## 状态与隐私

- **状态：**v0.7.1 可在浏览器/PWA 游玩；下一步见 [`ROADMAP.md`](ROADMAP.md)。尚未在 Xbox 内运行或在 Partner Center 发布。
- **隐私：**无账户、无密钥、无个人数据、无强制网络；存档仅在玩家设备。
- **许可证：**MIT，作者 Lucas Mateo Tabares Franco。

> 历史：旧内部名「Vereda Viva」（初始原型 v0.1.0–v0.2.0）；2026-12-13 起可见官方名为 **Simulación de Cultivos**。


---

<!-- m374-mapa-visual -->
## 🗺️ 仓库可视化地图

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

这张地图只总结仓库今天真实包含的内容：树中 59 个文件、主要语言 JavaScript、许可证 MIT。上方徽章是 GitHub 动态徽章（最后提交、大小和语言），不是手写数字；仓库变化时徽章会自动变化。

### 架构与流程一览

```mermaid
flowchart LR
  U["用户"]
  G["浏览器游戏（PWA）"]
  MA["地图与作物图层"]
  SI["用书中数据模拟"]
  B["带 DOI 的图书"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| 你想找什么 | 在哪里 | 如何使用／进入 |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| `datos.js` | [`datos.js`](datos.js) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |
| 文档（docs/） | [`docs/`](docs/) | 打开链接的文件夹或文件，并按其 README 或指南操作。 |

### 真实的形态、平台与版本

| 形态／平台 | 在哪里 | 诚实说明 |
|---|---|---|
| PWA / navegador | [index.html](index.html) | 本 README 上方章节有逐步详情。 |
| MSIX / Xbox | [msix/](msix/) | 本 README 上方章节有逐步详情。 |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | 本 README 上方章节有逐步详情。 |

作者：**Lucas Mateo Tabares Franco** · 许可证 MIT · 仓库：[`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## 支持本项目

本项目在其许可证下免费且开源，并将保持如此。如果它对您有用，您想支持 Lucas Mateo Tabares Franco 的工作，可以自愿捐赠。捐赠不是使用的要求，不购买功能或支持，也不改变许可证。

- **Binance Pay ID（Binance UID）：** `73300140`

<details>
<summary>加密货币捐赠</summary>

- **USDT（BEP20 / BNB Smart Chain 网络）：** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC（Bitcoin 网络）：** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX（Tron / TRC20 网络；最低存款 >0.99 TRX）：** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

请仅使用每种资产标明的网络；通过其他网络发送可能导致资金损失。
</details>
