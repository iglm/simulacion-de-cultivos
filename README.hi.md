🌐 [Español](README.md) · [English](README.en.md) · [中文简体](README.zh-CN.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md) · [हिन्दी](README.hi.md)

# फसल सिमुलेशन (Simulación de Cultivos)

*Cities: Skylines* जैसा, पर **कॉफ़ी कृषि विज्ञान** का खेल: आप ग्रामीण बस्ती (vereda) के कृषि-वैज्ञानिक महापौर हैं और रास्ते, घर, गोदाम, कॉफ़ी गीली प्रसंस्करण इकाई (beneficio), नर्सरी, पानी की टंकी, बाड़, कॉफ़ी भूखंड, प्लांटेन (plátano) और कॉफ़ी+प्लांटेन मिश्रित खेती, छाया और सिंचाई बनाते हैं; ह्यूमिक अम्ल और उर्वरक देते हैं; कॉफ़ी बेरी बोरर और कॉफ़ी पत्ती रतुआ नियंत्रित करते हैं; और जलवायु, कॉफ़ी कीमत और ऋण में जीवित रहते हैं।

**लेखक: Lucas Mateo Tabares Franco** · v0.7.1 मोबाइल पर खेलने योग्य मानचित्र (निरीक्षक और किंवदंती मानचित्र के बाहर, उपकरणों तक नीचे जाने पर मानचित्र स्थिर, पृष्ठ न हिलाने वाला स्पर्श; TV/नियंत्रक अक्षुण्ण), गेमीफाइड Conceptos Informáticos v0.7.0, श्रेणी मेनू v0.6.1 और Text3D props v0.6.0 पर · 100 % स्थानीय स्वायत्त (2026-12-14) · MIT लाइसेंस

📄 **पूर्ण विवरण v0.3.0 (PDF, 21 पृष्ठ, स्क्रीनशॉट सहित):** [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) — पूर्व संदर्भ बिना दूसरी AI से राय माँगने का दस्तावेज़: अवधारणा, यांत्रिकी, 20 उपकरण, स्रोत/लेबल सहित 46 पैरामीटर, Xbox वास्तुकला, सीमाएँ, रोडमैप और आलोचना प्रश्न। v0.3.1 ने चरण 1, v0.3.2 ने चरण 2, v0.3.3 ने चरण 3, v0.4.0 ने पैमाना छलांग, v0.4.1 ने चरण 5, v0.4.2 ने Xbox/TV/MSIX, v0.4.3 ने चरण 7 गुणवत्ता, v0.5.0 ने निरंतर मानचित्र, v0.5.1 ने मानचित्र रेंडर और v0.6.0 ने नीचे वर्णित Text3D props जोड़े।

## अभी खेलें (कुछ स्थापित न करें)

- **एक फ़ाइल:** किसी ब्राउज़र (PC, मोबाइल, TV) में `Simulacion-de-Cultivos-jugable.html` खोलें।
- **PWA फ़ोल्डर:** इस फ़ोल्डर को HTTPS या स्थानीय पर दें: `python3 -m http.server 8000` और `http://localhost:8000/` खोलें। PWA के रूप में स्थापित हो सकता है और ऑफ़लाइन चलता है (service worker + स्थानीय सहेज)।

## नियंत्रण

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

TV के लिए इंटरफ़ेस: 5 % सुरक्षित क्षेत्र (TV safe area), उच्च विरोधाभास पीला दृश्य फ़ोकस (दोहरी सीमा कर्सर और `.pad-focus` बटन), बड़ा पाठ, हमेशा दृश्य स्थिति पट्टी (उपकरण, परत, दूरी, गति और कर्सर) सहित सघन लेआउट और दोहराए ब्लॉक बिना मिले कार्ड।

**संगत HUD v0.4.3 (चरण 7):** अपने हेक्टेयर, कॉफ़ी समतुल्य, लगाए पौधे, नर्सरी पौध और श्रमिकों का एक स्रोत (`hudSummary`): शुरुआत 0.08 ha ≈ 400 पेड़ (0.08 × 5,000/ha), नर्सरी 400 कॉफ़ी पौध + 120 प्लांटेन, आवश्यक श्रमिक/क्षमता; एक हेक्टेयर खरीदने से 1.08 ha ≈ 5,400। भूखंड रहित, वन और नाला कोशिकाएँ बोरर/रतुआ/सिगाटोका/घुन दबाव नहीं दिखातीं (स्वास्थ्य परत धूसर = लागू नहीं) और हर भूखंड केवल अपनी फसल के कीट दिखाता है।

**स्थानीय सहेज v2 (v0.4.2):** संस्करण और UI सहित स्वयं सहेजता है — खरीदी भूमि/हेक्टेयर, भूखंड अनुसार दूरी, आयु/चरण, एल नीनो/ला नीना जलवायु, गति, कर्सर/कैमरा/परत/उपकरण/पैनल — और पुराने सपाट सहेज और पुरानी कुंजी `vereda-viva` को खेल तोड़े बिना स्थानांतरित करता है; भ्रष्ट सहेज नया खेल शुरू करता है।

