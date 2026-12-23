🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# 作物シミュレーション（Simulación de Cultivos）

*Cities: Skylines* のような、しかし**コーヒー農学**のゲーム：あなたは農村集落（vereda）の農学者市長で、道、家、倉庫、コーヒー湿式加工場（beneficio）、苗畑、水タンク、柵、コーヒー区画、プランテン（plátano）とコーヒー+プランテン混作、日陰、灌漑を建て、腐植酸と施肥を行い、コーヒーノミキクイムシとコーヒーさび病を管理し、気候、コーヒー価格、信用を生き延びます。

**著者：Lucas Mateo Tabares Franco** · v0.7.1 スマホで遊べるマップ（インスペクターと凡例はマップ外、ツールへ下がるときマップ固定、ページを動かさないタッチ；TV/コントローラー無傷）、ゲーム化 Conceptos Informáticos v0.7.0、カテゴリメニュー v0.6.1、Text3D props v0.6.0 の上 · 100% ローカル自律（2026-12-14）· MIT ライセンス

📄 **完全説明 v0.3.0（PDF、21ページ、スクリーンショット付き）：** [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) — 事前文脈なしに別の AI に意見を求める文書：概念、仕組み、20ツール、出典/ラベル付き46パラメータ、Xbox アーキテクチャ、限界、ロードマップ、批判の質問。v0.3.1 はステップ1、v0.3.2 ステップ2、v0.3.3 ステップ3、v0.4.0 規模の跳躍、v0.4.1 ステップ5、v0.4.2 Xbox/TV/MSIX、v0.4.3 ステップ7品質、v0.5.0 連続マップ、v0.5.1 地図描画、v0.6.0 下記の Text3D props を加えました。

## 今すぐ遊ぶ（何もインストールしない）

- **単一ファイル：** 任意のブラウザ（PC、スマホ、TV）で `Simulacion-de-Cultivos-jugable.html` を開く。
- **PWA フォルダ：** このフォルダを HTTPS またはローカルで配信：`python3 -m http.server 8000` し `http://localhost:8000/` を開く。PWA としてインストールでき、オフラインで動きます（service worker + ローカル保存）。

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

TV 向け画面：5% セーフエリア（TV safe area）、高コントラスト黄色の見えるフォーカス（二重枠カーソルと `.pad-focus` ボタン）、大きな文字、常に表示されるステータスバー（ツール、レイヤー、距離、速度、カーソル）のコンパクト配置、重複ブロックのない統合カード。

**一貫した HUD v0.4.3（ステップ7）：**自有ヘクタール、コーヒー換算、植えた植物、苗畑の苗、労働者の単一ソース（`hudSummary`）：開始 0.08 ha ≈ 400 本（0.08 × 5,000/ha）、苗畑コーヒー苗400 + プランテン120、必要労働者/容量；1ヘクタール買うと 1.08 ha ≈ 5,400。区画なし・森・小川のセルはキクイムシ/さび病/シガトカ/ゾウムシ圧力を表示せず（健康レイヤー灰色 = 該当なし）、各区画はその作物の害虫だけを表示します。

**ローカル保存 v2（v0.4.2）：**バージョンと UI 付きで自動保存——購入土地/ヘクタール、区画ごとの距離、年齢/段階、エルニーニョ/ラニーニャ気候、速度、カーソル/カメラ/レイヤー/ツール/パネル——古いフラット保存と旧キー `vereda-viva` をゲームを壊さず移行；壊れた保存は新ゲームを開始します。

