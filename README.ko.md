🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# 작물 시뮬레이션 (Simulación de Cultivos)

*Cities: Skylines* 같은, 그러나 **커피 농학** 게임: 당신은 농촌 마을(vereda)의 농학자 시장으로 길, 집, 창고, 커피 습식 가공장(beneficio), 묘목장, 물탱크, 울타리, 커피 구획, 플랜틴(plátano)과 커피+플랜틴 혼작, 그늘, 관개를 짓고, 부식산과 시비를 하며, 커피열매좀벌레와 커피녹병을 관리하고, 기후, 커피 가격, 신용에서 살아남습니다.

**저자: Lucas Mateo Tabares Franco** · v0.7.1 휴대폰에서 플레이 가능한 지도(검사기와 범례는 지도 밖, 도구로 내릴 때 지도 고정, 페이지를 움직이지 않는 터치; TV/컨트롤러 온전), 게임화된 Conceptos Informáticos v0.7.0, 범주 메뉴 v0.6.1, Text3D props v0.6.0 위 · 100% 로컬 자율(2026-12-14) · MIT 라이선스

📄 **완전 설명 v0.3.0(PDF, 21페이지, 스크린샷 포함):** [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) — 사전 맥락 없이 다른 AI에게 의견을 묻는 문서: 개념, 메커니즘, 도구 20개, 출처/라벨 있는 매개변수 46개, Xbox 아키텍처, 한계, 로드맵, 비판 질문. v0.3.1은 1단계, v0.3.2는 2단계, v0.3.3은 3단계, v0.4.0은 규모 도약, v0.4.1은 5단계, v0.4.2는 Xbox/TV/MSIX, v0.4.3은 7단계 품질, v0.5.0은 연속 지도, v0.5.1은 지도 렌더링, v0.6.0은 아래 Text3D props를 더했습니다.

## 지금 플레이하기(아무것도 설치하지 않기)

- **단일 파일:** 어떤 브라우저(PC, 휴대폰, TV)에서든 `Simulacion-de-Cultivos-jugable.html` 열기.
- **PWA 폴더:** 이 폴더를 HTTPS나 로컬로 제공: `python3 -m http.server 8000` 하고 `http://localhost:8000/` 열기. PWA로 설치할 수 있고 오프라인으로 동작합니다(service worker + 로컬 저장).

## 조작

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

TV용 화면: 5% 안전 영역(TV safe area), 고대비 노란색 보이는 초점(이중 테두리 커서와 `.pad-focus` 버튼), 큰 글자, 항상 보이는 상태 표시줄(도구, 레이어, 거리, 속도, 커서)의 컴팩트 배치, 반복 블록 없는 통합 카드.

**일관된 HUD v0.4.3(7단계):** 소유 헥타르, 커피 환산, 심은 식물, 묘목장 묘목, 노동자의 단일 출처(`hudSummary`): 시작 0.08 ha ≈ 400그루(0.08 × 5,000/ha), 묘목장 커피 묘목 400 + 플랜틴 120, 필요 노동자/용량; 1헥타르를 사면 1.08 ha ≈ 5,400. 구획 없음·숲·개울 셀은 좀벌레/녹병/시가토카/바구미 압력을 표시하지 않고(건강 레이어 회색 = 해당 없음), 각 구획은 그 작물의 해충만 표시합니다.

**로컬 저장 v2(v0.4.2):** 버전과 UI와 함께 자동 저장——구매한 땅/헥타르, 구획별 거리, 나이/단계, 엘니뇨/라니냐 기후, 속도, 커서/카메라/레이어/도구/패널——오래된 평면 저장과 옛 키 `vereda-viva`를 게임을 깨지 않고 이전; 손상된 저장은 새 게임을 시작합니다.