**MSIX / Dev Mode:** विन्यास [`msix/partner-center.json`](msix/partner-center.json) में (प्लेसहोल्डर `REPLACE_WITH_*`: Identity/Publisher Partner Center से सटीक नकल होते हैं, कभी गढ़े नहीं जाते) और पूर्ण जाँच सूची [`docs/XBOX-DEV-MODE-MSIX.md`](docs/XBOX-DEV-MODE-MSIX.md) में, कुछ प्रकाशित किए बिना।

**चरण A (कठोरीकरण v0.5.0):** service worker `activate` पर पुराने कैश साफ़ करता है, MSIX Identity/Publisher/URL छुए बिना `0.6.0.0` से संरेखित, `localStorage` विफलता दृश्य `save-warning` चेतावनी सहित खेल बदले बिना, और साफ़, सहेज त्रुटि, संस्करण संगति और अनाथ क्रिया रहित नियंत्रक परीक्षण। जाँच सूची `docs/XBOX-DEV-MODE-MSIX.md` में।

## v0.6.0 — Text3D props: असली इमारतें, इमोजी नहीं

![Text3D props v0.6.0](captura-paso10.png)

घर, गोदाम, गीली प्रसंस्करण इकाई, नर्सरी, पानी टंकी और बाड़ अब प्रिज़्म पर इमोजी नहीं हैं: ये लेखक के अपने पाठ 3D इंजन [Text3D Engine](https://github.com/iglm/text3d-engine) (MIT लाइसेंस) से बनी **असली पैरामीट्रिक ज्यामिति** हैं। हर टुकड़ा एक DSL पंक्ति से जन्मता है — `casa(ancho=6, fondo=5) | rotar(grados=180)`, `beneficiadero(ancho=6.4, fondo=4.6)`, `tanque(radio=1.0, alto=2.0)`, `cerca(largo=9, postes=5)`, `vivero(ancho=5.2, fondo=3.6, filas=2)` — अर्थ भागों (छत, हॉपर, ढक्कन, आड़ी छड़ें, छाया कपड़ा) सहित। जाल (1,228 त्रिभुज) **`props-text3d.js` में बेक** है: खेल इसे पिछली सतह हटाकर, नॉर्मल छायांकन और चित्रकार क्रम से canvas पर सममितीय प्रक्षेपित करता है, इंजन पर निर्भर बिना, नेटवर्क बिना और GPL निर्भरता बिना। props फिर बनाना इंजन की स्थानीय प्रति से एक आदेश है: `python3 tools/generar-props-text3d.py --motor <ruta>`।

प्रभाव वाली दो नई इमारतें (लेबल: खेल संतुलन): **पानी टंकी** ($1,600) पड़ोसी भूखंडों को +10 नमी देती है और सूखे महीने की सज़ा नरम करती है; **बाड़** ($500) पड़ोसी भूखंडों पर बोरर और घुन दबाव घटाती है। कुल: 23 उपकरण।

## v0.5.1 — निरंतर मानचित्र रेंडर

![मानचित्र रेंडर v0.5.1](captura-paso9.png)

ऊँचाई द्विरेखीय अंतर्वेशन (`elevationAt`) से निरंतर स्थलाकृतिक सतह, ढाल/पहलू अनुसार hillshade छायांकन और marching squares समोच्च रेखाएँ (`contourSegments`), कठोर किनारे हीरे बिना। नाला और रास्ते चिकनी Catmull-Rom बहुरेखाओं के रूप में खींचे जाते हैं; कॉफ़ी, प्लांटेन, मिश्रित खेती, छाया और वन आयु, स्वास्थ्य, रोपण दूरी और ज़ूम पर प्रगतिशील विवरण अनुसार घनत्व/ऊँचाई बदलते हैं। छह विषय परतें (`normal`, `suelo`, `sanidad`, `humedad`, `aptitud`, `tierra`) प्रवणता और स्पष्ट किंवदंती सहित; सामान्य दृश्य में दोहराए `$` चिह्न नहीं: सटीक कीमत तैरते संदर्भ निरीक्षक या भूमि परत में है। मानचित्र पर न्यूनतम तैरता HUD (निरीक्षक + किंवदंती), Xbox/कीबोर्ड/माउस नियंत्रण और स्थानीय सहेज अक्षुण्ण, सर्वर बिना 100 % स्वायत्त।

## v0.5.0 — असली खेत का निरंतर मानचित्र

दृश्य कार्ड सहित जाल जैसा नहीं लगता: केंद्रीय घाटी, हल्के और पहाड़ी ढलान, ऊँचा पहाड़, किनारा/नाला, संरक्षक वन, बस्ती रास्ता, समोच्च रेखाएँ, क्षेत्र लेबल, कम्पास, पैमाना और निरीक्षण जाल सहित निरंतर मानचित्र। चिकना कैमरा पैन, ज़ूम 0.65–2.6× और झुकाव/उभार 28–78 % (खींचना, पहिया, `[ ]`, LT/RT और दायाँ स्टिक) सहित, साफ़ HUD और क्षैतिज पैलेट।

**भूमि भूगोल अनुसार अलग मूल्य की है:** क्षेत्र, ढलान, ऊँचाई (कॉफ़ी इष्टतम 1,200–1,800 m; प्लांटेन 0–1,600), पानी और रास्ते से निकटता अनुसार कीमत और कॉफ़ी/प्लांटेन क्षमता। आधार बीज में मूल्य प्रति 0.1 ha $700 से $2,800; उदाहरण समतल प्रीमियम भूखंड $2,600 बनाम खड़े ऊँचे पहाड़ में $650। नाला और वन संरक्षित हैं, कीमत बिना।

**100 % स्थानीय स्वायत्त:** मानचित्र, सिमुलेशन, जलवायु, नर्सरी, आयु, दूरी, अर्थव्यवस्था और सहेज उपकरण पर चलते हैं, कनेक्शन या बाहरी सर्वर बिना। बनाए रखने के लिए कोई अंतिम बिंदु, समक्रमण या तैनाती नहीं।

## यांत्रिकी (मासिक सिमुलेशन, 6 वर्ष कार्यकाल)

- **पूंजी और ऋण v0.4.1:** आरामदायक प्रारंभिक पूंजी **$50,000** और शुरुआत से 1.5 %/माह पर **$60,000** ऋण सीमा, पैनल/HUD में दृश्य उपलब्ध सहित, ताकि ~400 पेड़ों की प्रारंभिक भूमि के बावजूद घुटन बिना हेक्टेयर और बुनियादी ढाँचा खरीद सकें। ऋण बटन +$10,000, चुकौती $5,000।
- **निर्माण:** रास्ते (संपर्कता +15 % उपज), घर (श्रम), गोदाम (कम हानि), गीली प्रसंस्करण (कॉफ़ी +35 %), नर्सरी (सस्ती, स्वस्थ रोपण), छाया, सिंचाई।
- **भूखंड:** कॉफ़ी, प्लांटेन (मासिक आय) और कॉफ़ी+प्लांटेन मिश्रित खेती; कॉफ़ी पहली फसल 18 महीने और पूर्ण 36 पर; प्लांटेन 9–12 महीने से (पुस्तक डेटा)।
- **मिट्टी/उर्वरता:** केवल कॉफ़ी से क्षीण; प्लांटेन, मिश्रित खेती, छाया और ह्यूमिक अम्ल से ठीक होती है। उर्वरक अस्थायी बढ़ावा देता है।
- **स्वास्थ्य v0.3.3 (चरण 3):** जादुई समाधान बिना एकीकृत प्रबंधन। कॉफ़ी: **बोरर** क्रिया सीमा **5 %** बोर किए फल और **रतुआ** सीमा **10 %** घटना, जलवायु/नमी, छाया, छँटाई, पोषण, जाल और पुनः तोड़ अनुसार मासिक विकास। प्लांटेन/मिश्रित खेती: **सिगाटोका** चयनात्मक पत्ती हटाने सहित **फूल पर 8–9 पत्ते और फसल पर ≥5** छोड़कर (अधिक हटाना अस्वीकार), **घुन** स्वच्छता जाल और स्वस्थ सामग्री सहित, और **मोको** केवल उन्मूलन/स्वच्छता से। ह्यूमिक अम्ल मिट्टी/जड़ मामूली सुधारते हैं और सिगाटोका, घुन या मोको **ठीक नहीं करते**; रतुआ नियंत्रण सिगाटोका ठीक नहीं करता और पत्ती हटाना घुन/मोको ठीक नहीं करता। काम केवल जहाँ चाहिए: कॉफ़ी ठूँठ कटाई **60+ महीने** **18 महीने** वापसी सहित, छँटाई 6 महीने अस्थायी प्रभाव सहित, चूना pH को **5.5** की ओर लाता है और पहले से लक्ष्य पर हो तो अस्वीकार। 🩺 पैनल और निरीक्षण **प्रमुख समस्या**, सीमा के सामने उसका स्तर और **कारण पर आक्रमण करने वाला काम** कहते हैं; स्वास्थ्य परत फसल अनुसार असली दबाव रंगती है और लाल बिंदु चेतावनी चिह्नित करता है।
- **पैमाना और भूमि v0.4.0:** आप **सक्षम 0.08 ha ≈ 400 पेड़** (0.08 × 5,000 कॉफ़ी/ha) और 400 कॉफ़ी पौध नर्सरी से शुरू करते हैं। बाकी मानचित्र खरीदा जाता है: **भूमि खरीदें** उपकरण (उपयुक्तता और ढलान अनुसार 0.1 ha कोशिका), **हेक्टेयर खरीदें** बटन (छूट सहित 10 कोशिकाएँ) या अपनी न भूमि पर निर्माण करके, जो पहले उसे खरीदता है। नाला/संरक्षक वन निर्माण के लिए नहीं खरीदा जाता। HUD और पैनल हेक्टेयर और पेड़ क्षमता दिखाते हैं।
- **ENSO जलवायु v0.4.0:** तटस्थ / **एल नीनो** (वर्षा ×0.55, +1.5 °C, सिंचाई बिना प्लांटेन संवेदनशील) / **ला नीना** (वर्षा ×1.45, अधिक रतुआ और सिगाटोका, ढलानों पर कटाव) चरण, मानचित्र पर दृश्य धूप/बादल/वर्षा सहित।
- **ऊँचाई v0.4.0:** हर भूखंड की असली प्रभाव वाली ऊँचाई: कॉफ़ी इष्टतम **1200–1800** और प्लांटेन **0–1600**; सीमा बाहर विकास और उत्पादकता घटती है, ढलान उपयुक्तता के अतिरिक्त।
- **नर्सरी और आयु v0.4.0:** गुणवत्ता सहित कॉफ़ी/प्लांटेन पौध भंडार; नर्सरी इमारत हर महीने सामग्री बनाती है और रोपण अपना भंडार (बेहतर प्रारंभिक स्वास्थ्य) या बाहरी सामग्री खपत करता है। हर भूखंड अपना **युवा / वृद्धि / उत्पादन / वयस्क** चरण, पोषण, आयु, फसल और स्वास्थ्य रखता है।
- **3D दृश्य v0.4.0:** ऊँचाई अनुसार उभार, पार्श्व सतह, आयु और फसल अनुसार पौधा आयतन/ऊँचाई, आयतन सहित इमारतें, 🧭 सहित मंद बिक्री भूमि, एनिमेटेड वर्षा और जलवायु अनुसार धूप सहित सममितीय मानचित्र। शुद्ध तर्क अलग और Node में परीक्षण योग्य रहता है; canvas/नियंत्रक केवल दृश्य परत है।
- **आधार जलवायु:** कॉफ़ी क्षेत्र प्रकार मौसमी मासिक वर्षा; सूखे महीने सिंचाई बिना सज़ा देते हैं, वर्षा अधिकता रतुआ बढ़ाती है।
- **फसल:** कॉफ़ी अप्रैल–मई और अक्टूबर–नवंबर (सूखे पार्चमेंट के भार, खेल इकाई); कॉफ़ी कीमत यादृच्छिक चाल।
- **श्रम:** हर फसल/इमारत दिहाड़ी माँगती है; पर्याप्त घर बिना, सब कम देता है।
- **भूमि v0.3.0:** हर कोशिका में ऊँचाई, ढलान, pH, नमी और कॉफ़ी/प्लांटेन उपयुक्तता; नाला और संरक्षक वन निर्माण योग्य नहीं और पड़ोसी पानी/मिट्टी बचाते हैं।
- **काम v0.3.0:** वयस्क कॉफ़ी ठूँठ कटाई, छँटाई, चयनात्मक पत्ती हटाना, स्थायी बोरर जाल और pH अनुसार चूना।
- **परतें v0.3.0:** सामान्य, मिट्टी, स्वास्थ्य, नमी और उपयुक्तता, मिनीमानचित्र और ज़ूम सहित।
- **गति v0.4.1:** योजना के लिए विराम; **सामान्य** हर 1.6 s में 1 महीना, **तेज़** हर 0.8 s और **Turbo** हर ~0.27 s (महीने मिनटों जैसे), साथ ही यदि चरण-दर-चरण पसंद हो तो X/स्पेस से महीने-दर-महीने आगे।
- **निर्देशित मिशन v0.3.1 (पहले 10 मिनट):** प्लांटेन/मिश्रित खेती सहित 3 भूखंड (प्रारंभिक प्रवाह), कॉफ़ी/मिश्रित खेती सहित 3 (भविष्य) तक पहुँचना, सांस्कृतिक प्रबंधन काम 2 लागू करना (पत्ती हटाना 8–9 पत्ते, छँटाई, जाल या चूना) और नाला/वन पास या ढलान पर छाया लगाना; हर एक एकमुश्त $300 बोनस देता है और 72 महीने कार्यकाल सहित रहता है।
- **शैक्षिक संदेश v0.3.1:** कोशिका निरीक्षण और काम लागू या अस्वीकार करते समय, 1–2 पंक्तियाँ क्यों समझाती हैं (जैसे ह्यूमिक अम्ल सिगाटोका ठीक नहीं करते; ठूँठ कटाई वयस्क कॉफ़ी के लिए है)।
- **संतुलन v0.3.2 (चरण 2):** केवल कॉफ़ी = सबसे बड़ी मध्य/दीर्घकालिक क्षमता (18–36 महीने चढ़ाव, अप्रैल–मई और अक्टूबर–नवंबर फसलें, आयु/ठूँठ, बोरर/रतुआ और pH/मिट्टी संवेदनशील; गीली प्रसंस्करण कोड में असली **+35 %**, गोदाम 10 % फसल-पश्चात हानि टालता है और सटा रास्ता बढ़ाता है)। प्लांटेन = 9–12 महीने चढ़ाव सहित मासिक प्रवाह (एकल खेती 6.6 t/ha; मिश्रित खेती में 4.5–4.9 t/ha/चक्र), जलवायु/सिंचाई, पत्ती हटाना 8–9 पत्ते और सिगाटोका/घुन/मोको के अधीन (मोको उन्मूलित होता है, पत्ती नहीं हटाई जाती)। मिश्रित खेती = मासिक आय + छाया/जैविक पदार्थ कॉफ़ी **उर्वरित 0.75 / अनुर्वरित 0.72** सहित, पोषण (पोटेशियम) और प्रति भूखंड 2 दिहाड़ी माँगती है। स्क्रीन पैनल 3 विकल्पों की तुलना करता है।
- **नकदी प्रवाह v0.3.2:** हर महीना स्क्रीन और डायरी में विवरण: कॉफ़ी + प्लांटेन आय बनाम दिहाड़ी, तोड़ (ठेका), रखरखाव और ऋण ब्याज 1.5 %/माह, साथ ही महीनों बीच पहले दिया (काम, भुगतान, निर्माण, ऋण चुकौती) और संचित। नकदी घटे तो खेल सबसे बड़ी मद और कॉफ़ी फसल रहित महीना है या नहीं समझाता है।
- **रोपण दूरी v0.4.1:** कॉफ़ी, प्लांटेन या मिश्रित खेती चुनते समय **चौड़ी / मानक / घनी** चुनते हैं (बटन, F कुंजी या दायाँ स्टिक)। कॉफ़ी: 2×2=2500, 2×1=5000 और 1.5×1=6667 पौधे/ha। प्लांटेन: 3×3=1111, 3×2=1667 और 2×2=2500/ha। मिश्रित खेती: हर 14 m बाधाएँ (357 प्लांटेन/ha, कॉफ़ी 0.92/0.90), मानक गुच्छे 278/ha (कॉफ़ी 0.75/0.72 La Catalina) और अधिक प्रतिस्पर्धा सहित घनी (0.68/0.64)। दूरी पौधे/कोशिका, प्रारंभिक लागत, नर्सरी खपत, उपज, दिहाड़ी, मिट्टी/पोषक प्रतिस्पर्धा और बोरर/रतुआ/सिगाटोका/घुन दबाव बदलती है: घनी छत उठाती है पर निवेश, पानी, प्रबंधन और फसल माँगती है; चौड़ी सस्ती और प्रति कोशिका कम छत सहित स्वास्थ्य राहत देती है।
- **लक्ष्य:** 25 भार, नकदी ≥ $90,000 और औसत मिट्टी ≥ 55 → विजय। दिवालियापन या लक्ष्य बिना कार्यकाल अंत → हार। स्वचालित स्थानीय सहेज।

## आपकी पुस्तकों का डेटा (v0.5.1 में 64 पैरामीटर)

Lucas का आदेश (2026-12-13): खेल उनकी पुस्तकों का फसल डेटा उपयोग करता है। हर पैरामीटर `datos-libros.json` / `datos.js` में है, खेल में **«📚 Datos de tus libros»** बटन से दिखता है और प्रमाण लेबल रखता है: **मापा**, **साहित्य**, **बहिर्वेशित** या **खेल संतुलन**। गढ़ा हुआ असली डेटा के रूप में प्रस्तुत नहीं होता; जैसे ह्यूमिक अम्ल सिगाटोका नहीं घटाते क्योंकि लेखक की पुस्तकों में प्लांटेन में सिगाटोका/Foc के विरुद्ध ह्यूमेट परीक्षण शून्य हैं।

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

## Xbox पर आज़माएँ (कुछ प्रकाशित किए बिना)

सटीक मार्ग, क्रम में:

1. **Dev Mode (अपने कंसोल पर परीक्षण):** Xbox पर डेवलपर मोड सक्षम करें (*Xbox Dev Mode* ऐप, Lucas का डेवलपर खाता पहले से स्वीकृत), Dev Mode में पुनरारंभ करें और PC से दूरस्थ पोर्टल खोलें: `https://<IP-de-tu-Xbox>:11443`।
2. **PWA को MSIX पैकेज करें:** इस फ़ोल्डर को अपने HTTPS होस्टिंग (जैसे lucasmateo.cloud उपडोमेन) पर चढ़ाएँ और [PWABuilder](https://www.pwabuilder.com/) → *Package for Stores → Windows* से पैकेज बनाएँ, Partner Center के सटीक `Package/Identity/Name` और `Publisher` उपयोग करके। विकल्प: उसी manifest सहित स्थानीय HTML पैकेज करें।
3. **कंसोल पर स्थापित करें:** Dev Mode दूरस्थ पोर्टल में → *Add* → बना `.msix` (या `.appx`) चढ़ाएँ → *Launch*। खेल पूर्ण स्क्रीन खुलता है और नियंत्रक तुरंत चलता है (Gamepad API)।
4. **Partner Center (जब Lucas प्रकाशित करने का निर्णय लें):** *MSIX or PWA game* उत्पाद बनाएँ, नाम आरक्षित करें, खाता पहचान से हस्ताक्षरित पैकेज चढ़ाएँ, सूची पूर्ण करें (`icons/` में पहले से शामिल 512×512 आइकन, स्क्रीनशॉट, विवरण, आयु वर्गीकरण) और प्रमाणन भेजें। **इनमें से कुछ प्रकाशित नहीं हुआ है।**

ईमानदार नोट: प्रोटोटाइप अभी कंसोल के अंदर नहीं चला है; यह इस VM पर स्वचालित तर्क और रेंडर परीक्षणों से सत्यापित हुआ (नीचे देखें)। Dev Mode में पहला असली परीक्षण ऊपर चरण 1–3 है।

## सत्यापन

```bash
node --check game.js && node --check props-text3d.js   # sintaxis
node test_juego.js     # flujo construir → 24 meses → cosechar → crédito → fin de partida
```

v0.4.1 परिणाम: `node test_juego.js` चरण 5 जोड़ता है — प्रारंभिक पूंजी $50,000, ऋण सीमा $60,000 दृश्य और सीमा ऊपर अस्वीकार; कॉफ़ी दूरी प्रति कोशिका 250/500/667 पौधे बढ़ती लागत/नर्सरी/दिहाड़ी सहित, उपज चौड़ी < मानक < घनी, बाधाएँ गुच्छों से कम दंड देती हैं, घनी रतुआ/सिगाटोका दबाती है; गति विराम/सामान्य/तेज़/turbo (turbo प्रति सामान्य अंतराल 6 महीने) 1x/2x उपनाम और चरण-दर-चरण सहित; लेबल सहित 64 पैरामीटर। चरण 5 स्क्रीनशॉट: `captura-paso5.png`।
v0.4.0 परिणाम: `node test_juego.js` पैमाना छलांग जोड़ता है — शुरुआत 0.08 ha/400 पेड़, 0.1 ha कोशिका खरीद, छूट सहित हेक्टेयर और निर्माण पर स्व-खरीद; नीनो/तटस्थ/नीना जलवायु भिन्न वर्षा, रतुआ/सिगाटोका दबाव और ढलान कटाव सहित; कॉफ़ी और प्लांटेन में इष्टतम बनाम बुरी ऊँचाई; उत्पादन करने वाली नर्सरी और 400 पौध खपत करने वाला रोपण; युवा/वृद्धि/उत्पादन/वयस्क चरण; लेबल सहित 54 पैरामीटर। चरण 4 स्क्रीनशॉट: `captura-paso4.png` (असली स्थिति PIL रेंडर; इस VM में ग्राफ़िकल ब्राउज़र नहीं, stub सहित DOM/canvas smoke हरा)।
v0.3.3 परिणाम: `node test_juego.js` चरण 3 जोड़ता है — सीमा बोरर 5 % / रतुआ 10 % / सिगाटोका-पत्ते / घुन-जाल / मोको-उन्मूलन सहित प्रमुख निदान, फसल बाहर काम शुल्क बिना अस्वीकार, पार-उपचार बिना (ह्यूमिक/रतुआ/पत्ती हटाना अपना न ठीक नहीं करते), कॉफ़ी में बोरर और प्लांटेन में घुन स्वच्छता जाल मासिक प्रभाव सहित, ठूँठ 60+ महीने 18 वापसी सहित, अस्थायी छँटाई, चूना pH→5.5, नमी/छाया/प्रबंधन अनुसार भिन्न विकास और असली दबाव अनुसार स्वास्थ्य परत; 46 पैरामीटर अक्षुण्ण। चरण 3 स्क्रीनशॉट: `captura-paso3.png`।
v0.3.2 परिणाम: `node test_juego.js` चरण 2 जोड़ता है — स्वचालित रणनीतियाँ (6 भूखंड, 72 महीने: प्लांटेन पहली आय महीना 9 बनाम कॉफ़ी महीना 22; कुल आय केवल कॉफ़ी > केवल प्लांटेन; मासिक आय + कॉफ़ी सहित मिश्रित खेती), मिश्रित खेती दंड 0.75/0.72 और नियंत्रित फसल में गीली प्रसंस्करण ×1.35, गोदाम/रास्ता बढ़ाते हैं, पारदर्शी प्रवाह मद अनुसार 1.5 %/माह ब्याज सहित जोड़ता है, काम/भुगतान/निर्माण/ऋण चुकौती दर्ज और नकदी घटने पर व्याख्या; पत्ती हटाना सिगाटोका घटाता है (घुन/मोको नहीं, v0.3.3 से) और मोको उन्मूलन के रूप में समझाया जाता है; 46 पैरामीटर अक्षुण्ण। चरण 2 स्क्रीनशॉट: `captura-paso2.png`।
v0.3.1 परिणाम: `node test_juego.js` पूर्ण प्रवाह, स्रोत/लेबल सहित 46 पैरामीटर, संरक्षित भूमि, काम प्रभाव/लागत, परतें, पुराना सहेज स्थानांतरण और चरण 1 सत्यापित करता है: विराम 0 महीने आगे, 1x 1 और 2x प्रति अंतराल 2 आगे; प्रारंभिक प्लांटेन, सांस्कृतिक प्रबंधन और पानी बचाओ मिशन एकमुश्त बोनस सहित पूर्ण; ह्यूमिक/सिगाटोका संदेश, पत्ती हटाना 8–9 पत्ते, ठूँठ और नाला उपस्थित और संक्षिप्त। परत अनुसार स्क्रीनशॉट: `captura-mapa.png`, `captura-capa-suelo.png`, `captura-capa-sanidad.png`, `captura-capa-humedad.png`, `captura-capa-aptitud.png`; चरण 1 स्क्रीनशॉट: `captura-paso1.png`। इस VM में ग्राफ़िकल ब्राउज़र नहीं है; स्क्रीनशॉट खेल की असली स्थिति का PIL रेंडर है।

## संरचना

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

निजी डेटा बिना, कुंजियाँ बिना, नेटवर्क बिना: सब खिलाड़ी के उपकरण पर स्थानीय चलता है।

## 🎓 खेल में कंप्यूटर अवधारणाएँ (v0.7.0)

पॉडकास्ट **Conceptos Informáticos con Ejemplos de Finca** की अवधारणाएँ निष्क्रिय प्रश्नोत्तरी नहीं, निर्णय चुनौतियों के रूप में खेल में हैं: हर चुनौती खेत में असली कुछ करने से खुलती है (लगाना, महीने आगे बढ़ाना, काम लागू करना, टंकी बनाना, भूमि खरीदना…) और सही प्रबंधन निर्णय चुनकर हल होती है, खेत उपमा से अवधारणा समझाने वाली तत्काल प्रतिक्रिया सहित। पहली बार सही 100 XP देता है (विफलता बाद 50, श्रृंखला बोनस सहित); 5 स्तर हैं (🌱 बस्ती प्रशिक्षु से 🎓 प्रोग्रामर कृषि-वैज्ञानिक तक) और 3/6/9/13 अवधारणाओं पर बैज। 13 चुनौतियाँ हैं: लेबल सहित डेटा और तिथि व समय क्षेत्र अनुसार संरेखण (एपिसोड 001 xarray), चर, शर्त, अनुपस्थित डेटा (NaN), लूप, सूची, शब्दकोश, कैश, फ़ंक्शन, बैकअप और डीबग। **7/8/9** कुंजियों या विकल्प छूकर उत्तर देते हैं; प्रगति स्थानीय खेल में सहेजती है और पुराने खेल बिना खोए स्थानांतरित होते हैं। इनाम XP है: यह सिमुलेशन अर्थव्यवस्था नहीं छूता।

[HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) (MIT लाइसेंस; fork `iglm/Game-Anything` अवलोकन में) से इकट्ठे गेमीफिकेशन विचार: निर्णय करके सीखना, तत्काल प्रतिक्रिया, फिर खेलकर सुधार और नियमों में अंतर्निहित ज्ञान। चुनौती कोड अपना है, निर्भरता या नेटवर्क बिना: खेल 100 % ऑफ़लाइन स्वायत्त रहता है।

## स्थिति और गोपनीयता

- **स्थिति:** v0.7.1 ब्राउज़र/PWA में खेलने योग्य; अगला चरण [`ROADMAP.md`](ROADMAP.md) अनुसार। अभी Xbox के अंदर नहीं चला या Partner Center में प्रकाशित नहीं हुआ।
- **गोपनीयता:** खाते बिना, कुंजियाँ बिना, निजी डेटा बिना और अनिवार्य नेटवर्क बिना; सहेज केवल खिलाड़ी के उपकरण पर है।
- **लाइसेंस:** MIT, लेखक Lucas Mateo Tabares Franco।

> इतिहास: पुराना आंतरिक नाम «Vereda Viva» (प्रारंभिक प्रोटोटाइप v0.1.0–v0.2.0); 2026-12-13 से दृश्य आधिकारिक नाम **Simulación de Cultivos** है।


---

<!-- m374-mapa-visual -->
## 🗺️ रिपॉज़िटरी का दृश्य मानचित्र

[![Last commit](https://img.shields.io/github/last-commit/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos/commits) [![Repo size](https://img.shields.io/github/repo-size/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![Top language](https://img.shields.io/github/languages/top/iglm/simulacion-de-cultivos?style=flat-square)](https://github.com/iglm/simulacion-de-cultivos) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE) [![CI](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml/badge.svg)](https://github.com/iglm/simulacion-de-cultivos/actions/workflows/ci.yml)

यह मानचित्र केवल वही सारांशित करता है जो रिपॉज़िटरी में आज सचमुच है: ट्री में 59 फ़ाइलें, मुख्य भाषा JavaScript और लाइसेंस MIT। ऊपर के बैज GitHub के गतिशील बैज हैं (अंतिम कमिट, आकार और भाषा), हाथ से लिखे आंकड़े नहीं; रिपॉज़िटरी बदले तो बैज अपने आप बदलता है।

### एक नज़र में आर्किटेक्चर और प्रवाह

```mermaid
flowchart LR
  U["उपयोगकर्ता"]
  G["ब्राउज़र में खेल (PWA)"]
  MA["मानचित्र और फ़सल परतें"]
  SI["पुस्तकों के डेटा से सिमुलेशन"]
  B["DOI वाली पुस्तकें"]
  U --> G
  G --> MA
  MA --> SI
  B --> SI
```

| आप क्या चाहते हैं | कहाँ है | कैसे उपयोग करें / प्रवेश करें |
|---|---|---|
| `ROADMAP.md` | [`ROADMAP.md`](ROADMAP.md) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf` | [`Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf`](Simulacion-de-Cultivos-descripcion-completa-v0.3.0.pdf) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-capa-aptitud.png` | [`captura-capa-aptitud.png`](captura-capa-aptitud.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-capa-humedad.png` | [`captura-capa-humedad.png`](captura-capa-humedad.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-capa-sanidad.png` | [`captura-capa-sanidad.png`](captura-capa-sanidad.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-capa-suelo.png` | [`captura-capa-suelo.png`](captura-capa-suelo.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-mapa.png` | [`captura-mapa.png`](captura-mapa.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso1.png` | [`captura-paso1.png`](captura-paso1.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso10.png` | [`captura-paso10.png`](captura-paso10.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso2.png` | [`captura-paso2.png`](captura-paso2.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso3.png` | [`captura-paso3.png`](captura-paso3.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso4.png` | [`captura-paso4.png`](captura-paso4.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso5.png` | [`captura-paso5.png`](captura-paso5.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso6.png` | [`captura-paso6.png`](captura-paso6.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso7.png` | [`captura-paso7.png`](captura-paso7.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso8.png` | [`captura-paso8.png`](captura-paso8.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `captura-paso9.png` | [`captura-paso9.png`](captura-paso9.png) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `datos-libros.json` | [`datos-libros.json`](datos-libros.json) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| `datos.js` | [`datos.js`](datos.js) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |
| दस्तावेज़ (docs/) | [`docs/`](docs/) | लिंक किया फ़ोल्डर या फ़ाइल खोलें और उसके README या गाइड का पालन करें। |

### वास्तविक रूप, प्लेटफ़ॉर्म और संस्करण

| रूप / प्लेटफ़ॉर्म | कहाँ है | ईमानदार टिप्पणी |
|---|---|---|
| PWA / navegador | [index.html](index.html) | इस README के ऊपर के खंडों में चरण-दर-चरण विवरण है। |
| MSIX / Xbox | [msix/](msix/) | इस README के ऊपर के खंडों में चरण-दर-चरण विवरण है। |
| Capturas reales | [captura-mapa.png](captura-mapa.png) | इस README के ऊपर के खंडों में चरण-दर-चरण विवरण है। |

लेखक: **Lucas Mateo Tabares Franco** · लाइसेंस MIT · रिपॉज़िटरी: [`iglm/simulacion-de-cultivos`](https://github.com/iglm/simulacion-de-cultivos)

<!-- donaciones-lucas-mateo -->
## इस परियोजना का समर्थन करें

यह परियोजना अपने लाइसेंस के तहत मुफ़्त और खुला स्रोत है, और ऐसी रहेगी। यदि यह उपयोगी है और आप Lucas Mateo Tabares Franco के कार्य का समर्थन करना चाहते हैं, तो स्वैच्छिक दान कर सकते हैं। दान उपयोग की शर्त नहीं है, सुविधाएँ या समर्थन नहीं खरीदता, और लाइसेंस नहीं बदलता।

- **Binance Pay ID (Binance UID):** `73300140`

<details>
<summary>क्रिप्टोकरेंसी दान</summary>

- **USDT (BEP20 / BNB Smart Chain नेटवर्क):** `0x21a82b85832c9bd69f09481ade36322aff25d125`
- **BTC (Bitcoin नेटवर्क):** `16QGQmpUQBnkSLtwcQQk8oYvLP9Er6EJQT`
- **TRX (Tron / TRC20 नेटवर्क; न्यूनतम जमा >0.99 TRX):** `TT3zts896npdPcZgv8wTtJRQV7TJzSxaxv`

केवल प्रत्येक संपत्ति के लिए दिखाया नेटवर्क उपयोग करें; दूसरे नेटवर्क से भेजने से धन हानि हो सकती है।
</details>
