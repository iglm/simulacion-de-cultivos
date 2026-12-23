🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# Simulação de Culturas (Simulación de Cultivos)

Um jogo tipo *Cities: Skylines* mas de **agronomia cafeeira**: és o presidente agrónomo de uma aldeia rural (vereda) e constróis caminhos, casas, armazém, benefício húmido, viveiro, tanque de água, cerca, parcelas de café, banana-da-terra (plátano) e consórcio café+plátano, sombra e rega; aplicas ácidos húmicos e fertilização; controlas a broca e a ferrugem; e sobrevives ao clima, ao preço do café e ao crédito.

**Autor: Lucas Mateo Tabares Franco** · v0.7.1 mapa jogável no telemóvel (inspetor e legenda fora do mapa, mapa fixo ao descer às ferramentas, toque sem mover a página; TV/comando intactos), sobre Conceptos Informáticos gamificados v0.7.0, o menu por categorias v0.6.1 e os props Text3D v0.6.0 · 100 % autónomo local (2026-12-14) · Licença MIT

📄 **Descrição completa v0.3.0 (PDF, 21 páginas, com capturas):** [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) — documento para pedir opinião a outra IA sem contexto prévio: conceito, mecânicas, 20 ferramentas, 46 parâmetros com fonte/etiqueta, arquitetura Xbox, limites, roadmap e perguntas de crítica. A v0.3.1 acrescentou o Passo 1, a v0.3.2 o Passo 2, a v0.3.3 o Passo 3, a v0.4.0 o salto de escala, a v0.4.1 o Passo 5, a v0.4.2 Xbox/TV/MSIX, a v0.4.3 o Passo 7 de qualidade, a v0.5.0 o mapa contínuo, a v0.5.1 o render cartográfico e a v0.6.0 os props Text3D descritos abaixo.

## Jogar já (sem instalar nada)

- **Um só arquivo:** abre `Simulacion-de-Cultivos-jugable.html` em qualquer navegador (PC, telemóvel, TV).
- **Pasta PWA:** serve esta pasta por HTTPS ou em local: `python3 -m http.server 8000` e abre `http://localhost:8000/`. Como PWA pode instalar-se e funciona sem ligação (service worker + guardado local).

## Controlos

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

Interface pensada para TV: área segura de 5 % (TV safe area), foco visível amarelo de alto contraste (cursor com dupla borda e botões `.pad-focus`), texto grande, layout compacto com barra de estado sempre visível (ferramenta, camada, distância, velocidade e cursor) e cartões fundidos sem blocos repetidos.

**HUD coerente v0.4.3 (Passo 7):** uma só fonte (`hudSummary`) para hectares próprios, equivalente em café, plantas semeadas, mudas de viveiro e trabalhadores: arranque 0,08 ha ≈ 400 árvores (0,08 × 5.000/ha), viveiro 400 mudas de café + 120 de plátano, trabalhadores necessários/capacidade; ao comprar um hectare passa a 1,08 ha ≈ 5.400. Células sem lote, floresta e ribeiro não mostram pressões de broca/ferrugem/sigatoka/gorgulho (camada sanidade em cinzento = não se aplica) e cada lote só mostra as pragas da sua cultura.

**Guardado local v2 (v0.4.2):** guarda-se só com versão e UI — terra comprada/hectares, distância por lote, idade/etapa, clima El Niño/La Niña, velocidade, cursor/câmara/camada/ferramenta/painel — e migra partidas velhas planas e a chave anterior `vereda-viva` sem partir a partida; guardado corrupto arranca partida nova.