**MSIX / Dev Mode：**設定は [`msix/partner-center.json`](msix/partner-center.json)（プレースホルダー `REPLACE_WITH_*`：Identity/Publisher は Partner Center から正確にコピーし、決して作らない）、完全チェックリストは [`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md)、何も公開しません。

**ステップA（堅牢化 v0.5.0）：**service worker が `activate` で旧キャッシュを消し、MSIX は Identity/Publisher/URL に触れず `0.6.0.0` に合わせ、`localStorage` 失敗時は見える `save-warning` を出してゲームを変えず、消去、保存エラー、バージョン一貫性、孤立アクションのないコントローラーのテストがあります。チェックリストは `docs/XBOX-DEV-MODE-MSIX.md`。

## v0.6.0 — Text3D props：本物の建物、絵文字ではない

![Text3D props v0.6.0](captura-paso10.png)

家、倉庫、湿式加工場、苗畑、水タンク、柵はもはや角柱上の絵文字ではありません：作者自身のテキスト3Dエンジン [Text3D Engine](https://github.com/iglm/text3d-engine)（MIT ライセンス）で生成された**本物のパラメトリック形状**です。各部品は DSL 1行から生まれます——`casa(ancho=6, fondo=5) | rotar(grados=180)`、`beneficiadero(ancho=6.4, fondo=4.6)`、`tanque(radio=1.0, alto=2.0)`、`cerca(largo=9, postes=5)`、`vivero(ancho=5.2, fondo=3.6, filas=2)`——意味のある部分（屋根、ホッパー、蓋、横木、日陰布）付き。メッシュ（1,228三角形）は **`props-text3d.js` に焼き込まれ**、ゲームは背面を除き、法線シェーディングと画家順で canvas に等角投影し、エンジンに依存せず、ネットワークなし、GPL 依存なし。props 再生成はエンジンのローカルコピーで1コマンド：`python3 tools/generar-props-text3d.py --motor <ruta>`。

効果のある新しい建物2つ（ラベル：ゲームバランス）：**水タンク**（$1,600）は隣接区画に湿度+10を与え、乾いた月の罰を和らげます；**柵**（$500）は隣接区画のキクイムシとゾウムシ圧力を下げます。合計：23ツール。

## v0.5.1 — 連続地図描画

![地図描画 v0.5.1](captura-paso9.png)

標高の双線形補間（`elevationAt`）による連続地形面、勾配/方位による hillshade と marching squares 等高線（`contourSegments`）、硬い縁の菱形なし。小川と道は滑らかな Catmull-Rom ポリラインで描かれ、コーヒー、プランテン、混作、日陰、森は年齢、健康、植栽距離、ズーム時の段階的詳細で密度/高さが変わります。6つのテーマレイヤー（`normal`、`suelo`、`sanidad`、`humedad`、`aptitud`、`tierra`）にグラデーションと明確な凡例；通常表示に繰り返す `$` 記号なし：正確な価格は浮動する文脈インスペクターか土地レイヤーにあります。マップ上の最小浮動 HUD（インスペクター + 凡例）、Xbox/キーボード/マウス操作とローカル保存は無傷、サーバーなし100%自律。

## v0.5.0 — 本物の農場の連続マップ

表示はカード付き格子に感じられなくなります：中央の谷、緩やかで山がちな斜面、高山、岸/小川、保護林、集落道、等高線、ゾーンラベル、コンパス、縮尺、検査格子のある連続地図。滑らかなカメラでパン、ズーム0.65–2.6倍、傾斜/起伏28–78%（ドラッグ、ホイール、`[ ]`、LT/RT、右スティック）、きれいな HUD、水平パレット。

**土地の価値は地理で異なります：**ゾーン、斜面、標高（コーヒー最適1,200–1,800 m；プランテン0–1,600）、水と道への近さによる価格とコーヒー/プランテン潜在力。基本シードでは価値は0.1 haあたり$700から$2,800；例の平坦なプレミアム区画は$2,600、急な高山は$650。小川と森は保護され、価格なし。

**100%ローカル自律：**マップ、シミュレーション、気候、苗畑、年齢、距離、経済、保存は接続や外部サーバーなしにデバイスで動きます。維持するエンドポイント、同期、デプロイはありません。

## 仕組み（月次シミュレーション、6年任期）

- **資本と信用 v0.4.1：**快適な初期資本 **$50,000** と最初から月1.5%の **$60,000** 信用枠、パネル/HUD に利用可能額表示、約400本の初期土地でも窒息せずヘクタールとインフラを買えます。信用ボタン+$10,000、返済$5,000。
- **建設：**道（接続性で収量+15%）、家（労働力）、倉庫（損失減）、湿式加工（コーヒー+35%）、苗畑（安く健康な植栽）、日陰、灌漑。
- **区画：**コーヒー、プランテン（月収入）、コーヒー+プランテン混作；コーヒーは18か月で初収穫、36か月で本格；プランテンは9–12か月から（書籍データ）。
- **土壌/肥沃度：**コーヒーのみで枯渇；プランテン、混作、日陰、腐植酸で回復。施肥は一時的な押し上げ。
- **健康 v0.3.3（ステップ3）：**魔法の解決策なしの統合管理。コーヒー：**キクイムシ**行動閾値 被害果 **5%**、**さび病**閾値 発生 **10%**、気候/湿度、日陰、剪定、栄養、トラップ、再収穫で月次変化。プランテン/混作：**シガトカ**は選択的除葉で**開花時8–9葉、収穫時≥5葉**を残し（過剰除葉は拒否）、**ゾウムシ**は衛生トラップと健康材料、**モコ病**は根絶/衛生のみ。腐植酸は土壌/根を控えめに改善し、シガトカ、ゾウムシ、モコ病を**治しません**；さび病管理はシガトカを治さず、除葉はゾウムシ/モコ病を治しません。作業は該当するところだけ：コーヒー株切り **60か月以上**で**18か月**回復、剪定は6か月の一時効果、石灰は pH を **5.5** へ近づけ、既に目標なら拒否。🩺パネルと検査は**主要問題**、閾値に対する水準、**原因を攻める作業**を示し、健康レイヤーは作物ごとの実際の圧力を塗り、赤点が警告を示します。
- **規模と土地 v0.4.0：**開始は**有効0.08 ha ≈ 400本**（0.08 × 5,000コーヒー/ha）とコーヒー苗400の苗畑。マップの残りは購入：**土地を買う**ツール（適性と斜面による0.1 haセル）、**ヘクタールを買う**ボタン（割引で10セル）、または自分のものでない土地に建てると先に購入。小川/保護林は建てるために買えません。HUDとパネルはヘクタールと木の容量を示します。
- **ENSO気候 v0.4.0：**中立 / **エルニーニョ**（雨×0.55、+1.5 °C、灌漑なしでプランテン敏感）/ **ラニーニャ**（雨×1.45、さび病とシガトカ増加、斜面侵食）の段階、マップに晴/曇/雨表示。
- **標高 v0.4.0：**各区画に実際の効果のある標高：コーヒー最適 **1200–1800**、プランテン **0–1600**；範囲外では生育と生産性が下がり、斜面適性も加わります。
- **苗畑と年齢 v0.4.0：**品質付きコーヒー/プランテン苗の在庫；苗畑建物は毎月材料を生産し、植栽は自有在庫（初期健康が良い）か外部材料を消費。各区画は独自の**若い / 生育 / 生産 / 成年**段階、栄養、年齢、収穫、健康を持ちます。
- **3D表示 v0.4.0：**標高による起伏、側面、年齢と作物による植物の体積/高さ、体積のある建物、🧭で暗くした売地、アニメーション雨、気候による太陽のある等角マップ。純粋ロジックは分離され Node でテスト可能；canvas/コントローラーは視覚レイヤーのみ。
- **基本気候：**コーヒー地帯型の季節的月雨；乾いた月は灌漑なしで罰し、雨過剰はさび病を上げます。
- **収穫：**コーヒーは4–5月と10–11月（乾燥パーチメントの荷、ゲーム単位）；コーヒー価格はランダムウォーク。
- **労働力：**各作物/建物は日雇いを求め；家が足りなければすべて収量が下がります。
- **地形 v0.3.0：**各セルに標高、斜面、pH、湿度、コーヒー/プランテン適性；小川と保護林は建設不可で、隣接する水/土を守ります。
- **作業 v0.3.0：**成年コーヒーの株切り、剪定、選択的除葉、常設キクイムシトラップ、pHによる石灰。
- **レイヤー v0.3.0：**通常、土壌、健康、湿度、適性、ミニマップとズーム付き。
- **速度 v0.4.1：**計画用一時停止；**通常**1.6秒ごとに1か月、**高速**0.8秒ごと、**Turbo**約0.27秒ごと（月が分のように）、X/スペースで月ごとに進めることも可能。
- **ガイド付きミッション v0.3.1（最初の10分）：**プランテン/混作3区画（早期フロー）、コーヒー/混作3区画（未来）に達し、文化管理作業2つ（除葉8–9葉、剪定、トラップ、石灰）を適用し、小川/森の隣か斜面に日陰を植える；各々一度だけ$300ボーナスを払い、72か月任期と共存。
- **教育メッセージ v0.3.1：**セルを検査し作業を適用または拒否するとき、1–2行で理由を説明（例：腐植酸はシガトカを治さない；株切りは成年コーヒー用）。
- **バランス v0.3.2（ステップ2）：**コーヒーのみ＝中長期の潜在力最大（18–36か月の立ち上がり、4–5月と10–11月収穫、年齢/株切り、キクイムシ/さび病、pH/土壌に敏感；湿式加工はコードで実際に**+35%**、倉庫は収穫後損失10%を回避、隣接道が強化）。プランテン＝9–12か月の立ち上がりの月フロー（単作6.6 t/ha；混作4.5–4.9 t/ha/周期）、気候/灌漑、除葉8–9葉、シガトカ/ゾウムシ/モコ病に従う（モコ病は根絶し、除葉しない）。混作＝月収入+日陰/有機物、コーヒーは**施肥0.75 / 無施肥0.72**、栄養（カリウム）と区画あたり日雇い2人を要求。画面パネルが3選択肢を比較。
- **キャッシュフロー v0.3.2：**毎月画面と日誌で内訳：コーヒー+プランテン収入対日雇い、収穫（出来高）、維持、信用利息月1.5%、月間に既に払ったもの（作業、支払い、建設、債務返済）と累計。現金が下がると、ゲームは最大項目とコーヒー収穫のない月かどうかを説明。
- **植栽距離 v0.4.1：**コーヒー、プランテン、混作を選ぶとき**広い / 標準 / 密**を選択（ボタン、Fキー、右スティック）。コーヒー：2×2=2500、2×1=5000、1.5×1=6667株/ha。プランテン：3×3=1111、3×2=1667、2×2=2500/ha。混作：14 mごとの障壁（357プランテン/ha、コーヒー0.92/0.90）、標準株278/ha（コーヒー0.75/0.72 La Catalina）、競争の多い密（0.68/0.64）。距離はセルあたり株数、初期費用、苗畑消費、収量、日雇い、土壌/栄養競争、キクイムシ/さび病/シガトカ/ゾウムシ圧力を変えます：密は上限を上げるが投入、水、管理、収穫を要求；広いは安く健康を楽にするがセルあたり上限は低い。
- **目標：**25荷、現金≥$90,000、平均土壌≥55→勝利。破産または目標なしの任期終了→敗北。自動ローカル保存。

## あなたの書籍のデータ（v0.5.1で64パラメータ）

Lucas の命令（2026-12-13）：ゲームは彼の書籍の作物データを使います。各パラメータは `datos-libros.json` / `datos.js` にあり、ゲーム内で **«📚 Datos de tus libros»** ボタンで表示され、証拠ラベルを持ちます：**実測**、**文献**、**外挿**、**ゲームバランス**。作られたものが実データとして提示されることはありません；例：腐植酸はシガトカを下げません。著者の書籍にはプランテンのシガトカ/Focに対する腐植酸塩の試験がゼロだからです。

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

## Xboxで試す（何も公開しない）

正確な経路、順に：

1. **Dev Mode（あなたの本体でテスト）：**Xboxで開発者モードを有効化（*Xbox Dev Mode* アプリ、Lucas の開発者アカウントは承認済み）、Dev Modeで再起動し、PCからリモートポータルを開く：`https://<IP-de-tu-Xbox>:11443`。
2. **PWAをMSIXにパッケージ：**このフォルダを自分のHTTPSホスティング（例：lucasmateo.cloudサブドメイン）に上げ、[PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows* で、Partner Centerの正確な `Package/Identity/Name` と `Publisher` を使ってパッケージを生成。代替：同じmanifestでローカルHTMLをパッケージ。
3. **本体にインストール：**Dev Modeリモートポータル→*Add*→生成した `.msix`（または `.appx`）をアップロード→*Launch*。ゲームは全画面で開き、コントローラーはすぐ動きます（Gamepad API）。
4. **Partner Center（Lucasが公開を決めたとき）：***MSIX or PWA game* 製品を作成、名前を予約、アカウントIDで署名したパッケージをアップロード、掲載（`icons/` に既にある512×512アイコン、スクリーンショット、説明、年齢区分）を完成し、認証へ送る。**これらは何も公開されていません。**

正直な注記：プロトタイプはまだ本体の中で実行されていません；このVMで自動ロジックと描画テストにより検証されました（下記）。Dev Modeでの最初の実テストは上記ステップ1–3です。

## 検証

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

v0.4.1結果：`node test_juego.js` はステップ5を追加——初期資本$50,000、信用枠$60,000表示と枠超え拒否；コーヒー距離セルあたり250/500/667株で費用/苗畑/日雇い増加、収量広い<標準<密、障壁は株より罰が少なく、密はさび病/シガトカに圧力；速度一時停止/通常/高速/Turbo（Turboは通常間隔あたり6か月）に1x/2x別名とステップ実行；ラベル付き64パラメータ。ステップ5スクリーンショット：`captura-paso5.png`。
v0.4.0結果：`node test_juego.js` は規模の跳躍を追加——開始0.08 ha/400本、0.1 haセル購入、割引ヘクタールと建設時自動購入；エルニーニョ/中立/ラニーニャ気候で雨が異なり、さび病/シガトカ圧力と斜面侵食；コーヒーとプランテンの最適対悪い標高；生産する苗畑と400苗を消費する植栽；若い/生育/生産/成年段階；ラベル付き54パラメータ。ステップ4スクリーンショット：`captura-paso4.png`（実際の状態のPIL描画；このVMにはグラフィカルブラウザがなく、DOM/canvas stub smokeは緑）。
v0.3.3結果：`node test_juego.js` はステップ3を追加——閾値キクイムシ5% / さび病10% / シガトカ-葉 / ゾウムシ-トラップ / モコ病-根絶の主要診断、作物外作業は課金なしで拒否、交差治癒なし（腐植質/さび病/除葉は自分のものでないものを治さない）、コーヒーのキクイムシとプランテンのゾウムシ衛生トラップに月効果、株切り60か月以上で18回復、一時剪定、石灰pH→5.5、湿度/日陰/管理で異なる変化、実際の圧力による健康レイヤー；46パラメータ無傷。ステップ3スクリーンショット：`captura-paso3.png`。
v0.3.2結果：`node test_juego.js` はステップ2を追加——自動戦略（6区画、72か月：プランテン初収入9か月目対コーヒー22か月目；総収入コーヒーのみ>プランテンのみ；混作は月収入+コーヒー）、混作罰0.75/0.72と管理収穫で湿式加工×1.35、倉庫/道が強化、月1.5%利息で項目ごとに合計する透明フロー、作業/支払い/建設/債務返済記録と現金低下時の説明；除葉はシガトカを下げる（ゾウムシ/モコ病は下げない、v0.3.3から）、モコ病は根絶と説明；46パラメータ無傷。ステップ2スクリーンショット：`captura-paso2.png`。
v0.3.1結果：`node test_juego.js` は完全フロー、出典/ラベル付き46パラメータ、保護地形、作業の効果/費用、レイヤー、旧保存移行、ステップ1を検証：一時停止は0か月進み、1xは1、2xは間隔あたり2進む；早期プランテン、文化管理、水保護ミッションが一度のボーナスで完了；腐植質/シガトカメッセージ、除葉8–9葉、株切り、小川が存在し簡潔。レイヤー別スクリーンショット：`captura-mapa.png`、`captura-capa-suelo.png`、`captura-capa-sanidad.png`、`captura-capa-humedad.png`、`captura-capa-aptitud.png`；ステップ1スクリーンショット：`captura-paso1.png`。このVMにはグラフィカルブラウザがありません；スクリーンショットはゲームの実際の状態のPIL描画です。

## 構造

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

個人データなし、キーなし、ネットワークなし：すべてプレイヤーのデバイスでローカルに動きます。

## 🎓 ゲーム内のコンピュータ概念（v0.7.0）

ポッドキャスト **Conceptos Informáticos con Ejemplos de Finca** の概念は、受動的クイズではなく意思決定の挑戦としてゲーム内にあります：各挑戦は農場で実際のことをする（植える、月を進める、作業を適用する、水タンクを建てる、土地を買う…）ことで解放され、正しい管理決定を選ぶことで解かれ、農場の比喩で概念を説明する即時フィードバックがあります。最初に正解すると100 XP（失敗後は50、連続ボーナス付き）；5レベル（🌱集落の見習いから🎓プログラマー農学者まで）と3/6/9/13概念でのバッジがあります。13の挑戦：ラベル付きデータと日付・タイムゾーンによる整列（第001話 xarray）、変数、条件、欠損データ（NaN）、ループ、リスト、辞書、キャッシュ、関数、バックアップ、デバッグ。**7/8/9**キーまたは選択肢をタッチして答えます；進行はローカルゲームに保存され、旧ゲームは失わず移行します。報酬はXP：シミュレーション経済には触れません。

[HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything)（MITライセンス；fork `iglm/Game-Anything` 観察中）から収穫したゲーミフィケーションの考え：決めることで学ぶ、即時フィードバック、再プレイで上達、規則に埋め込まれた知識。挑戦コードは自前で、依存もネットワークもありません：ゲームは100%オフライン自律のままです。

## 状態とプライバシー

- **状態：**v0.7.1 ブラウザ/PWAで遊べます；次のステップは [`ROADMAP.md`](ROADMAP.md) によります。まだXboxの中で実行されず、Partner Centerに公開されていません。
- **プライバシー：**アカウントなし、キーなし、個人データなし、必須ネットワークなし；保存はプレイヤーのデバイスにのみあります。
- **ライセンス：**MIT、著者 Lucas Mateo Tabares Franco。

> 歴史：旧内部名「Vereda Viva」（初期プロトタイプ v0.1.0–v0.2.0）；2026-12-13から見える公式名は **Simulación de Cultivos** です。


---

<!-- m374-mapa-visual -->
## 🗺️ リポジトリのビジュアルマップ

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

このマップは、リポジトリが今日実際に含むものだけをまとめます：ツリー内の 59 ファイル、主言語 JavaScript、ライセンス MIT。上のバッジはGitHubの動的バッジ（最終コミット、サイズ、言語）で、手書きの数字ではありません。リポジトリが変わればバッジも自動で変わります。

### アーキテクチャと流れの概要

```mermaid
flowchart LR
  U["ユーザー"]
  G["ブラウザゲーム（PWA）"]
  MA["地図と作物のレイヤー"]
  SI["書籍データによるシミュレーション"]
  B["DOI付き書籍"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| 探しているもの | どこにあるか | 使い方／入り方 |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| `datos.js` | [`datos.js`](datos.js) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |
| ドキュメント（docs/） | [`docs/`](docs/) | リンク先のフォルダやファイルを開き、そのREADMEやガイドに従ってください。 |

### 実際の形態・プラットフォーム・バージョン

| 形態／プラットフォーム | どこにあるか | 正直な注記 |
|---|---|---|
| PWA / navegador | [index.html](index.html) | このREADMEの上のセクションに手順の詳細があります。 |
| MSIX / Xbox | [msix/](msix/) | このREADMEの上のセクションに手順の詳細があります。 |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | このREADMEの上のセクションに手順の詳細があります。 |

著者：**Lucas Mateo Tabares Franco** · ライセンス MIT · リポジトリ：[`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## このプロジェクトを支援する

このプロジェクトはそのライセンスの下で無料かつオープンソースであり、そのままであり続けます。役に立ち、Lucas Mateo Tabares Franco の仕事を支援したい場合は、任意の寄付ができます。寄付は利用の要件ではなく、機能やサポートを買わず、ライセンスを変えません。

- **Binance Pay ID（Binance UID）：** `73300140`

<details>
<summary>暗号通貨による寄付</summary>

- **USDT（BEP20 / BNB Smart Chain ネットワーク）：** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC（Bitcoin ネットワーク）：** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX（Tron / TRC20 ネットワーク；最低入金 >0.99 TRX）：** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

各資産に示されたネットワークだけを使ってください；別のネットワークで送ると資金を失うことがあります。
</details>