**MSIX / Dev Mode:** 설정은 [`msix/partner-center.json`](msix/partner-center.json)(플레이스홀더 `REPLACE_WITH_*`: Identity/Publisher는 Partner Center에서 정확히 복사하고 결코 지어내지 않음), 완전 체크리스트는 [`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md), 아무것도 공개하지 않습니다.

**A단계(강화 v0.5.0):** service worker가 `activate`에서 옛 캐시를 지우고, MSIX는 Identity/Publisher/URL을 건드리지 않고 `0.6.0.0`에 맞추며, `localStorage` 실패 시 보이는 `save-warning`를 내고 게임을 바꾸지 않으며, 삭제, 저장 오류, 버전 일관성, 고아 동작 없는 컨트롤러 테스트가 있습니다. 체크리스트는 `docs/XBOX-DEV-MODE-MSIX.md`.

## v0.6.0 — Text3D props: 진짜 건물, 이모지 아님

![Text3D props v0.6.0](captura-paso10.png)

집, 창고, 습식 가공장, 묘목장, 물탱크, 울타리는 더 이상 각기둥 위 이모지가 아닙니다: 저자 자신의 텍스트 3D 엔진 [Text3D Engine](https://github.com/iglm/text3d-engine)(MIT 라이선스)으로 생성된 **진짜 매개변수 형상**입니다. 각 조각은 DSL 한 줄에서 태어납니다——`casa(ancho=6, fondo=5) | rotar(grados=180)`, `beneficiadero(ancho=6.4, fondo=4.6)`, `tanque(radio=1.0, alto=2.0)`, `cerca(largo=9, postes=5)`, `vivero(ancho=5.2, fondo=3.6, filas=2)`——의미 있는 부분(지붕, 호퍼, 뚜껑, 가로대, 차광천) 포함. 메시(삼각형 1,228개)는 **`props-text3d.js`에 구워져** 게임이 뒷면을 제거하고 법선 음영과 화가 순서로 canvas에 등각 투영하며, 엔진에 의존하지 않고, 네트워크 없고, GPL 의존성 없습니다. props 재생성은 엔진 로컬 복사본으로 명령 하나: `python3 tools/generar-props-text3d.py --motor <ruta>`.

효과 있는 새 건물 둘(라벨: 게임 균형): **물탱크**($1,600)는 이웃 구획에 습도 +10을 주고 마른 달의 벌을 완화합니다; **울타리**($500)는 이웃 구획의 좀벌레와 바구미 압력을 낮춥니다. 합계: 도구 23개.

## v0.5.1 — 연속 지도 렌더링

![지도 렌더링 v0.5.1](captura-paso9.png)

고도 이중선형 보간(`elevationAt`)에 의한 연속 지형 표면, 기울기/방위 hillshade와 marching squares 등고선(`contourSegments`), 단단한 모서리 마름모 없음. 개울과 길은 매끄러운 Catmull-Rom 폴리라인으로 그려지고, 커피, 플랜틴, 혼작, 그늘, 숲은 나이, 건강, 식재 거리, 확대 시 점진적 세부로 밀도/높이가 변합니다. 여섯 주제 레이어(`normal`, `suelo`, `sanidad`, `humedad`, `aptitud`, `tierra`)에 그라디언트와 명확한 범례; 정상 보기에는 반복 `$` 기호 없음: 정확한 가격은 떠 있는 맥락 검사기나 땅 레이어에 있습니다. 지도 위 최소 떠 있는 HUD(검사기 + 범례), Xbox/키보드/마우스 조작과 로컬 저장 온전, 서버 없이 100% 자율.

## v0.5.0 — 진짜 농장의 연속 지도

보기는 카드 있는 격자처럼 느껴지지 않습니다: 중앙 계곡, 완만하고 산이 많은 비탈, 고산, 둑/개울, 보호림, 마을길, 등고선, 구역 라벨, 나침반, 축척, 검사 격자가 있는 연속 지도. 부드러운 카메라로 이동, 확대 0.65–2.6배, 기울기/기복 28–78%(끌기, 휠, `[ ]`, LT/RT, 오른쪽 스틱), 깨끗한 HUD, 가로 팔레트.

**땅 가치는 지리에 따라 다릅니다:** 구역, 비탈, 고도(커피 최적 1,200–1,800 m; 플랜틴 0–1,600), 물과 길에 대한 가까움에 따른 가격과 커피/플랜틴 잠재력. 기본 씨앗에서 가치는 0.1 ha당 $700에서 $2,800; 예시 평평한 프리미엄 구획은 $2,600, 가파른 고산은 $650. 개울과 숲은 보호되며 가격 없습니다.

**100% 로컬 자율:** 지도, 시뮬레이션, 기후, 묘목장, 나이, 거리, 경제, 저장은 연결이나 외부 서버 없이 기기에서 동작합니다. 유지할 엔드포인트, 동기화, 배포가 없습니다.

## 메커니즘(월별 시뮬레이션, 6년 임기)

- **자본과 신용 v0.4.1:** 편안한 초기 자본 **$50,000**과 처음부터 월 1.5%의 **$60,000** 신용 한도, 패널/HUD에 사용 가능액 표시, 약 400그루 초기 땅에서도 질식하지 않고 헥타르와 인프라를 살 수 있습니다. 신용 버튼 +$10,000, 상환 $5,000.
- **건설:** 길(연결성으로 수확 +15%), 집(노동력), 창고(손실 감소), 습식 가공(커피 +35%), 묘목장(싸고 건강한 식재), 그늘, 관개.
- **구획:** 커피, 플랜틴(월 수입), 커피+플랜틴 혼작; 커피는 18개월 첫 수확, 36개월 본격; 플랜틴은 9–12개월부터(책 데이터).
- **토양/비옥도:** 커피만으로 고갈; 플랜틴, 혼작, 그늘, 부식산으로 회복. 시비는 일시적 상승.
- **건강 v0.3.3(3단계):** 마법 해결책 없는 통합 관리. 커피: **좀벌레** 행동 임계 피해 열매 **5%**, **녹병** 임계 발생 **10%**, 기후/습도, 그늘, 가지치기, 영양, 트랩, 재수확으로 월별 변화. 플랜틴/혼작: **시가토카**는 선택적 잎제거로 **개화 시 8–9잎, 수확 시 ≥5잎**을 남기고(과잉 잎제거 거부), **바구미**는 위생 트랩과 건강한 재료, **모코병**은 박멸/위생만. 부식산은 토양/뿌리를 적당히 개선하고 시가토카, 바구미, 모코병을 **고치지 않습니다**; 녹병 관리는 시가토카를 고치지 않고 잎제거는 바구미/모코병을 고치지 않습니다. 작업은 해당되는 곳만: 커피 그루터기 자르기 **60개월 이상**에서 **18개월** 회복, 가지치기는 6개월 일시 효과, 석회는 pH를 **5.5**로 가까이 하고 이미 목표면 거부. 🩺패널과 검사는 **주요 문제**, 임계에 대한 수준, **원인을 공격하는 작업**을 말하고, 건강 레이어는 작물별 실제 압력을 칠하며 빨간 점이 경고를 표시합니다.
- **규모와 땅 v0.4.0:** 시작은 **활성화된 0.08 ha ≈ 400그루**(0.08 × 5,000커피/ha)와 커피 묘목 400의 묘목장. 지도 나머지는 구매: **땅 사기** 도구(적합성과 비탈에 따른 0.1 ha 셀), **헥타르 사기** 버튼(할인으로 10셀), 또는 자기 것이 아닌 땅에 지으면 먼저 구매. 개울/보호림은 짓기 위해 살 수 없습니다. HUD와 패널은 헥타르와 나무 용량을 표시합니다.
- **ENSO 기후 v0.4.0:** 중립 / **엘니뇨**(비 ×0.55, +1.5 °C, 관개 없으면 플랜틴 민감) / **라니냐**(비 ×1.45, 녹병과 시가토카 증가, 비탈 침식) 단계, 지도에 맑음/흐림/비 표시.
- **고도 v0.4.0:** 각 구획에 실제 효과 있는 고도: 커피 최적 **1200–1800**, 플랜틴 **0–1600**; 범위 밖에서는 생육과 생산성이 떨어지고 비탈 적합성도 더해집니다.
- **묘목장과 나이 v0.4.0:** 품질 있는 커피/플랜틴 묘목 재고; 묘목장 건물은 매월 재료를 생산하고 식재는 자기 재고(초기 건강 좋음)나 외부 재료를 소비. 각 구획은 자기 **어림 / 생육 / 생산 / 성년** 단계, 영양, 나이, 수확, 건강을 가집니다.
- **3D 보기 v0.4.0:** 고도에 따른 기복, 측면, 나이와 작물에 따른 식물 부피/높이, 부피 있는 건물, 🧭로 어둡게 한 매물 땅, 애니메이션 비, 기후에 따른 태양이 있는 등각 지도. 순수 논리는 분리되어 Node에서 테스트 가능; canvas/컨트롤러는 시각 레이어만.
- **기본 기후:** 커피 지대형 계절 월 강우; 마른 달은 관개 없으면 벌하고, 비 과잉은 녹병을 올립니다.
- **수확:** 커피는 4–5월과 10–11월(마른 파치먼트 짐, 게임 단위); 커피 가격은 무작위 행보.
- **노동력:** 각 작물/건물은 일용 노동자를 요구; 집이 부족하면 모두 수확이 줄어듭니다.
- **지형 v0.3.0:** 각 셀에 고도, 비탈, pH, 습도, 커피/플랜틴 적합성; 개울과 보호림은 건설 불가하고 이웃 물/흙을 지킵니다.
- **작업 v0.3.0:** 성년 커피 그루터기 자르기, 가지치기, 선택적 잎제거, 상설 좀벌레 트랩, pH에 따른 석회.
- **레이어 v0.3.0:** 정상, 토양, 건강, 습도, 적합성, 미니맵과 확대 포함.
- **속도 v0.4.1:** 계획용 일시정지; **정상** 1.6초마다 1개월, **빠름** 0.8초마다, **Turbo** 약 0.27초마다(월이 분처럼), X/스페이스로 월별 진행도 가능.
- **안내 임무 v0.3.1(처음 10분):** 플랜틴/혼작 3구획(초기 흐름), 커피/혼작 3구획(미래)에 도달하고, 문화 관리 작업 2개(잎제거 8–9잎, 가지치기, 트랩, 석회)를 적용하고, 개울/숲 옆이나 비탈에 그늘 심기; 각각 한 번만 $300 보너스를 지급하고 72개월 임기와 공존.
- **교육 메시지 v0.3.1:** 셀을 검사하고 작업을 적용하거나 거부할 때 1–2줄로 이유 설명(예: 부식산은 시가토카를 고치지 않음; 그루터기 자르기는 성년 커피용).
- **균형 v0.3.2(2단계):** 커피만 = 중장기 잠재력 최대(18–36개월 상승, 4–5월과 10–11월 수확, 나이/그루터기, 좀벌레/녹병, pH/토양에 민감; 습식 가공은 코드에서 실제로 **+35%**, 창고는 수확 후 손실 10% 회피, 인접 길 강화). 플랜틴 = 9–12개월 상승의 월 흐름(단작 6.6 t/ha; 혼작 4.5–4.9 t/ha/주기), 기후/관개, 잎제거 8–9잎, 시가토카/바구미/모코병에 따름(모코병은 박멸하고 잎제거하지 않음). 혼작 = 월 수입 + 그늘/유기물, 커피는 **시비 0.75 / 무비 0.72**, 영양(칼륨)과 구획당 일용 노동자 2명 요구. 화면 패널이 3선택지를 비교.
- **현금흐름 v0.3.2:** 매월 화면과 일지에 내역: 커피 + 플랜틴 수입 대 일용 노동자, 수확(성과급), 유지, 신용 이자 월 1.5%, 월 사이에 이미 낸 것(작업, 지급, 건설, 부채 상환)과 누적. 현금이 떨어지면 게임은 가장 큰 항목과 커피 수확 없는 달인지 설명.
- **식재 거리 v0.4.1:** 커피, 플랜틴, 혼작을 고를 때 **넓음 / 표준 / 빽빽** 선택(버튼, F키, 오른쪽 스틱). 커피: 2×2=2500, 2×1=5000, 1.5×1=6667주/ha. 플랜틴: 3×3=1111, 3×2=1667, 2×2=2500/ha. 혼작: 14 m마다 장벽(357플랜틴/ha, 커피 0.92/0.90), 표준 포기 278/ha(커피 0.75/0.72 La Catalina), 경쟁 많은 빽빽(0.68/0.64). 거리는 셀당 주수, 초기 비용, 묘목장 소비, 수확, 일용 노동자, 토양/영양 경쟁, 좀벌레/녹병/시가토카/바구미 압력을 바꿉니다: 빽빽은 상한을 올리지만 투입, 물, 관리, 수확을 요구; 넓음은 싸고 건강을 편하게 하지만 셀당 상한은 낮습니다.
- **목표:** 25짐, 현금 ≥ $90,000, 평균 토양 ≥ 55 → 승리. 파산이나 목표 없는 임기 종료 → 패배. 자동 로컬 저장.

## 당신 책의 데이터(v0.5.1에서 매개변수 64개)

Lucas의 명령(2026-12-13): 게임은 그의 책 작물 데이터를 사용합니다. 각 매개변수는 `datos-libros.json` / `datos.js`에 있고, 게임 안에서 **«📚 Datos de tus libros»** 버튼으로 표시되며, 증거 라벨을 가집니다: **실측**, **문헌**, **외삽**, **게임 균형**. 지어낸 것은 실제 데이터로 제시되지 않습니다; 예: 부식산은 시가토카를 낮추지 않습니다. 저자 책에는 플랜틴 시가토카/Foc에 대한 부식산염 시험이 0이기 때문입니다.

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

## Xbox에서 시험하기(아무것도 공개하지 않기)

정확한 경로, 순서대로:

1. **Dev Mode(당신 본체에서 테스트):** Xbox에서 개발자 모드 활성화(*Xbox Dev Mode* 앱, Lucas 개발자 계정 승인됨), Dev Mode로 재시작하고 PC에서 원격 포털 열기: `https://<IP-de-tu-Xbox>:11443`.
2. **PWA를 MSIX로 패키징:** 이 폴더를 자기 HTTPS 호스팅(예: lucasmateo.cloud 하위 도메인)에 올리고, [PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows*로 Partner Center의 정확한 `Package/Identity/Name`과 `Publisher`를 사용해 패키지 생성. 대안: 같은 manifest로 로컬 HTML 패키징.
3. **본체에 설치:** Dev Mode 원격 포털 → *Add* → 생성한 `.msix`(또는 `.appx`) 업로드 → *Launch*. 게임은 전체 화면으로 열리고 컨트롤러는 바로 동작합니다(Gamepad API).
4. **Partner Center(Lucas가 공개를 결정할 때):** *MSIX or PWA game* 제품 생성, 이름 예약, 계정 신원으로 서명한 패키지 업로드, 목록 완성(`icons/`에 이미 있는 512×512 아이콘, 스크린샷, 설명, 연령 등급)하고 인증으로 보내기. **이것들은 아무것도 공개되지 않았습니다.**

솔직한 메모: 프로토타입은 아직 본체 안에서 실행되지 않았습니다; 이 VM에서 자동 논리와 렌더링 테스트로 검증됐습니다(아래). Dev Mode 첫 실제 테스트는 위 1–3단계입니다.

## 검증

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

v0.4.1 결과: `node test_juego.js`는 5단계를 더합니다——초기 자본 $50,000, 신용 한도 $60,000 표시와 한도 초과 거부; 커피 거리 셀당 250/500/667주로 비용/묘목장/일용 노동자 증가, 수확 넓음 < 표준 < 빽빽, 장벽은 포기보다 벌이 적고, 빽빽은 녹병/시가토카에 압력; 속도 일시정지/정상/빠름/Turbo(Turbo는 정상 간격당 6개월)에 1x/2x 별칭과 단계 실행; 라벨 있는 매개변수 64개. 5단계 스크린샷: `captura-paso5.png`.
v0.4.0 결과: `node test_juego.js`는 규모 도약을 더합니다——시작 0.08 ha/400그루, 0.1 ha 셀 구매, 할인 헥타르와 건설 시 자동 구매; 엘니뇨/중립/라니냐 기후로 비가 다르고, 녹병/시가토카 압력과 비탈 침식; 커피와 플랜틴 최적 대 나쁜 고도; 생산하는 묘목장과 묘목 400을 소비하는 식재; 어림/생육/생산/성년 단계; 라벨 있는 매개변수 54개. 4단계 스크린샷: `captura-paso4.png`(실제 상태 PIL 렌더링; 이 VM에는 그래픽 브라우저가 없고 DOM/canvas stub smoke는 녹색).
v0.3.3 결과: `node test_juego.js`는 3단계를 더합니다——임계 좀벌레 5% / 녹병 10% / 시가토카-잎 / 바구미-트랩 / 모코병-박멸의 주요 진단, 작물 밖 작업은 요금 없이 거부, 교차 치유 없음(부식질/녹병/잎제거는 자기 것이 아닌 것을 고치지 않음), 커피 좀벌레와 플랜틴 바구미 위생 트랩에 월 효과, 그루터기 60개월 이상에서 18 회복, 일시 가지치기, 석회 pH→5.5, 습도/그늘/관리로 다른 변화, 실제 압력에 따른 건강 레이어; 매개변수 46개 온전. 3단계 스크린샷: `captura-paso3.png`.
v0.3.2 결과: `node test_juego.js`는 2단계를 더합니다——자동 전략(구획 6개, 72개월: 플랜틴 첫 수입 9개월 대 커피 22개월; 총수입 커피만 > 플랜틴만; 혼작은 월 수입 + 커피), 혼작 벌 0.75/0.72와 관리 수확에서 습식 가공 ×1.35, 창고/길 강화, 월 1.5% 이자로 항목별 합산하는 투명 흐름, 작업/지급/건설/부채 상환 기록과 현금 하락 시 설명; 잎제거는 시가토카를 낮춤(바구미/모코병은 아님, v0.3.3부터), 모코병은 박멸로 설명; 매개변수 46개 온전. 2단계 스크린샷: `captura-paso2.png`.
v0.3.1 결과: `node test_juego.js`는 완전 흐름, 출처/라벨 있는 매개변수 46개, 보호 지형, 작업 효과/비용, 레이어, 옛 저장 이전, 1단계를 검증: 일시정지는 0개월 진행, 1x는 1, 2x는 간격당 2 진행; 이른 플랜틴, 문화 관리, 물 보호 임무가 한 번 보너스로 완료; 부식질/시가토카 메시지, 잎제거 8–9잎, 그루터기, 개울 존재하고 간결. 레이어별 스크린샷: `captura-mapa.png`, `captura-capa-suelo.png`, `captura-capa-sanidad.png`, `captura-capa-humedad.png`, `captura-capa-aptitud.png`; 1단계 스크린샷: `captura-paso1.png`. 이 VM에는 그래픽 브라우저가 없습니다; 스크린샷은 게임 실제 상태의 PIL 렌더링입니다.

## 구조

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

개인 데이터 없음, 키 없음, 네트워크 없음: 모두 플레이어 기기에서 로컬로 동작합니다.

## 🎓 게임 속 컴퓨터 개념(v0.7.0)

팟캐스트 **Conceptos Informáticos con Ejemplos de Finca**의 개념은 수동 퀴즈가 아니라 의사결정 도전으로 게임 안에 있습니다: 각 도전은 농장에서 실제 일을 함으로써(심기, 월 진행, 작업 적용, 물탱크 짓기, 땅 사기…) 열리고, 올바른 관리 결정을 선택함으로써 풀리며, 농장 비유로 개념을 설명하는 즉각 피드백이 있습니다. 처음에 맞히면 100 XP(실패 후 50, 연속 보너스 포함); 5레벨(🌱마을 견습생부터 🎓프로그래머 농학자까지)과 3/6/9/13개념에서 배지가 있습니다. 도전 13개: 라벨 있는 데이터와 날짜·시간대 정렬(001회 xarray), 변수, 조건, 결측 데이터(NaN), 루프, 목록, 사전, 캐시, 함수, 백업, 디버깅. **7/8/9**키나 선택지를 눌러 답합니다; 진행은 로컬 게임에 저장되고 옛 게임은 잃지 않고 이전합니다. 보상은 XP: 시뮬레이션 경제를 건드리지 않습니다.

[HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything)(MIT 라이선스; fork `iglm/Game-Anything` 관찰 중)에서 수확한 게임화 생각: 결정하며 배우기, 즉각 피드백, 다시 플레이하며 나아지기, 규칙에 내장된 지식. 도전 코드는 자체이며 의존성도 네트워크도 없습니다: 게임은 100% 오프라인 자율로 남습니다.

## 상태와 개인정보

- **상태:** v0.7.1 브라우저/PWA에서 플레이 가능; 다음 단계는 [`ROADMAP.md`](ROADMAP.md)에 따릅니다. 아직 Xbox 안에서 실행되지 않았고 Partner Center에 공개되지 않았습니다.
- **개인정보:** 계정 없음, 키 없음, 개인 데이터 없음, 필수 네트워크 없음; 저장은 플레이어 기기에만 있습니다.
- **라이선스:** MIT, 저자 Lucas Mateo Tabares Franco.

> 역사: 옛 내부 이름 «Vereda Viva»(초기 프로토타입 v0.1.0–v0.2.0); 2026-12-13부터 보이는 공식 이름은 **Simulación de Cultivos**입니다.


---

<!-- m374-mapa-visual -->
## 🗺️ 저장소 비주얼 맵

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

이 맵은 저장소가 오늘 실제로 담고 있는 것만 요약합니다: 트리의 파일 59개, 주 언어 JavaScript, 라이선스 MIT. 위 배지는 손으로 쓴 숫자가 아니라 GitHub 동적 배지(마지막 커밋, 크기, 언어)이며, 저장소가 바뀌면 배지도 자동으로 바뀝니다.

### 아키텍처와 흐름 한눈에 보기

```mermaid
flowchart LR
  U["사용자"]
  G["브라우저 게임(PWA)"]
  MA["지도와 작물 레이어"]
  SI["책 데이터 시뮬레이션"]
  B["DOI 도서"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| 찾는 것 | 어디에 있는지 | 사용법/들어가는 법 |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| `datos.js` | [`datos.js`](datos.js) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |
| 문서(docs/) | [`docs/`](docs/) | 링크된 폴더나 파일을 열고 그 README나 가이드를 따르세요. |

### 실제 형태, 플랫폼, 버전

| 형태/플랫폼 | 어디에 있는지 | 솔직한 메모 |
|---|---|---|
| PWA / navegador | [index.html](index.html) | 이 README 위쪽 섹션에 단계별 설명이 있습니다. |
| MSIX / Xbox | [msix/](msix/) | 이 README 위쪽 섹션에 단계별 설명이 있습니다. |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | 이 README 위쪽 섹션에 단계별 설명이 있습니다. |

저자: **Lucas Mateo Tabares Franco** · 라이선스 MIT · 저장소: [`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## 이 프로젝트 지원하기

이 프로젝트는 라이선스 아래 무료이고 오픈소스이며, 계속 그럴 것입니다. 유용하고 Lucas Mateo Tabares Franco의 작업을 지원하고 싶다면 자발적 기부를 할 수 있습니다. 기부는 사용 요건이 아니며, 기능이나 지원을 사지 않고, 라이선스를 바꾸지 않습니다.

- **Binance Pay ID(Binance UID):** `73300140`

<details>
<summary>암호화폐 기부</summary>

- **USDT(BEP20 / BNB Smart Chain 네트워크):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC(Bitcoin 네트워크):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX(Tron / TRC20 네트워크; 최소 입금 >0.99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

각 자산에 표시된 네트워크만 사용하십시오; 다른 네트워크로 보내면 자금을 잃을 수 있습니다.
</details>