**MSIX / Dev Mode:** configuração em [`msix/partner-center.json`](msix/partner-center.json) (placeholders `REPLACE_WITH_*`: Identity/Publisher copiam-se exatos do Partner Center, nunca se inventam) e checklist completo em [`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md), sem publicar nada.

**Passo A (endurecimento v0.5.0):** service worker purga caches anteriores em `activate`, MSIX alinhado a `0.6.0.0` sem tocar Identity/Publisher/URL, falha de `localStorage` com aviso visível `save-warning` sem mutar a partida, e testes de purga, erro de guardado, coerência de versão e comando sem ações órfãs. Checklist em `docs/XBOX-DEV-MODE-MSIX.md`.

## v0.6.0 — Props Text3D: edifícios de verdade, não emoji

![Props Text3D v0.6.0](captura-paso10.png)

Casa, armazém, benefício, viveiro, tanque de água e cerca já não são um emoji sobre um prisma: são **geometria paramétrica real** gerada com [Text3D Engine](https://github.com/iglm/text3d-engine), o motor 3D por texto próprio do autor (licença MIT). Cada peça nasce de uma linha DSL — `casa(ancho=6, fondo=5) | rotar(grados=180)`, `beneficiadero(ancho=6.4, fondo=4.6)`, `tanque(radio=1.0, alto=2.0)`, `cerca(largo=9, postes=5)`, `vivero(ancho=5.2, fondo=3.6, filas=2)` — com partes semânticas (telhado, tremonha, tampa, travessas, tela de sombra). A malha (1.228 triângulos) ficou **cozida em `props-text3d.js`**: o jogo projeta-a isométrico em canvas com faces traseiras fora, sombreado por normal e ordem do pintor, sem depender do motor, sem rede e sem nenhuma dependência GPL. Regenerar os props é um comando com uma cópia local do motor: `python3 tools/generar-props-text3d.py --motor <ruta>`.

Duas construções novas com efeito (etiqueta: balanço de jogo): **tanque de água** ($1.600) dá +10 de humidade às parcelas vizinhas e amortece o castigo do mês seco; **cerca** ($500) baixa a pressão de broca e gorgulho nas parcelas vizinhas. Total: 23 ferramentas.

## v0.5.1 — Render cartográfico contínuo

![Render cartográfico v0.5.1](captura-paso9.png)

Superfície topográfica contínua por interpolação bilinear de elevação (`elevationAt`), sombreado hillshade segundo gradiente/aspeto e curvas de nível por marching squares (`contourSegments`), sem rombos com bordas duras. Ribeiro e caminhos desenham-se como polilinhas suaves Catmull-Rom; café, plátano, consórcio, sombra e floresta variam densidade/altura segundo idade, saúde, distância de sementeira e detalhe progressivo ao fazer zoom. Seis camadas temáticas (`normal`, `suelo`, `sanidad`, `humedad`, `aptitud`, `tierra`) com gradiente e legenda clara; sem símbolos `$` repetidos na vista normal: o preço exato vive no inspetor contextual flutuante ou na camada terra. HUD flutuante mínimo sobre o mapa (inspetor + legenda), controlos Xbox/teclado/rato e guardado local intactos, 100 % autónomo sem servidor.

## v0.5.0 — Mapa contínuo de fazenda real

A vista deixa de se sentir como grelha com cartões: mapa cartográfico contínuo com vale central, encostas suaves e montanhosas, alta montanha, margem/ribeiro, floresta protetora, caminho de aldeia, curvas de nível, etiquetas de zona, bússola, escala e retícula de inspeção. Câmara suave com deslocamento, zoom 0,65–2,6× e inclinação/relevo 28–78 % (arrastar, roda, `[ ]`, LT/RT e stick direito), HUD limpo e paleta horizontal.

**A terra vale diferente segundo a geografia:** preço e potencial café/plátano por zona, pendente, altitude (café ótimo 1.200–1.800 m s. n. m.; plátano 0–1.600), proximidade a água e a caminho. Na semente base o valor vai de $700 a $2.800 por 0,1 ha; uma parcela plana premium de exemplo vale $2.600 frente a $650 em alta montanha íngreme. Ribeiro e floresta protegem-se, sem preço.

**100 % autónomo local:** mapa, simulação, clima, viveiro, idades, distância, economia e guardado funcionam no equipamento, sem ligação nem servidor externo. Não há endpoints, sincronização nem implantação a manter.

## Mecânicas (simulação por meses, mandato de 6 anos)

- **Capital e crédito v0.4.1:** capital inicial cómodo **$50.000** e limite de crédito **$60.000** a 1,5 %/mês desde o princípio, com disponível visível em painel/HUD, para comprar hectares e infraestrutura sem asfixia apesar do terreno inicial de ~400 árvores. Botão crédito +$10.000, pagamento $5.000.
- **Construção:** caminhos (conectividade +15 % rendimento), casas (mão de obra), armazém (menos perdas), benefício (café +35 %), viveiro (sementeiras mais baratas e sãs), sombra, rega.
- **Parcelas:** café, plátano (rendimento mensal) e consórcio café+plátano; café primeira colheita aos 18 meses e plena aos 36; plátano desde 9–12 meses (dados de livros).
- **Solo/fertilidade:** esgota-se com café só; recupera-se com plátano, consórcio, sombra e ácidos húmicos. Fertilização dá impulso temporário.
- **Sanidade v0.3.3 (Passo 3):** manejo integrado sem soluções mágicas. Café: **broca** com limiar de ação **5 %** de frutos brocados e **ferrugem** com limiar **10 %** de incidência, evolução mensal segundo clima/humidade, sombra, poda, nutrição, armadilha e re-colheita/repasse. Plátano/consórcio: **sigatoka** com desfolha seletiva deixando **8–9 folhas à floração e ≥5 à colheita** (sobre-desfolhar rejeita-se), **gorgulho** com armadilha sanitária e material são, e **moko** só com erradicação/sanidade. Ácidos húmicos melhoram solo/raiz de forma modesta e **não curam** sigatoka, gorgulho nem moko; controlo de ferrugem não cura sigatoka e desfolha não cura gorgulho/moko. Trabalhos só onde corresponde: recepa de cafezal **60+ meses** com retorno de **18 meses**, poda com efeito temporário de 6 meses, calagem aproximando pH para **5,5** e rejeitada se já está no objetivo. Painel 🩺 e inspeção dizem o **problema dominante**, o seu nível frente ao limiar e o **trabalho que ataca a causa**; a camada sanidade pinta pressão real por cultura e o ponto vermelho marca alerta.
- **Escala e terra v0.4.0:** arrancas com **0,08 ha habilitados ≈ 400 árvores** (0,08 × 5.000 café/ha) e viveiro com 400 mudas de café. O resto do mapa compra-se: ferramenta **Comprar terra** (célula 0,1 ha segundo aptidão e pendente), botão **Comprar hectare** (10 células com desconto) ou construindo em terra não própria, que primeiro a compra. Ribeiro/floresta protetora não se compra para construir. HUD e painel mostram hectares e capacidade de árvores.
- **Clima ENSO v0.4.0:** fases neutro / **El Niño** (chuva ×0,55, +1,5 °C, plátano sensível sem rega) / **La Niña** (chuva ×1,45, mais ferrugem e sigatoka, erosão em encostas), com sol/nublado/chuva visível no mapa.
- **Altitude v0.4.0:** cada lote tem m s. n. m. com efeito real: café ótimo **1200–1800** e plátano **0–1600**; fora do intervalo baixam desenvolvimento e produtividade, além da aptidão por pendente.
- **Viveiro e idades v0.4.0:** inventário de mudas café/plátano com qualidade; o edifício viveiro produz material cada mês e semear consome stock próprio (melhor saúde inicial) ou material externo. Cada lote leva etapa **jovem / crescimento / produção / adulto**, nutrição, idade, colheita e sanidade próprias.
- **Vista 3D v0.4.0:** mapa isométrico com relevo por altitude, faces laterais, volume/altura de plantas segundo idade e cultura, edifícios com volume, terra à venda atenuada com 🧭, chuva animada e sol segundo clima. A lógica pura continua separada e testável em Node; canvas/comando é só camada visual.
- **Clima base:** chuva mensal sazonal tipo zona cafeeira; meses secos castigam sem rega, excesso de chuva sobe a ferrugem.
- **Colheita:** café em abr–mai e out–nov (cargas de pergaminho seco, unidade do jogo); preço do café com passeio aleatório.
- **Mão de obra:** cada cultura/edifício pede jornaleiros; sem casas suficientes, tudo rende menos.
- **Terreno v0.3.0:** cada célula tem altitude, pendente, pH, humidade e aptidão café/plátano; ribeiro e floresta protetora não são construíveis e protegem água/solo vizinho.
- **Trabalhos v0.3.0:** recepa de cafezal adulto, poda, desfolha seletiva, armadilha de broca permanente e calagem segundo pH.
- **Camadas v0.3.0:** normal, solo, sanidade, humidade e aptidão, com minimapa e zoom.
- **Ritmo v0.4.1:** pausa para planear; **Normal** 1 mês cada 1,6 s, **Rápido** cada 0,8 s e **Turbo** cada ~0,27 s (meses como minutos), além de avançar mês a mês com X/Espaço se preferes passo a passo.
- **Missões guiadas v0.3.1 (primeiros 10 minutos):** chegar a 3 parcelas com plátano/consórcio (fluxo cedo), 3 com café/consórcio (futuro), aplicar 2 trabalhos de manejo cultural (desfolha 8–9 folhas, poda, armadilha ou calagem) e semear sombra junto a ribeiro/floresta ou em encosta; cada uma paga bónus único de $300 e convive com o mandato de 72 meses.
- **Mensagens educativas v0.3.1:** ao inspecionar uma célula e ao aplicar ou rejeitar um trabalho, 1–2 linhas explicam o porquê (p. ex. os ácidos húmicos não curam sigatoka; a recepa é para cafezal adulto).
- **Balanço v0.3.2 (Passo 2):** café só = maior potencial a médio/longo prazo (rampa 18–36 meses, colheitas abr–mai e out–nov, sensível a idade/recepa, broca/ferrugem e pH/solo; benefício **+35 %** real em código, armazém evita 10 % de perda pós-colheita e caminho adjacente potencia). Plátano = fluxo mensal com rampa 9–12 meses (6,6 t/ha monocultura; 4,5–4,9 t/ha/ciclo em consórcio), sujeito a clima/rega, desfolha 8–9 folhas e sigatoka/gorgulho/moko (moko erradica-se, não se desfolha). Consórcio = rendimento mensal + sombra/matéria orgânica com café a **0,75 fertilizado / 0,72 sem fertilizar**, exigindo nutrição (potássio) e 2 jornaleiros por parcela. Painel no ecrã compara as 3 opções.
- **Fluxo de caixa v0.3.2:** cada mês desglosa-se no ecrã e no diário: rendimentos café + plátano frente a jornaleiros, colheita (à peça), manutenção e juro do crédito 1,5 %/mês, mais o já pago entre meses (trabalhos, pagamentos, construção, pagamento de dívida) e acumulado. Se a caixa baixa, o jogo explica a rubrica maior e se é mês sem colheita de café.
- **Distância de sementeira v0.4.1:** ao escolher café, plátano ou consórcio seleciona-se **ampla / padrão / densa** (botões, tecla F ou stick direito). Café: 2×2=2500, 2×1=5000 e 1,5×1=6667 plantas/ha. Plátano: 3×3=1111, 3×2=1667 e 2×2=2500/ha. Consórcio: barreiras cada 14 m (357 plátano/ha, café 0,92/0,90), touceiras padrão 278/ha (café 0,75/0,72 La Catalina) e denso com mais competência (0,68/0,64). A distância muda plantas/célula, custo inicial, consumo de viveiro, rendimento, jornaleiros, competência por solo/nutrientes e pressão de broca/ferrugem/sigatoka/gorgulho: denso sobe o teto mas exige insumos, água, manejo e colheita; amplo barateia e alivia sanidade com menor teto por célula.
- **Objetivos:** 25 cargas, caixa ≥ $90.000 e solo médio ≥ 55 → vitória. Falência ou fim do mandato sem metas → derrota. Guardado automático local.

## Dados dos teus livros (64 parâmetros em v0.5.1)

Ordem de Lucas (2026-12-13): o jogo usa os dados de culturas dos seus livros. Cada parâmetro vive em `datos-libros.json` / `datos.js`, mostra-se dentro do jogo com o botão **«📚 Datos de tus libros»** e leva etiqueta de evidência: **medido**, **literatura**, **extrapolado** ou **balanço de jogo**. Nada inventado apresenta-se como dado real; p. ex. os ácidos húmicos não baixam sigatoka porque nos livros do autor constam zero ensaios de humatos contra sigatoka/Foc em plátano.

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

## Prová-lo em Xbox (sem publicar nada)

Rota exata, em ordem:

1. **Dev Mode (prova na tua consola):** ativa o modo programador na Xbox (app *Xbox Dev Mode*, conta de programador de Lucas já aprovada), reinicia em Dev Mode e abre o portal remoto desde o PC: `https://<IP-de-tu-Xbox>:11443`.
2. **Empacotar a PWA como MSIX:** sobe esta pasta a um hosting HTTPS próprio (p. ex. um subdomínio de lucasmateo.cloud) e gera o pacote com [PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows*, usando o `Package/Identity/Name` e `Publisher` exatos do Partner Center. Alternativa: empacotar o HTML local com o mesmo manifest.
3. **Instalar na consola:** no portal remoto de Dev Mode → *Add* → sobe o `.msix` (ou `.appx`) gerado → *Launch*. O jogo abre em ecrã inteiro e o comando funciona de uma vez (Gamepad API).
4. **Partner Center (quando Lucas decidir publicar):** criar produto *MSIX or PWA game*, reservar nome, subir o pacote assinado com a identidade da conta, completar ficha (ícone 512×512 já incluído em `icons/`, capturas, descrição, classificação por idades) e enviar a certificação. **Nada disto foi publicado.**

Nota honesta: o protótipo ainda não foi executado dentro da consola; verificou-se nesta VM com testes automatizados de lógica e render (ver abaixo). A primeira prova real em Dev Mode é o passo 1–3 acima.

## Verificação

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

Resultado v0.4.1: `node test_juego.js` acrescenta Passo 5 — capital inicial $50.000, limite crédito $60.000 visível e rejeição sobre limite; distância café 250/500/667 plantas por célula com custo/viveiro/jornaleiros crescentes, rendimento ampla < padrão < densa, barreiras penalizam menos que touceiras, denso pressiona ferrugem/sigatoka; ritmo pausa/normal/rápido/turbo (turbo 6 meses por intervalo normal) com alias 1x/2x e passo a passo; 64 parâmetros etiquetados. Captura Passo 5: `captura-paso5.png`.
Resultado v0.4.0: `node test_juego.js` acrescenta salto de escala — arranque 0,08 ha/400 árvores, compra de célula 0,1 ha, hectare com desconto e auto-compra ao construir; clima Niño/neutro/Niña com chuva diferenciada, pressão ferrugem/sigatoka e erosão de encosta; altitude ótima vs má em café e plátano; viveiro que produz e sementeira que consome 400 mudas; etapas jovem/crescimento/produção/adulto; 54 parâmetros etiquetados. Captura Passo 4: `captura-paso4.png` (render PIL do estado real; esta VM não tem navegador gráfico, smoke DOM/canvas com stub em verde).
Resultado v0.3.3: `node test_juego.js` acrescenta Passo 3 — diagnóstico dominante com limiares broca 5 % / ferrugem 10 % / sigatoka-folhas / gorgulho-armadilha / moko-erradicar, trabalhos rejeitados sem cobrança fora de cultura, sem curas cruzadas (húmicos/ferrugem/desfolha não curam o que não lhes toca), armadilha sanitária broca em café e gorgulho em plátano com efeito mensal, recepa 60+ meses com retorno 18, poda temporária, calagem pH→5,5, evolução diferenciada por humidade/sombra/manejo e camada sanidade por pressão real; 46 parâmetros intactos. Captura Passo 3: `captura-paso3.png`.
Resultado v0.3.2: `node test_juego.js` acrescenta Passo 2 — estratégias automatizadas (6 parcelas, 72 meses: primeiro rendimento plátano mês 9 vs café mês 22; rendimento total café só > plátano só; consórcio com rendimento mensal + café), penalização consórcio 0,75/0,72 e benefício ×1,35 em colheita controlada, armazém/caminho potenciam, fluxo transparente que soma por rubricas com juro 1,5 %/mês, trabalhos/pagamentos/construção/pagamento de dívida registados e explicação quando a caixa baixa; desfolha baixa sigatoka (gorgulho/moko não, desde v0.3.3) e moko explica-se como erradicação; 46 parâmetros intactos. Captura Passo 2: `captura-paso2.png`.
Resultado v0.3.1: `node test_juego.js` verifica fluxo completo, 46 parâmetros com fonte/etiqueta, terreno protegido, efeito/custo de trabalhos, camadas, migração de guardado velho e o Passo 1: pausa avança 0 meses, 1x avança 1 e 2x avança 2 por intervalo; missões de plátano cedo, manejo cultural e proteger água cumprem-se com bónus único; mensagens de húmicos/sigatoka, desfolha 8–9 folhas, recepa e ribeiro presentes e breves. Capturas por camada: `captura-mapa.png`, `captura-capa-suelo.png`, `captura-capa-sanidad.png`, `captura-capa-humedad.png`, `captura-capa-aptitud.png`; captura Passo 1: `captura-paso1.png`. Esta VM não tem navegador gráfico; a captura é render PIL do estado real do jogo.

## Estrutura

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

Sem dados pessoais, sem chaves, sem rede: tudo corre local no equipamento do jogador.

## 🎓 Conceitos Informáticos no jogo (v0.7.0)

Os conceitos do podcast **Conceptos Informáticos con Ejemplos de Finca** vivem dentro do jogo como desafios de decisão, não como quiz passivo: cada desafio desbloqueia-se fazendo algo real na fazenda (semear, avançar meses, aplicar trabalhos, construir o tanque, comprar terra…) e resolve-se escolhendo a decisão correta de manejo, com retroalimentação imediata que explica o conceito com a analogia de fazenda. Acertar à primeira dá 100 XP (50 após falhar, mais bónus por sequência); há 5 níveis (de 🌱 Aprendiz da aldeia a 🎓 Agrónomo programador) e insígnias aos 3/6/9/13 conceitos. São 13 desafios: dados com etiquetas e alinhamento por data e fuso horário (episódio 001 xarray), variável, condicional, dado em falta (NaN), ciclo, lista, dicionário, cache, função, respaldo e depurar. Responde-se com as teclas **7/8/9** ou tocando a opção; o avanço guarda-se na partida local e as partidas velhas migram sem perder nada. A recompensa é XP: não toca a economia da simulação.

Ideias de gamificação colhidas de [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) (licença MIT; fork `iglm/Game-Anything` em observação): aprender decidindo, feedback imediato, melhorar rejogando e conhecimento incrustado nas regras. O código dos desafios é próprio, sem dependência nem rede: o jogo continua 100 % autónomo offline.

## Estado e privacidade

- **Estado:** v0.7.1 jogável em navegador/PWA; passo seguinte segundo [`ROADMAP.md`](ROADMAP.md). Ainda não executado dentro da Xbox nem publicado no Partner Center.
- **Privacidade:** sem contas, sem chaves, sem dados pessoais e sem rede obrigatória; o guardado vive só no equipamento do jogador.
- **Licença:** MIT, autor Lucas Mateo Tabares Franco.

> Histórico: nome interno anterior «Vereda Viva» (protótipo inicial v0.1.0–v0.2.0); o nome visível e oficial desde 2026-12-13 é **Simulación de Cultivos**.


---

<!-- m374-mapa-visual -->
## 🗺️ Mapa visual do repositório

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

Este mapa resume só o que o repositório contém de verdade hoje: 59 arquivos na árvore, linguagem principal JavaScript e licença MIT. Os selos acima são dinâmicos do GitHub (último commit, tamanho e linguagem), não números escritos à mão; se o repo mudar, o selo muda sozinho.

### Arquitetura e fluxo, num relance

```mermaid
flowchart LR
  U["Usuário"]
  G["Jogo no navegador (PWA)"]
  MA["Mapa e camadas da cultura"]
  SI["Simulação com dados dos livros"]
  B["Livros com DOI"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| O que você quer | Onde está | Como usar / entrar |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| `datos.js` | [`datos.js`](datos.js) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |
| Documentação (docs/) | [`docs/`](docs/) | Abra a pasta ou arquivo ligado e siga o seu README ou guia. |

### Formas, plataformas e versões reais

| Forma / plataforma | Onde está | Nota honesta |
|---|---|---|
| PWA / navegador | [index.html](index.html) | Detalhe passo a passo nas seções acima deste README. |
| MSIX / Xbox | [msix/](msix/) | Detalhe passo a passo nas seções acima deste README. |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | Detalhe passo a passo nas seções acima deste README. |

Autor: **Lucas Mateo Tabares Franco** · Licença MIT · Repositório: [`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## Apoia este projeto

Este projeto é gratuito e de código aberto sob a sua licença, e continuará a sê-lo. Se te resulta útil e queres apoiar o trabalho de Lucas Mateo Tabares Franco, podes fazer uma doação voluntária. Doar não é requisito para o usar, não compra funções nem suporte, e não muda a licença.

- **Binance Pay ID (UID de Binance):** `73300140`

<details>
<summary>Doação com criptomoedas</summary>

- **USDT (rede BEP20 / BNB Smart Chain):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (rede Bitcoin):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (rede Tron / TRC20; depósito mínimo >0,99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

Usa apenas a rede indicada para cada ativo; enviar por outra rede pode causar a perda dos fundos.
</details>
