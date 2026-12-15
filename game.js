"use strict";
/* Simulación de Cultivos — simulador agronómico cafetero. Autor: Lucas Mateo Tabares Franco.
   Lógica pura testeable en Node + capa DOM/canvas/mando para Xbox PWA. */
const W = 14, H = 10;
const DATOS = (typeof DATOS_LIBROS!=="undefined")?DATOS_LIBROS:require("./datos.js");
const PROPS = (typeof PROPS_TEXT3D!=="undefined")?PROPS_TEXT3D:require("./props-text3d.js");
const P = {}; DATOS.parametros.forEach(p=>P[p.id]=p.valor);
/* v0.7.1 móvil: mapa sin paneles encima en pantalla pequeña, mapa fijo al bajar a herramientas, toque sin mover la página; TV/mando intactos. v0.7.0 Conceptos Informáticos gamificados: 13 retos del podcast desbloqueados por acciones reales en la finca, XP/niveles/insignias, ideas de Game-Anything (MIT) con código propio. v0.6.1 menú por categorías. v0.6.0 props Text3D: casa/bodega/beneficiadero/vivero/tanque/cerca son geometría paramétrica real de Text3D Engine (motor propio MIT), horneada en props-text3d.js, proyectada isométrico en canvas; tanque y cerca construibles con efecto de balance. v0.5.1 render cartográfico continuo: superficie interpolada hillshade/curvas/capas con leyenda/HUD flotante. v0.5.0 mapa continuo finca real: relieve/cámara suave/valor tierra/100 % autónomo local. v0.4.3 Paso 7 calidad/Xbox: HUD coherente (fuente única hudSummary), sin presiones en casillas sin lote, layout TV compacto. v0.4.2 Xbox/TV mando completo, guardado v2/migración y MSIX Dev Mode. v0.4.1 Paso 5: distancia de siembra, capital/crédito inicial y ritmo turbo. v0.4.0 salto escala: tierra/clima ENSO/altitud/vivero/3D. v0.3.3 Paso 3: manejo integrado sanitario sin soluciones mágicas. v0.3.2 Paso 2: balance café/plátano/asocio y flujo de caja transparente. v0.3.1 ritmo/misiones/mensajes; v0.3.0 terreno; v0.2.0 data-driven desde datos-libros.json (libros de Lucas). */
const TOOLS = {
  camino:{name:"Camino",cost:240,icon:"🛣️",color:"#b8a888",desc:"Conecta parcelas: +rendimiento y cosecha más barata."},
  casa:{name:"Casa",cost:2700,icon:"🏠",color:"#e8b04b",desc:"Vivienda: +4 trabajadores disponibles."},
  bodega:{name:"Bodega",cost:3600,icon:"🏚️",color:"#9c6b4f",desc:"Guarda cosecha: menos pérdidas poscosecha."},
  beneficio:{name:"Beneficio",cost:7500,icon:"🏭",color:"#7d8ca3",desc:"Despulpado/secado: café vale +35%."},
  vivero:{name:"Vivero",cost:2100,icon:"🌱",color:"#57a773",desc:"Colinos sanos: siembras nuevas +calidad."},
  tanque:{name:"Tanque de agua",cost:1600,icon:"🛢️",color:"#2e6da4",desc:"Reserva de agua: parcelas vecinas +humedad y menos castigo en mes seco (balance de juego)."},
  cerca:{name:"Cerca",cost:500,icon:"🚧",color:"#9a6b43",desc:"Delimita el lote: parcelas vecinas con menos presión de broca/picudo (balance de juego)."},
  cafe:{name:"Café",cost:1800,icon:"☕",color:"#2e6b34",desc:"Parcela de café. Cosecha abr–may y oct–nov."},
  platano:{name:"Plátano",cost:1200,icon:"🍌",color:"#8fbf3f",desc:"Ingreso mensual, sombra y materia orgánica."},
  cafeplatano:{name:"Café+Plátano",cost:2550,icon:"🌿",color:"#3f8f4f",desc:"Asocio: café con sombra productiva."},
  sombra:{name:"Sombra",cost:750,icon:"🌳",color:"#1f5c2e",desc:"Árboles de sombra: suelo y roya bajo control."},
  riego:{name:"Riego",cost:2400,icon:"💧",color:"#3f8fbf",desc:"Protege en meses secos."},
  humicos:{name:"Ácidos húmicos",cost:200,icon:"🧪",color:"#6b4f9c",desc:"Aplicar a parcela: +fertilidad y raíz."},
  fertilizar:{name:"Fertilizar",cost:300,icon:"🧂",color:"#c9a227",desc:"Aplicar a parcela: +nutrición este ciclo."},
  broca:{name:"Control broca",cost:180,icon:"🪲",color:"#a33",desc:"Re-recolección/repase en café: baja broca sin eliminarla."},
  roya:{name:"Control roya",cost:180,icon:"🍂",color:"#c96a27",desc:"Manejo de roya en café: baja presión, no cura sigatoka."},
  zoqueo:{name:"Zoqueo",cost:900,icon:"🪓",color:"#7a4a21",desc:"Renueva cafetal adulto: reinicia edad y sanidad."},
  poda:{name:"Poda café",cost:160,icon:"✂️",color:"#4f7d3a",desc:"Poda de estructura: +salud, -roya temporal."},
  deshoje:{name:"Deshoje",cost:140,icon:"🍃",color:"#69a84f",desc:"Deshoje selectivo plátano: baja sigatoka, deja 8-9 hojas."},
  trampa:{name:"Trampa sanitaria",cost:220,icon:"🪤",color:"#8a3324",desc:"Café: trampa broca + repase. Plátano: trampa de picudo."},
  encalado:{name:"Encalado",cost:260,icon:"⚪",color:"#d8d3c3",desc:"Corrige pH ácido hacia el objetivo según análisis."},
  comprar:{name:"Comprar tierra",cost:1200,icon:"🧭",color:"#c2a15c",desc:"Compra casilla de 0,1 ha para expandir la finca."},
  demoler:{name:"Demoler",cost:0,icon:"🧹",color:"#888",desc:"Quita lo construido (sin reembolso)."}
};
const PARCEL = ["cafe","platano","cafeplatano"];
/* v0.6.1 menú por categorías: 23 herramientas agrupadas para no desparramarlas.
   Orden pensado para un jugador nuevo: primero sembrar, luego construir. */
const TOOL_CATEGORIES=[
  {id:"sembrar",icon:"🌱",name:"Sembrar",hint:"Cultivos y sombra para parcelas vacías.",tools:["cafe","platano","cafeplatano","sombra","riego"]},
  {id:"construir",icon:"🏠",name:"Construir",hint:"Edificios e infraestructura de la finca.",tools:["camino","casa","bodega","beneficio","vivero","tanque","cerca"]},
  {id:"manejo",icon:"🧪",name:"Manejo de parcela",hint:"Labores que se aplican sobre un lote ya sembrado.",tools:["humicos","fertilizar","encalado","zoqueo","poda","deshoje"]},
  {id:"sanidad",icon:"🪲",name:"Sanidad",hint:"Control de broca, roya y trampas, sin soluciones mágicas.",tools:["broca","roya","trampa"]},
  {id:"tierra",icon:"🧭",name:"Tierra",hint:"Comprar casillas nuevas o demoler lo construido.",tools:["comprar","demoler"]}
];
function categoryOfTool(tool){const c=TOOL_CATEGORIES.find(c=>c.tools.includes(tool));return c?c.id:null;}

const ACTIONS = ["humicos","fertilizar","broca","roya","zoqueo","poda","deshoje","trampa","encalado"];
const LAYERS = ["normal","suelo","sanidad","humedad","aptitud","tierra"];
/* Distancias de siembra (Paso 5): esquemas coherentes con densidades de los libros.
   Café estándar 2x1=5000/ha (La Catalina); amplia 2x2=2500; densa 1,5x1=6667.
   Plátano mono 3x3=1111, 3x2=1667, 2x2=2500. Asocio estándar = mateado 278 plátano/ha
   con café 5000 (penalización 0,75/0,72 La Catalina); barreras 14 m = 357 plátano/ha
   con menor competencia; denso sube café y competencia. Factores = balance de juego. */
const SPACING = {
  cafe:{
    amplia:{id:"amplia",label:"Amplia 2×2 m",distancia:"2×2 m",cafeHa:2500,platanoHa:0,yieldCafe:0.78,yieldPlatano:0,labor:0.75,costFactor:0.72,competencia:0.6,sanidad:0.8,desc:"Menos plantas: menor costo/jornales y presión sanitaria, menor techo por casilla."},
    estandar:{id:"estandar",label:"Estándar 2×1 m",distancia:"2×1 m",cafeHa:5000,platanoHa:0,yieldCafe:1,yieldPlatano:0,labor:1,costFactor:1,competencia:1,sanidad:1,desc:"Densidad de La Catalina: equilibrio rendimiento, manejo y cosecha."},
    densa:{id:"densa",label:"Densa 1,5×1 m",distancia:"1,5×1 m",cafeHa:6667,platanoHa:0,yieldCafe:1.16,yieldPlatano:0,labor:1.28,costFactor:1.24,competencia:1.35,sanidad:1.25,desc:"Más techo por casilla, pero más costo, jornales, competencia y presión broca/roya."}
  },
  platano:{
    amplia:{id:"amplia",label:"Amplia 3×3 m",distancia:"3×3 m",cafeHa:0,platanoHa:1111,yieldCafe:0,yieldPlatano:0.8,labor:0.78,costFactor:0.74,competencia:0.65,sanidad:0.82,desc:"Aire y luz: menos sigatoka/picudo y jornales, menor ingreso por casilla."},
    estandar:{id:"estandar",label:"Estándar 3×2 m",distancia:"3×2 m",cafeHa:0,platanoHa:1667,yieldCafe:0,yieldPlatano:1,labor:1,costFactor:1,competencia:1,sanidad:1,desc:"Equilibrio flujo mensual, deshoje y manejo sanitario."},
    densa:{id:"densa",label:"Densa 2×2 m",distancia:"2×2 m",cafeHa:0,platanoHa:2500,yieldCafe:0,yieldPlatano:1.14,labor:1.3,costFactor:1.26,competencia:1.4,sanidad:1.3,desc:"Más racimos potenciales, pero competencia por agua/nutrientes y más sigatoka."}
  },
  cafeplatano:{
    amplia:{id:"amplia",label:"Barreras 14 m",distancia:"café 2×1 m + plátano en barreras cada 14 m (matas cada 2 m)",cafeHa:5000,platanoHa:357,yieldCafe:1,yieldPlatano:0.82,labor:1.55,costFactor:0.94,competencia:0.55,sanidad:0.9,penalCafeFert:0.92,penalCafeSin:0.9,desc:"Barreras Cenicafé: plátano puente con poca competencia al café; menos plátano por casilla."},
    estandar:{id:"estandar",label:"Mateado estándar",distancia:"café 2×1 m + plátano 278/ha",cafeHa:5000,platanoHa:278,yieldCafe:1,yieldPlatano:1,labor:2,costFactor:1,competencia:1,sanidad:1,penalCafeFert:0.75,penalCafeSin:0.72,desc:"Asocio La Catalina: café 0,75 fertilizado / 0,72 sin fertilizar; exige potasio y mano de obra."},
    densa:{id:"densa",label:"Denso 1,5×1 m + plátano",distancia:"café 1,5×1 m + plátano 357/ha",cafeHa:6667,platanoHa:357,yieldCafe:1.12,yieldPlatano:1.05,labor:2.45,costFactor:1.22,competencia:1.45,sanidad:1.28,penalCafeFert:0.68,penalCafeSin:0.64,desc:"Techo alto y competencia fuerte: solo con nutrición, agua y jornales de sobra."}
  }
};
const SPACING_IDS=["amplia","estandar","densa"];
function spacingFor(crop,id){return (SPACING[crop]&&SPACING[crop][id])||null;}
function defaultSpacing(){return {cafe:"estandar",platano:"estandar",cafeplatano:"estandar"};}
function setSpacing(g,crop,id){
  ensureProgress(g);
  if(!SPACING[crop])return{ok:false,msg:"Distancia solo para café, plátano o asocio."};
  const sp=spacingFor(crop,id);
  if(!sp)return{ok:false,msg:"Distancia inválida: usa amplia, estandar o densa.",spacing:g.spacing};
  g.spacing[crop]=id;
  return{ok:true,msg:"📐 Distancia "+TOOLS[crop].name+": "+sp.label+" ("+sp.distancia+") · "+Math.round((sp.cafeHa+sp.platanoHa)*P.parcela_ha)+" plantas/casilla. "+sp.desc,spacing:g.spacing,esquema:sp};
}
function cycleSpacing(g,crop){
  ensureProgress(g);
  if(!SPACING[crop])return{ok:false,msg:"Distancia solo para café, plátano o asocio."};
  const next=SPACING_IDS[(SPACING_IDS.indexOf(g.spacing[crop])+1)%SPACING_IDS.length];
  return setSpacing(g,crop,next);
}
function tileSpacing(c){
  if(!PARCEL.includes(c.type))return null;
  return spacingFor(c.type,c.spacing||"estandar")||spacingFor(c.type,"estandar");
}
function plantsOnTile(c){const sp=tileSpacing(c);return sp?Math.round((sp.cafeHa+sp.platanoHa)*P.parcela_ha):0;}
const CAPITAL_INICIAL=50000, CUPO_CREDITO=60000, META_CAJA=90000;

const SPEED_MODES=["pausa","normal","rapido","turbo"];
const SPEED_ALIASES={"1x":"normal","2x":"rapido","normal":"normal","rapido":"rapido","turbo":"turbo","pausa":"pausa"};
const SPEED_FACTOR={pausa:0,normal:1,rapido:2,turbo:6};
const SPEED_LABEL={pausa:"⏸ Pausa",normal:"▶ Normal",rapido:"⏩ Rápido",turbo:"🚀 Turbo"};
const MONTH_MS=1600; // normal: 1 mes/1,6 s · rápido 0,8 s · turbo ~0,27 s (meses como minutos)
const CULTURAL_ACTIONS=["deshoje","poda","trampa","encalado"];
function ensureProgress(g){
  g.speed=SPEED_ALIASES[g.speed]||"pausa";
  g.spacing=Object.assign(defaultSpacing(),g.spacing||{});
  for(const crop of PARCEL)if(!spacingFor(crop,g.spacing[crop]))g.spacing[crop]="estandar";
  g.speedAccum=Number.isFinite(g.speedAccum)?g.speedAccum:0;
  g.stats=g.stats||{};
  for(const k of ["platanoBuilt","cafeBuilt","culturalActions","sombraProteccion"])g.stats[k]=g.stats[k]||0;
  g.missionsClaimed=Array.isArray(g.missionsClaimed)?g.missionsClaimed:[];
  ensureConceptos(g); // v0.7.0 retos de conceptos (partidas viejas migran sin perder nada)
  // Paso 2: flujo de caja transparente (desglose mensual + acumulados)
  g.flujo=g.flujo||null;
  g.flujoAcum=g.flujoAcum||{ingresoCafe:0,ingresoPlatano:0,jornales:0,recoleccion:0,mantenimiento:0,labores:0,abonos:0,interes:0,abonoDeuda:0,construccion:0};
  g.pendientes=g.pendientes||{labores:0,abonos:0,construccion:0,abonoDeuda:0,creditoRecibido:0};
  g.clima=g.clima||{fase:"neutro",meses:12,ciclo:0};
  g.climaActual=g.climaActual||{fase:g.clima.fase,lluvia:g.rain||120,sol:"nublado",tempDelta:0};
  g.vivero=g.vivero||{cafe:400,platano:120,calidad:72};
  g.areaInicialHa=g.areaInicialHa??(P.area_inicial_ha||0.08);
  g.tierraCompradaHa=g.tierraCompradaHa||0;
  if(Array.isArray(g.tiles))for(const c of g.tiles){c.picudo=c.picudo??2;c.moko=!!c.moko;c.mokoRiesgo=c.mokoRiesgo||0;c.deshojado=c.deshojado||0;c.hojas=c.hojas??9;c.repase=c.repase||0;c.podaEfecto=c.podaEfecto||c.pruned||0;
    c.owned=c.owned??(c.type!=="vacio"); c.etapa=c.etapa||stageForAge(c); c.nutricion=c.nutricion??Math.round(c.soil||50); if(PARCEL.includes(c.type)&&!spacingFor(c.type,c.spacing))c.spacing="estandar";}
  return g;
}
function stageForAge(c){
  if(!PARCEL.includes(c.type))return "sin lote";
  if(c.type==="platano")return c.age<9?"joven":c.age<12?"levante":c.age<36?"producción":"adulto";
  return c.age<12?"joven":c.age<36?"levante":c.age<60?"producción":"adulto";
}
function altitudeFactor(altitude,crop){
  const range=crop==="platano"?[0,1600]:[1200,1800];
  if(altitude>=range[0]&&altitude<=range[1])return 1;
  const fuera=altitude<range[0]?range[0]-altitude:altitude-range[1];
  return Math.max(crop==="platano"?0.55:0.5,1-fuera/900);
}

/* ---------- v0.5.0 geografía, valor de tierra, cámara y autonomía local (lógica pura) ---------- */
function distTo(g,c,pred){let best=99;for(const o of g.tiles)if(pred(o))best=Math.min(best,Math.abs(o.x-c.x)+Math.abs(o.y-c.y));return best;}
function terrainZone(c){
  if(c.terrain==="quebrada")return{id:"ribera",label:"Ribera / quebrada",icon:"💧"};
  if(c.terrain==="bosque")return{id:"bosque",label:"Bosque protector",icon:"🌳"};
  if(c.altitude>=1900||c.slope>=48)return{id:"alta-montana",label:"Alta montaña",icon:"⛰️"};
  if(c.slope>=32)return{id:"ladera-montanosa",label:"Ladera montañosa",icon:"🏔️"};
  if(c.slope>=18)return{id:"ladera-suave",label:"Ladera suave",icon:"🌄"};
  return{id:"valle-plano",label:"Valle / plano",icon:"🌾"};
}
function landValue(g,c){
  ensureProgress(g);
  const zona=terrainZone(c), dAgua=distTo(g,c,o=>o.terrain==="quebrada"), dCamino=distTo(g,c,o=>o.type==="camino");
  const altCafe=altitudeFactor(c.altitude,"cafe"), altPlatano=altitudeFactor(c.altitude,"platano");
  const pendienteFactor=Math.max(0.45,1-Math.max(0,c.slope-12)/90);
  const potencialCafe=Math.round(Math.max(0,Math.min(100,(c.aptCafe||50)*altCafe*pendienteFactor+(dAgua<=2?6:0)+(dCamino<=1?5:0))));
  const potencialPlatano=Math.round(Math.max(0,Math.min(100,(c.aptPlatano||50)*altPlatano*Math.max(0.55,1-Math.max(0,c.slope-15)/110)+(dAgua<=2?9:0)+(dCamino<=1?5:0))));
  const potencial=Math.max(potencialCafe,potencialPlatano);
  const factores={aptitud:+(0.65+potencial/130).toFixed(3),
    pendiente:+(c.slope<=15?1.18:c.slope<=30?1:c.slope<=45?0.82:0.62),
    agua:+(dAgua<=1?1.16:dAgua<=3?1.07:0.94),
    camino:+(dCamino<=1?1.14:dCamino<=3?1.05:0.92),
    altitud:+(((altCafe+altPlatano)/2)*0.35+0.72).toFixed(3)};
  const mult=Object.values(factores).reduce((s,v)=>s*v,1);
  const precio=c.terrain!=="normal"?0:Math.max(450,Math.round(P.precio_tierra_ha*P.parcela_ha*mult/50)*50);
  const clase=potencial>=80?"premium":potencial>=62?"buena":potencial>=45?"regular":"difícil";
  return{zona,distAgua:dAgua,distCamino:dCamino,potencialCafe,potencialPlatano,potencial,clase,factores,precio,
    texto:zona.icon+" "+zona.label+" · potencial café "+potencialCafe+"/100 · plátano "+potencialPlatano+"/100 · tierra "+clase+
      " · agua a "+dAgua+" · camino a "+dCamino+(precio?" · valor $"+precio+" / 0,1 ha":" · protegida, sin precio")};
}
function mapFeatures(g){
  ensureProgress(g);const zonas={};let agua=0,bosque=0,caminos=0,cafe=0,platano=0,asocio=0,propias=0;
  for(const c of g.tiles){const z=terrainZone(c).id;zonas[z]=(zonas[z]||0)+1;
    if(c.terrain==="quebrada")agua++; if(c.terrain==="bosque")bosque++; if(c.type==="camino")caminos++;
    if(c.type==="cafe")cafe++; if(c.type==="platano")platano++; if(c.type==="cafeplatano")asocio++; if(c.owned)propias++;}
  const valores=g.tiles.filter(c=>c.terrain==="normal").map(c=>landValue(g,c).precio);
  return{zonas,agua,bosque,caminos,coberturas:{cafe,platano,asocio,bosque,agua,caminos},propias,
    precioMin:Math.min(...valores),precioMax:Math.max(...valores),
    altitudMin:Math.min(...g.tiles.map(c=>c.altitude)),altitudMax:Math.max(...g.tiles.map(c=>c.altitude))};
}
function defaultCamera(){return{x:0,y:0,zoom:1,tilt:0.52,targetX:0,targetY:0,targetZoom:1,targetTilt:0.52};}
function normalizeCamera(cam){
  const d=defaultCamera(),u=(cam&&typeof cam==="object")?cam:{};
  const num=(v,f)=>Number.isFinite(v)?v:f, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  return{x:clamp(num(u.x,0),-520,520),y:clamp(num(u.y,0),-360,360),zoom:clamp(num(u.zoom,1),0.65,2.6),tilt:clamp(num(u.tilt,0.52),0.28,0.78),
    targetX:clamp(num(u.targetX,num(u.x,0)),-520,520),targetY:clamp(num(u.targetY,num(u.y,0)),-360,360),
    targetZoom:clamp(num(u.targetZoom,num(u.zoom,1)),0.65,2.6),targetTilt:clamp(num(u.targetTilt,num(u.tilt,0.52)),0.28,0.78)};
}
function panCamera(cam,dx,dy){const c=normalizeCamera(cam);c.targetX+=dx;c.targetY+=dy;return normalizeCamera(c);}
function zoomCamera(cam,factor){const c=normalizeCamera(cam);c.targetZoom*=factor;return normalizeCamera(c);}
function tiltCamera(cam,delta){const c=normalizeCamera(cam);c.targetTilt+=delta;return normalizeCamera(c);}
function stepCamera(cam,dtMs){
  const c=normalizeCamera(cam),k=1-Math.pow(0.0015,Math.max(0,dtMs||16)/1000); // easing suave, independiente del framerate
  for(const [a,b] of [["x","targetX"],["y","targetY"],["zoom","targetZoom"],["tilt","targetTilt"]])c[a]+=(c[b]-c[a])*k;
  return normalizeCamera(c);
}
function projectTile(c,cam,width,height){
  const cm=normalizeCamera(cam),sc=Math.min(width/25,height/15.5)*cm.zoom;
  const elev=Math.max(0,(c.altitude-900)/1300)*58*cm.zoom*(0.45+cm.tilt);
  return{x:width/2+cm.x+(c.x-c.y)*sc,y:height*0.08+cm.y+(c.x+c.y)*sc*cm.tilt-elev,sc,elev,tilt:cm.tilt};
}
/* ---------- v0.5.1 render cartográfico continuo (lógica pura) ---------- */
const LAYER_LEGENDS={
  normal:{titulo:"Normal · cobertura y relieve",descripcion:"Café, plátano, asocio, sombra y bosque sobre superficie continua con hillshade; sin símbolos de precio por casilla.",paradas:[{valor:0,color:"#8fbf3f",label:"plátano / valle"},{valor:50,color:"#2e6b34",label:"café / asocio"},{valor:100,color:"#174d26",label:"bosque / sombra"}]},
  suelo:{titulo:"Suelo · fertilidad 0–100",descripcion:"Gradiente de fertilidad del suelo; el inspector muestra el valor exacto del punto.",paradas:[{valor:0,color:"#8d6e63",label:"0 pobre"},{valor:50,color:"#c9a227",label:"50 medio"},{valor:100,color:"#43a047",label:"100 fértil"}]},
  sanidad:{titulo:"Sanidad · salud del lote 0–100",descripcion:"Solo lotes sembrados; gris = sin lote, no aplica presión de cultivo.",paradas:[{valor:0,color:"#c62828",label:"0 crítico"},{valor:50,color:"#c9a227",label:"50 vigilar"},{valor:100,color:"#43a047",label:"100 sano"}]},
  humedad:{titulo:"Humedad · 0–100",descripcion:"Humedad del terreno y cercanía a quebrada; útil para plátano y El Niño.",paradas:[{valor:0,color:"#d9c27a",label:"0 seco"},{valor:50,color:"#57a773",label:"50 adecuado"},{valor:100,color:"#2477b8",label:"100 muy húmedo"}]},
  aptitud:{titulo:"Aptitud · café/plátano 0–100",descripcion:"Mejor aptitud entre café y plátano según altitud y pendiente.",paradas:[{valor:0,color:"#8d6e63",label:"0 baja"},{valor:50,color:"#ffb300",label:"50 media"},{valor:100,color:"#2e7d32",label:"100 alta"}]},
  tierra:{titulo:"Tierra · valor y potencial",descripcion:"Gradiente de valor/potencial por geografía; precio exacto solo en el inspector contextual.",paradas:[{valor:0,color:"#b0bec5",label:"difícil / barata"},{valor:50,color:"#c9a227",label:"regular"},{valor:100,color:"#6a1b9a",label:"premium"}]}
};
function layerLegend(layer){return LAYER_LEGENDS[layer]||LAYER_LEGENDS.normal;}
function hexRgb(hex){const n=parseInt(hex.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255];}
function thematicColor(layer,value){
  if(value===null||value===undefined||!Number.isFinite(value))return "#8d8d8d";
  const stops=layerLegend(layer).paradas,v=Math.max(0,Math.min(100,value));
  let a=stops[0],b=stops[stops.length-1];
  for(let i=0;i<stops.length-1;i++)if(v>=stops[i].valor&&v<=stops[i+1].valor){a=stops[i];b=stops[i+1];break;}
  const t=b.valor===a.valor?0:(v-a.valor)/(b.valor-a.valor),ca=hexRgb(a.color),cb=hexRgb(b.color);
  return "rgb("+ca.map((c,i)=>Math.round(c+(cb[i]-c)*t)).join(",")+")";
}
function elevationAt(g,x,y){
  const cx=Math.max(0,Math.min(W-1,x)),cy=Math.max(0,Math.min(H-1,y));
  const x0=Math.floor(cx),y0=Math.floor(cy),x1=Math.min(W-1,x0+1),y1=Math.min(H-1,y0+1),tx=cx-x0,ty=cy-y0;
  const a=tileAt(g,x0,y0).altitude,b=tileAt(g,x1,y0).altitude,c=tileAt(g,x0,y1).altitude,d=tileAt(g,x1,y1).altitude;
  return a*(1-tx)*(1-ty)+b*tx*(1-ty)+c*(1-tx)*ty+d*tx*ty; // interpolación bilineal continua
}
function elevationGradient(g,x,y){
  const e=0.35;
  return{dx:(elevationAt(g,x+e,y)-elevationAt(g,x-e,y))/(2*e),dy:(elevationAt(g,x,y+e)-elevationAt(g,x,y-e))/(2*e)};
}
function hillshadeAt(g,x,y){
  const gr=elevationGradient(g,x,y),slope=Math.hypot(gr.dx,gr.dy);
  const aspect=slope?Math.atan2(gr.dy,gr.dx):0, sun=2.35; // luz cartográfica noroeste
  const shade=0.62+0.38*Math.cos(aspect-sun)*Math.min(1,slope/260);
  return Math.max(0.35,Math.min(1.18,shade));
}
function contourSegments(g,level){
  const segs=[],interp=(x1,y1,v1,x2,y2,v2)=>{const t=(level-v1)/(v2-v1);return[x1+(x2-x1)*t,y1+(y2-y1)*t];};
  for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){
    const pts=[[x,y,tileAt(g,x,y).altitude],[x+1,y,tileAt(g,x+1,y).altitude],[x+1,y+1,tileAt(g,x+1,y+1).altitude],[x,y+1,tileAt(g,x,y+1).altitude]];
    const cross=[];
    for(let i=0;i<4;i++){const a=pts[i],b=pts[(i+1)%4];if((a[2]-level)*(b[2]-level)<0)cross.push(interp(a[0],a[1],a[2],b[0],b[1],b[2]));}
    if(cross.length>=2)segs.push([cross[0],cross[1]]);
    if(cross.length===4)segs.push([cross[2],cross[3]]);
  }
  return segs; // marching squares: curvas de nivel reales sobre elevación interpolada
}
function projectPoint(g,x,y,cam,width,height){
  const cm=normalizeCamera(cam),sc=Math.min(width/25,height/15.5)*cm.zoom,alt=elevationAt(g,x,y);
  const elev=Math.max(0,(alt-900)/1300)*58*cm.zoom*(0.45+cm.tilt);
  return{x:width/2+cm.x+(x-y)*sc,y:height*0.08+cm.y+(x+y)*sc*cm.tilt-elev,sc,elev,tilt:cm.tilt,altitude:alt};
}
function smoothPolyline(points,samplesPerSegment){
  if(!points||points.length<2)return(points||[]).slice();
  const n=Math.max(2,samplesPerSegment||8),out=[],P=i=>points[Math.max(0,Math.min(points.length-1,i))];
  for(let i=0;i<points.length-1;i++)for(let j=0;j<n;j++){
    const t=j/n,t2=t*t,t3=t2*t,p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);
    out.push([0.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
              0.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]);
  }
  out.push(points[points.length-1].slice());return out; // Catmull-Rom: quebrada/caminos suaves
}
function coverageVisual(c,zoom){
  const z=zoom||1,age=c.age||0,health=(c.health??85)/100,sp=tileSpacing(c);
  const densidadBase=c.terrain==="bosque"||c.type==="sombra"?1:sp?Math.min(1.35,(sp.cafeHa+sp.platanoHa)/5000):0;
  const detalle=z<0.9?"lejano":z<1.55?"medio":"cercano";
  const plantas=detalle==="lejano"?Math.round(3*densidadBase):detalle==="medio"?Math.round(6*densidadBase):Math.round(10*densidadBase);
  const alturaCafe=c.type==="cafe"||c.type==="cafeplatano"?0.35+0.85*Math.min(1,age/36):0;
  const alturaPlatano=c.type==="platano"||c.type==="cafeplatano"?0.45+1.05*Math.min(1,age/14):0;
  return{densidad:+densidadBase.toFixed(3),detalle,plantasVisibles:Math.max(0,plantas),
    alturaCafe:+(alturaCafe*(0.75+0.25*health)).toFixed(3),alturaPlatano:+(alturaPlatano*(0.75+0.25*health)).toFixed(3),
    alturaBosque:c.terrain==="bosque"||c.type==="sombra"?1.65:0,salud:health};
}
function tileRenderPlan(g,c,layer,zoom){
  const lv=landValue(g,c);
  return{layer,superficie:"continua-interpolada",hillshade:hillshadeAt(g,c.x,c.y),
    simbolos:layer==="normal"?[]:[],precioEnMapa:false,precioInspector:lv.precio,
    valorTematico:layer==="normal"?null:layerValue(g,c,layer),cobertura:coverageVisual(c,zoom)};
}
/* ---------- v0.6.0 props Text3D (lógica pura) ----------
   Geometría paramétrica de Text3D Engine (MIT) horneada en
   props-text3d.js. Aquí solo se proyecta: isométrico con el mismo
   tilt de la cámara, caras traseras fuera, sombreado por normal y
   orden del pintor. Sin red, sin motor en tiempo de ejecución. */
const PROP_FOR_TYPE={casa:"casa",bodega:"bodega",beneficio:"beneficiadero",vivero:"vivero",tanque:"tanque",cerca:"cerca"};
const PROP_ESCALA={casa:0.14,bodega:0.155,beneficiadero:0.135,vivero:0.17,tanque:0.22,cerca:0.2};
function propForType(type){return PROP_FOR_TYPE[type]||null;}
const _propCache={};
function propPolygons(type,tilt){
  const nombre=propForType(type); if(!nombre||!PROPS[nombre])return[];
  const t=Math.max(0.28,Math.min(0.78,tilt||0.52));
  const clave=nombre+"|"+t.toFixed(2);
  if(_propCache[clave])return _propCache[clave];
  const prop=PROPS[nombre],esc=PROP_ESCALA[nombre]||0.15;
  const luz=[-0.45,-0.35,0.82],polys=[];
  for(const tri of prop.tris){
    const [x1,y1,z1,x2,y2,z2,x3,y3,z3,ci,pi]=tri;
    const ux=x2-x1,uy=y2-y1,uz=z2-z1,vx=x3-x1,vy=y3-y1,vz=z3-z1;
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
    const len=Math.hypot(nx,ny,nz); if(!len)continue;
    nx/=len;ny/=len;nz/=len;
    if(nx+ny+nz*1.35<=0.02)continue; // cara trasera: el espectador está al sureste y arriba
    const sombra=0.7+0.42*Math.max(0,nx*luz[0]+ny*luz[1]+nz*luz[2]);
    const rgb=hexRgb(prop.colores[ci]).map(v=>Math.max(0,Math.min(255,Math.round(v*sombra))));
    const pts=[[x1,y1,z1],[x2,y2,z2],[x3,y3,z3]].map(([x,y,z])=>[
      +((x-y)*esc).toFixed(4),+(((x+y)*t-z*1.35)*esc).toFixed(4)]);
    polys.push({pts,color:"rgb("+rgb.join(",")+")",parte:prop.partes[pi],
      depth:+(((x1+x2+x3)+(y1+y2+y3))/3).toFixed(3)});
  }
  polys.sort((a,b)=>a.depth-b.depth); // pintor: lo lejano primero
  _propCache[clave]=polys;
  return polys;
}
function checksumTexto(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return ("00000000"+(h>>>0).toString(16)).slice(-8);}
function checksumSave(save){try{const d=JSON.parse(save);delete d.savedAt;return checksumTexto(JSON.stringify(d));}catch(e){return checksumTexto(save);}}
function backupPayload(g,ui){
  const save=serializeGame(g,ui);
  return{version:1,tipo:"simulacion-de-cultivos-respaldo-local",checksum:checksumSave(save),bytes:save.length,save};
}
function localAutonomyPlan(g,ui){
  const payload=backupPayload(g,ui);
  return{modo:"100%-local",ok:true,conexionRequerida:false,servidorExterno:false,
    accion:"mapa, simulación, clima, vivero, edades, distancia, economía y guardado funcionan en el equipo",
    payload:{checksum:payload.checksum,bytes:payload.bytes}};
}
function landPrice(g,c){return landValue(g,c).precio;}
function ownedAreaHa(g){ensureProgress(g);return +(g.areaInicialHa+g.tierraCompradaHa).toFixed(2);}
function treeCapacity(g){ensureProgress(g);return Math.round(g.areaInicialHa*P.cafe_densidad+g.tierraCompradaHa*P.cafe_densidad);}
function buyLand(g,x,y){
  ensureProgress(g); const c=tileAt(g,x,y);
  if(c.terrain!=="normal")return{ok:false,msg:"Quebrada/bosque protector no se compra para construir: se protege."};
  if(c.owned)return{ok:false,msg:"Esa tierra ya es tuya ("+ownedAreaHa(g)+" ha, capacidad "+treeCapacity(g)+" árboles de café)."};
  const precio=landPrice(g,c);
  if(g.money<precio)return{ok:false,msg:"Sin presupuesto para tierra: casilla 0,1 ha cuesta $"+precio+" a "+c.altitude+" m s. n. m."};
  g.money-=precio;c.owned=true;g.tierraCompradaHa=+(g.tierraCompradaHa+P.parcela_ha).toFixed(2);
  g.pendientes.construccion+=precio;g._landPaidThisBuild=(g._landPaidThisBuild||0)+precio;
  const lv=landValue(g,c);return{ok:true,msg:"🧭 Tierra comprada ("+x+","+y+"): +0,1 ha por $"+precio+" · "+lv.texto+" · "+c.altitude+" m s. n. m. · ahora "+ownedAreaHa(g)+" ha y capacidad "+treeCapacity(g)+" árboles.",precio,valor:lv};
}
function buyHectare(g){
  ensureProgress(g);
  const cand=g.tiles.filter(c=>!c.owned&&c.terrain==="normal"&&c.type==="vacio")
    .sort((a,b)=>Math.max(b.aptCafe,b.aptPlatano)-Math.max(a.aptCafe,a.aptPlatano)).slice(0,10);
  if(!cand.length)return{ok:false,msg:"No queda tierra comprable en el mapa."};
  let compradas=0,total=0;
  for(const c of cand){
    const precio=Math.round(landPrice(g,c)*0.9); // descuento por hectárea completa, balance
    if(g.money<precio)break;
    g.money-=precio;c.owned=true;compradas++;total+=precio;
  }
  if(!compradas)return{ok:false,msg:"Sin presupuesto para comprar hectárea: primera casilla cuesta $"+Math.round(landPrice(g,cand[0])*0.9)+"."};
  const ha=+(compradas*P.parcela_ha).toFixed(2); g.tierraCompradaHa=+(g.tierraCompradaHa+ha).toFixed(2);
  g.pendientes.construccion+=total;
  return{ok:true,msg:"🧭 Compraste "+ha+" ha ("+compradas+" casillas) por $"+total+" con descuento de hectárea · ahora "+ownedAreaHa(g)+" ha, capacidad "+treeCapacity(g)+" árboles.",compradas,total,ha};
}
function climateStep(g,mesIdx,r){
  ensureProgress(g);
  if(g.clima.meses<=0){
    const seq=["nino","neutro","nina","neutro"], rot=Math.abs(g.seed||0)%4;
    g.clima.fase=seq[(rot+g.clima.ciclo)%4]; g.clima.ciclo++;
    g.clima.meses=9+((Math.abs(g.seed||0)+g.clima.ciclo*3)%7);
    g.log.unshift(g.clima.fase==="nino"?"☀️ Entra El Niño: meses más secos/cálidos; plátano pide riego."
      :g.clima.fase==="nina"?"🌧️ Entra La Niña: meses lluviosos; roya, sigatoka y laderas bajo presión."
      :"🌤️ Clima neutro: lluvia estacional normal.");
  }
  g.clima.meses--;
  const factor=g.clima.fase==="nino"?0.55:g.clima.fase==="nina"?1.45:1;
  const lluvia=Math.max(5,Math.round(LLUVIA_BASE[mesIdx]*(0.6+r()*0.9)*factor));
  g.climaActual={fase:g.clima.fase,lluvia,sol:lluvia<70?"sol":lluvia>220?"lluvia fuerte":"nublado/lluvia",
    tempDelta:g.clima.fase==="nino"?1.5:g.clima.fase==="nina"?-0.5:0};
  return g.climaActual;
}
function nurseryConsume(g,tool,spacingId){
  ensureProgress(g);
  const sp=spacingFor(tool,spacingId||g.spacing[tool]||"estandar");
  if(!sp)return{need:0,used:0,ratio:0};
  const needCafe=Math.round(sp.cafeHa*P.parcela_ha), needPlatano=Math.round(sp.platanoHa*P.parcela_ha);
  const need=needCafe+needPlatano;
  if(!need)return{need:0,used:0,ratio:0};
  let used=0;
  if(needCafe){const u=Math.min(g.vivero.cafe,needCafe);g.vivero.cafe-=u;used+=u;}
  if(needPlatano){const u=Math.min(g.vivero.platano,needPlatano);g.vivero.platano-=u;used+=u;}
  return{need,used,ratio:used/need,needCafe,needPlatano};
}
function setSpeed(g,mode){
  ensureProgress(g);
  const canon=SPEED_ALIASES[mode];
  if(!canon)return{ok:false,msg:"Velocidad inválida: usa pausa, normal, rapido o turbo.",speed:g.speed};
  g.speed=canon;g.speedAccum=0;
  const seg=canon==="pausa"?null:(MONTH_MS/SPEED_FACTOR[canon]/1000).toFixed(2).replace(".",",");
  return{ok:true,msg:canon==="pausa"?"⏸ Tiempo en pausa: planea sin afán.":SPEED_LABEL[canon]+": un mes cada "+seg+" s (meses como minutos). Paso a paso sigue con X/Espacio.",speed:canon};
}
function cycleSpeed(g){ensureProgress(g);return setSpeed(g,SPEED_MODES[(SPEED_MODES.indexOf(g.speed)+1)%SPEED_MODES.length]);}
function tickTime(g,elapsedMs){
  ensureProgress(g);
  if(g.over||g.speed==="pausa"||!(elapsedMs>0))return{ok:true,months:0,msg:"",speed:g.speed};
  g.speedAccum+=elapsedMs*(SPEED_FACTOR[g.speed]||1);
  let months=0,last=null;
  while(g.speedAccum>=MONTH_MS&&!g.over){g.speedAccum-=MONTH_MS;last=advanceMonth(g);months++;}
  return{ok:true,months,msg:last?last.msg:"",speed:g.speed};
}
function guidedMissions(g){
  ensureProgress(g);
  const platano=count(g,"platano")+count(g,"cafeplatano");
  const cafe=count(g,"cafe")+count(g,"cafeplatano");
  const protegidas=g.tiles.filter(c=>c.terrain==="quebrada"||c.terrain==="bosque").length;
  return [
    {id:"platano-temprano",label:"Flujo temprano: llega a 3 parcelas con plátano/asocio",now:platano,goal:3,done:platano>=3,reward:300,
     hint:"El plátano produce antes que el café nuevo y ayuda a pagar los primeros meses."},
    {id:"cafe-futuro",label:"Café a futuro: llega a 3 parcelas con café/asocio",now:cafe,goal:3,done:cafe>=3,reward:300,
     hint:"El café nuevo tarda 18 meses en dar y 36 en plena producción: siémbralo temprano."},
    {id:"manejo-cultural",label:"Manejo cultural: aplica 2 labores (deshoje, poda, trampa o encalado)",now:Math.min(2,g.stats.culturalActions),goal:2,done:g.stats.culturalActions>=2,reward:300,
     hint:"Primero manejo cultural: deshoje deja 8–9 hojas; poda y trampa bajan presión sin gastar de más."},
    {id:"proteger-agua",label:"Protege agua y pendiente: siembra 1 sombra junto a quebrada/bosque o en ladera",now:Math.min(1,g.stats.sombraProteccion),goal:1,done:g.stats.sombraProteccion>=1,reward:300,
     hint:"Quebrada y bosque no se construyen: cuidan agua, suelo y humedad de las parcelas vecinas."},
    {id:"mandato",label:"Mandato de 72 meses: termina con finca viable",now:Math.min(72,g.month),goal:72,done:g.month>=72,reward:0,
     hint:"Meta final: 25 cargas, caja ≥$90.000 y suelo ≥55 antes de que acabe el mandato."}
  ];
}
function claimMissions(g){
  ensureProgress(g);const done=[];
  for(const m of guidedMissions(g)){
    if(m.done&&m.reward>0&&!g.missionsClaimed.includes(m.id)){
      g.missionsClaimed.push(m.id);g.money+=m.reward;done.push(m);
      g.log.unshift("🏅 Misión cumplida: "+m.label+" (+$"+m.reward+").");
    }
  }
  return done;
}

/* ---------- v0.7.0 Conceptos Informáticos gamificados (podcast en el juego) ----------
   Ideas cosechadas de HKUDS/Game-Anything (MIT, fork iglm/Game-Anything en
   observación): aprender decidiendo, retroalimentación inmediata, mejorar
   rejugando y nada de quiz pasivo — el conocimiento va en las decisiones.
   Código propio desde cero, sin dependencia ni red: cada reto se desbloquea
   haciendo algo real en la finca y se resuelve con una decisión de manejo.
   Los conceptos salen de Conceptos Informáticos con Ejemplos de Finca
   (episodio 001 xarray y siguientes); la recompensa es XP e insignias,
   sin tocar la economía de la simulación (balance de juego). */
const CONCEPTOS=[
 {id:"etiquetas-xarray",episodio:"001 · xarray",concepto:"Datos con etiquetas",icon:"🏷️",
  analogia:"Como costales rotulados: cada dato lleva su fecha, su lote y su vereda escritos, no solo el número suelto.",
  desbloqueo:"Disponible desde el arranque (episodio 001).",cuando:g=>true,
  pregunta:"Tenés la lluvia de cada mes y la cosecha de cada lote. ¿Cómo los unís sin mezclarlos?",
  opciones:["Por el orden en que quedaron escritos en el cuaderno","Por sus etiquetas: fecha y lote de cada dato","Sumando todo y dividiendo al final"],correcta:1,
  explicacion:"Eso hace xarray: cada dato viaja con sus etiquetas (fecha, lote, altura) y la unión se hace por etiqueta, no por posición. Costal sin rótulo, dato perdido."},
 {id:"variable",episodio:"Conceptos",concepto:"Variable",icon:"🪣",
  analogia:"Como el balde de la cocina: tiene nombre («balde del agua») y adentro guarda un valor que cambia.",
  desbloqueo:"Sembrá tu primera parcela (café, plátano o asocio).",cuando:g=>(g.stats.cafeBuilt+g.stats.platanoBuilt)>=1,
  pregunta:"En el juego, la caja de plata sube y baja cada mes pero siempre se llama igual. ¿Qué es eso en programación?",
  opciones:["Una variable: un nombre que guarda un valor cambiante","Una constante que nunca cambia","Un error del programa"],correcta:0,
  explicacion:"Variable = nombre fijo, valor que cambia. Como el balde: hoy lleno, mañana medio, pero sigue siendo el balde del agua."},
 {id:"alineacion-fechas",episodio:"001 · xarray",concepto:"Alineación por fecha",icon:"📅",
  analogia:"Como cruzar el cuaderno de lluvias con el de cosechas: se empareja enero con enero, no enero con marzo.",
  desbloqueo:"Avanzá 3 meses en la finca.",cuando:g=>g.month>=3,
  pregunta:"La lluvia de abril debe compararse con la cosecha de abril. Si una tabla empieza en enero y la otra en marzo, ¿qué hace un buen programa?",
  opciones:["Empareja fila 1 con fila 1 aunque sean meses distintos","Alinea por fecha y deja vacío donde no hay dato","Borra los meses que sobran sin avisar"],correcta:1,
  explicacion:"Alinear por fecha es el corazón de xarray: empareja por la etiqueta de tiempo y marca el hueco, en vez de correr todo en silencio."},
 {id:"condicional",episodio:"Conceptos",concepto:"Condicional (si… entonces…)",icon:"🚦",
  analogia:"Como la decisión del mayordomo: si la broca pasa del 5 %, entonces repase; si no, a vigilar.",
  desbloqueo:"Aplicá tu primera labor cultural (deshoje, poda, trampa o encalado).",cuando:g=>g.stats.culturalActions>=1,
  pregunta:"«Si la roya pasa del 10 %, manejo; si no, solo vigilo». ¿Cómo se llama esa regla en programación?",
  opciones:["Un bucle","Un condicional: si se cumple, entonces actúo","Una variable"],correcta:1,
  explicacion:"Condicional = decisión con umbral, igual que en manejo integrado: primero se mide, luego se decide. Sin umbral, se gasta plata a ciegas."},
 {id:"zona-horaria",episodio:"001 · xarray",concepto:"Zona horaria",icon:"🕐",
  analogia:"Como la hora de la finca contra la de otro país: el mismo momento, dos relojes. Si se pierde el rótulo, la fecha vuelve corrida una hora.",
  desbloqueo:"Avanzá 6 meses en la finca.",cuando:g=>g.month>=6,
  pregunta:"Una fecha con zona horaria se guardó sin su zona y al volver aparece corrida una hora, sin error visible. ¿Cuál es el arreglo correcto?",
  opciones:["Sumar una hora a mano cada vez","Conservar la zona horaria junto a la fecha, como parte del dato","Ignorarlo: una hora no importa"],correcta:1,
  explicacion:"Ese fue el arreglo real fusionado en xarray: la zona horaria es parte del dato. Perderla en silencio corre la lluvia de hora y nadie se da cuenta."},
 {id:"dato-faltante",episodio:"Conceptos",concepto:"Dato faltante (NaN)",icon:"🕳️",
  analogia:"Como el día que el pluviómetro se cayó: no llovió cero, simplemente no se sabe. Anotar cero sería mentir.",
  desbloqueo:"Avanzá 9 meses en la finca.",cuando:g=>g.month>=9,
  pregunta:"Un mes no se midió la lluvia. ¿Qué debe guardar el programa?",
  opciones:["Cero, para que la tabla quede completa","Un valor especial de «sin dato» (NaN), distinto de cero","El promedio de los vecinos sin marcarlo"],correcta:1,
  explicacion:"NaN significa «no hay dato» y no contamina los promedios como un cero falso. En la finca y en el código: hueco marcado vale más que número inventado."},
 {id:"bucle",episodio:"Conceptos",concepto:"Bucle (repetir)",icon:"🔁",
  analogia:"Como pasar lote por lote cada mes haciendo la misma revisión: la misma labor, repetida con orden.",
  desbloqueo:"Completá tu primer año (12 meses).",cuando:g=>g.month>=12,
  pregunta:"Cada mes el juego revisa todas las parcelas y aplica clima, plagas y cosecha. ¿Qué estructura es esa?",
  opciones:["Un bucle: repetir la misma tarea sobre cada parcela y cada mes","Una variable","Un condicional suelto"],correcta:0,
  explicacion:"Bucle = la ronda mensual del mayordomo escrita una vez y ejecutada muchas: mismo paso, cada lote, cada mes."},
 {id:"lista",episodio:"Conceptos",concepto:"Lista / arreglo",icon:"🧺",
  analogia:"Como la canasta de racimos en orden: primero, segundo, tercero… cada uno en su puesto.",
  desbloqueo:"Llegá a 5 parcelas sembradas.",cuando:g=>g.tiles.filter(c=>PARCEL.includes(c.type)).length>=5,
  pregunta:"Las parcelas del mapa se guardan en orden y se recorren una por una. ¿Qué estructura guarda cosas en orden con posición?",
  opciones:["Una lista (arreglo)","Una zona horaria","Un condicional"],correcta:0,
  explicacion:"Lista = canasta ordenada: cada elemento tiene posición y se puede recorrer completa, como las parcelas del mapa."},
 {id:"diccionario",episodio:"Conceptos",concepto:"Diccionario (clave → valor)",icon:"📖",
  analogia:"Como el cuaderno de la tienda: buscás por nombre («don Pedro») y sale su cuenta, sin recorrer todas las páginas.",
  desbloqueo:"Cumplí tu primera misión guiada.",cuando:g=>g.missionsClaimed.length>=1,
  pregunta:"Para saber el precio de cada herramienta el juego busca por su nombre y obtiene el costo. ¿Qué estructura es?",
  opciones:["Un bucle","Un diccionario: clave (nombre) → valor (precio)","Una lista sin orden"],correcta:1,
  explicacion:"Diccionario = cuaderno por nombre: clave para buscar, valor guardado. Así TOOLS guarda nombre, costo y descripción de cada herramienta."},
 {id:"cache",episodio:"Conceptos",concepto:"Caché (reserva cercana)",icon:"🛢️",
  analogia:"Como el tanque de agua junto a la casa: no reemplaza la quebrada, pero evita ir lejos a cada rato.",
  desbloqueo:"Construí un tanque de agua.",cuando:g=>count(g,"tanque")>=1,
  pregunta:"Guardar cerca lo que se usa seguido para no ir a buscarlo lejos cada vez. ¿Cómo se llama eso?",
  opciones:["Caché: una reserva cercana de lo frecuente","Respaldo","Depuración"],correcta:0,
  explicacion:"Caché = tanque junto a la casa: lo frecuente a la mano, lo demás en la quebrada. Ahorra viajes, no reemplaza la fuente."},
 {id:"funcion",episodio:"Conceptos",concepto:"Función",icon:"🏭",
  analogia:"Como el beneficiadero: entra cereza por un lado, sale pergamino por el otro. Misma máquina, mismo proceso, cada cosecha.",
  desbloqueo:"Construí un vivero o una segunda casa.",cuando:g=>count(g,"vivero")>=1||count(g,"casa")>=2,
  pregunta:"«Entra cereza, sale pergamino» repetido igual cada vez que se invoca. En programación eso es…",
  opciones:["Una función: proceso con entrada y salida, reutilizable","Una variable suelta","Un dato faltante"],correcta:0,
  explicacion:"Función = beneficiadero del código: se define una vez, recibe entrada, devuelve salida y se usa en cada cosecha sin reescribirla."},
 {id:"respaldo",episodio:"Conceptos",concepto:"Respaldo (backup)",icon:"💾",
  analogia:"Como guardar semilla de la mejor cosecha en otra casa: si se pierde una, la otra salva la siembra.",
  desbloqueo:"Comprá tierra nueva para expandir la finca.",cuando:g=>g.tierraCompradaHa>0,
  pregunta:"La partida se guarda sola en este equipo. ¿Qué protege de verdad contra perderla?",
  opciones:["Guardarla dos veces en el mismo sitio","Una copia en otro lugar (respaldo), verificada","Confiar en que nunca se daña"],correcta:1,
  explicacion:"Respaldo = semilla en otra casa: copia separada y verificada. Dos copias en el mismo cajón se pierden juntas."},
 {id:"depurar",episodio:"Conceptos",concepto:"Depurar (debug)",icon:"🔍",
  analogia:"Como buscar por qué un lote rinde menos: revisar suelo, agua, sombra y plaga paso a paso hasta dar con la causa.",
  desbloqueo:"Aplicá 3 labores culturales en total.",cuando:g=>g.stats.culturalActions>=3,
  pregunta:"Algo sale mal y no sabés dónde. ¿Cuál es el método correcto?",
  opciones:["Cambiar todo a la vez hasta que funcione","Revisar paso a paso, aislar la causa y corregir solo eso","Borrar y empezar de cero siempre"],correcta:1,
  explicacion:"Depurar = diagnóstico de lote: medir, aislar la causa dominante y corregir eso. Cambiar todo a la vez esconde el error y crea otros."}
];
const NIVELES_CONCEPTOS=[
 {xp:0,titulo:"🌱 Aprendiz de la vereda"},{xp:200,titulo:"🏷️ Rotulador de costales"},
 {xp:500,titulo:"📅 Alineador de fechas"},{xp:800,titulo:"🧺 Mayordomo de datos"},
 {xp:1100,titulo:"🎓 Agrónomo programador"}];
function ensureConceptos(g){
  g.conceptos=(g.conceptos&&typeof g.conceptos==="object")?g.conceptos:{};
  const c=g.conceptos;
  c.xp=Number.isFinite(c.xp)?c.xp:0;
  c.resueltos=Array.isArray(c.resueltos)?c.resueltos.filter(id=>CONCEPTOS.some(k=>k.id===id)):[];
  c.intentos=(c.intentos&&typeof c.intentos==="object")?c.intentos:{};
  c.racha=Number.isFinite(c.racha)?c.racha:0;
  c.mejorRacha=Number.isFinite(c.mejorRacha)?c.mejorRacha:0;
  return c;
}
function nivelConceptos(xp){
  let n=NIVELES_CONCEPTOS[0],i=0;
  NIVELES_CONCEPTOS.forEach((nv,j)=>{if(xp>=nv.xp){n=nv;i=j;}});
  const sig=NIVELES_CONCEPTOS[i+1]||null;
  return{nivel:i+1,titulo:n.titulo,xp,siguiente:sig?sig.xp:null,faltan:sig?sig.xp-xp:0};
}
function insigniasConceptos(g){
  const n=ensureConceptos(g).resueltos.length,out=[];
  if(n>=3)out.push("🥉 3 conceptos");
  if(n>=6)out.push("🥈 6 conceptos");
  if(n>=9)out.push("🥇 9 conceptos");
  if(n>=CONCEPTOS.length)out.push("🏆 Serie completa");
  return out;
}
function conceptosEstado(g){
  ensureProgress(g);const c=ensureConceptos(g);
  return CONCEPTOS.map(k=>({id:k.id,episodio:k.episodio,concepto:k.concepto,icon:k.icon,
    desbloqueado:!!k.cuando(g),resuelto:c.resueltos.includes(k.id),
    intentos:c.intentos[k.id]||0,desbloqueo:k.desbloqueo}));
}
function conceptoActual(g){
  ensureProgress(g);const c=ensureConceptos(g);
  return CONCEPTOS.find(k=>k.cuando(g)&&!c.resueltos.includes(k.id))||null;
}
function responderConcepto(g,id,opcion){
  ensureProgress(g);const c=ensureConceptos(g);
  const k=CONCEPTOS.find(x=>x.id===id);
  if(!k)return{ok:false,msg:"Reto desconocido."};
  if(c.resueltos.includes(id))return{ok:false,yaResuelto:true,msg:"🏅 «"+k.concepto+"» ya está resuelto; el XP no se cobra dos veces."};
  if(!k.cuando(g))return{ok:false,bloqueado:true,msg:"🔒 «"+k.concepto+"» aún no se desbloquea: "+k.desbloqueo};
  c.intentos[id]=(c.intentos[id]||0)+1;
  if(opcion!==k.correcta){
    c.racha=0;
    return{ok:true,correcto:false,intentos:c.intentos[id],
      msg:"❌ Todavía no. "+k.analogia+" Pensalo con la finca y probá otra vez (el XP baja a la mitad tras el primer intento)."};
  }
  const base=c.intentos[id]===1?100:50;
  const bono=Math.min(30,c.racha*10);
  const ganado=base+bono;
  c.xp+=ganado;c.racha++;c.mejorRacha=Math.max(c.mejorRacha,c.racha);
  c.resueltos.push(id);
  const nv=nivelConceptos(c.xp);
  g.log.unshift("🎓 Concepto resuelto: "+k.concepto+" (+"+ganado+" XP, nivel "+nv.nivel+" "+nv.titulo+").");
  return{ok:true,correcto:true,xpGanado:ganado,xp:c.xp,nivel:nv,insignias:insigniasConceptos(g),
    msg:"✅ ¡Correcto! +"+ganado+" XP. "+k.explicacion+" Nivel "+nv.nivel+": "+nv.titulo+
      (nv.siguiente?" (faltan "+nv.faltan+" XP para el siguiente).":" (nivel máximo).")};
}

function balanceEstrategias(){
  // Comparación legible para el jugador; cifras de los 46 parámetros, sin inventar datos nuevos.
  return [
    {id:"cafe",nombre:"☕ Café solo",cuando:"Primera cosecha "+P.cafe_edad_primera_cosecha+" meses, plena "+P.cafe_edad_plena+"; cosechas abr–may y oct–nov",
     potencial:P.cafe_cargas_ha_ano+" cargas/ha/año (extrapolado, El Agrado); beneficio +35%, bodega evita pérdida y camino adyacente ayuda",
     riesgo:"Broca, roya, pH/suelo y edad: cafetal adulto se evalúa para zoqueo."},
    {id:"platano",nombre:"🍌 Plátano",cuando:"Flujo mensual con rampa 9–12 meses (ciclo a primer racimo: "+P.platano_ciclo+")",
     potencial:P.platano_rendimiento_mono+" t/ha en monocultivo; sostiene caja y jornales mientras madura el café",
     riesgo:"Clima/riego, sigatoka, picudo y moko: deshoje selectivo deja 8–9 hojas a floración."},
    {id:"cafeplatano",nombre:"🌿 Asocio café+plátano",cuando:"Ingreso mensual del plátano + café estacional; sombra y materia orgánica",
     potencial:"Plátano "+P.platano_rendimiento_asocio+" t/ha/ciclo y café al 0,75 fertilizado / 0,72 sin fertilizar del café solo",
     riesgo:"Penalización del café por competencia: exige nutrición (en especial potasio) y más mano de obra (2 jornales/parcela)."}
  ];
}
function flujoTexto(f){
  if(!f)return "Aún no cierra un mes: avanza un mes y aquí verás ingresos y egresos separados.";
  return "Ingresos: café $"+f.ingresoCafe+" + plátano $"+f.ingresoPlatano+" = $"+f.ingresos+
    " · Egresos del mes: jornales $"+f.jornales+" + recolección $"+f.recoleccion+" + mantenimiento $"+f.mantenimiento+" + interés $"+f.interes+" = $"+f.egresos+
    " · Ya pagado entre meses: labores $"+f.labores+" + abonos $"+f.abonos+" + construcción $"+f.construccion+" + abono a deuda $"+f.abonoDeuda+
    " · Neto del mes $"+f.neto+" · Caja $"+f.cajaAntes+" → $"+f.cajaDespues+". "+f.explicacion;
}
function educationFor(tool,c,g){
  if(tool==="comprar"&&c)return "Comprar tierra: casilla 0,1 ha a "+c.altitude+" m s. n. m.; café óptimo 1200–1800 y plátano 0–1600.";
  if(c&&!c.owned&&c.terrain==="normal")return "Tierra no propia: construir aquí primero la compra (0,1 ha) según aptitud y pendiente.";
  if(c&&(c.terrain==="quebrada"||c.terrain==="bosque"))return "Quebrada/bosque protector: no se construye; conserva agua, suelo y humedad para la finca.";
  if(tool==="humicos")return "Ácidos húmicos: apoyan raíz y suelo, pero no curan sigatoka; esa se maneja con deshoje selectivo.";
  if(tool==="deshoje")return "Deshoje selectivo: retira hojas enfermas y deja 8–9 hojas funcionales para llenar el racimo.";
  if(tool==="zoqueo")return "Zoqueo: renueva cafetal adulto ("+P.zoqueo_edad_renovacion+"+ meses); en cafetal joven perderías años de espera.";
  if(tool==="poda")return "Poda café: abre la planta, baja roya y ordena la estructura sin tumbar el lote.";
  if(tool==="trampa")return "Trampa sanitaria: en café suma a re-recolección contra broca; en plátano atrapa picudo. Sola no reemplaza el manejo.";
  if(tool==="encalado")return "Encalado: corrige pH ácido según análisis; si ya está en objetivo, encalar a ciegas gasta plata.";
  if(PARCEL.includes(tool)&&g&&g.spacing){const sp=spacingFor(tool,g.spacing[tool]); if(sp)return "Distancia "+sp.label+" ("+sp.distancia+"): "+Math.round((sp.cafeHa+sp.platanoHa)*P.parcela_ha)+" plantas/casilla. "+sp.desc;}
  if(tool==="platano")return "Plátano solo: flujo mensual desde 9–12 meses; vigila sigatoka, picudo y moko con manejo sanitario.";
  if(tool==="cafeplatano")return "Asocio: plátano da flujo y sombra, pero el café rinde 0,75 fertilizado / 0,72 sin fertilizar: nutre, sobre todo potasio.";
  if(tool==="cafe")return "Café nuevo: primera cosecha hacia los 18 meses y plena hacia los 36; por eso conviene el plátano puente.";
  if(tool==="sombra")return "Sombra: protege suelo y humedad, y ayuda a moderar roya en café.";
  if(tool==="tanque")return "Tanque de agua: reserva para el mes seco; las parcelas vecinas conservan humedad y el castigo por sequía baja (balance de juego, no reemplaza el riego).";
  if(tool==="cerca")return "Cerca: delimita y ordena el lote; las parcelas vecinas reciben menos presión de broca y picudo (balance de juego; el manejo sanitario sigue mandando).";
  if(tool==="broca")return "Control broca: re-recolección/repase al superar 5% de frutos brocados; baja fuerte, no elimina la plaga.";
  if(tool==="roya")return "Control roya: actúa sobre 10% de incidencia; poda, sombra y nutrición bajan la presión. No cura sigatoka.";
  if(tool==="fertilizar")return "Fertilizar: nutre este ciclo, pero no reemplaza suelo vivo, sombra ni manejo cultural.";
  if(c&&c.slope>P.pendiente_maxima_siembra)return "Pendiente fuerte: mejor sombra/protección que siembra, para no perder suelo con la lluvia.";
  return "";
}

function diagnosticoSanitario(g,c){
  const esCafe=["cafe","cafeplatano"].includes(c.type), esPlatano=["platano","cafeplatano"].includes(c.type);
  if(!PARCEL.includes(c.type))return{dominante:"sin lote",nivel:"no aplica",aplica:false,labor:"sembrar/inspeccionar",
    mensaje:(c.terrain==="quebrada"||c.terrain==="bosque")?"Casilla protegida ("+c.terrain+"), sin lote: no hay presión de plagas de cultivo aquí; conserva agua y suelo."
      :"Sin lote sembrado: broca/roya/sigatoka/picudo no aplican aquí. Revisa aptitud, pendiente y pH antes de sembrar.",alertas:[]};
  const cand=[];
  if(esPlatano&&c.moko)cand.push({id:"moko",nombre:"moko",valor:100,umbral:0,labor:"demoler (erradicar) y sanidad",mensaje:"Moko manda: erradica la mata (demoler), no muevas material enfermo; deshoje/húmicos no lo curan."});
  if(esCafe)cand.push({id:"broca",nombre:"broca",valor:+(c.broca||0).toFixed(1),umbral:P.broca_umbral_accion,labor:"trampa sanitaria + control broca (re-recolección/repase)",mensaje:"Broca "+(+(c.broca||0).toFixed(1))+"% (umbral "+P.broca_umbral_accion+"%): trampa + re-recolección/repase; cosecha bien y repasa frutos caídos."});
  if(esCafe)cand.push({id:"roya",nombre:"roya",valor:+(c.roya||0).toFixed(1),umbral:P.roya_umbral_accion,labor:"poda + control roya + nutrición/sombra",mensaje:"Roya "+(+(c.roya||0).toFixed(1))+"% (umbral "+P.roya_umbral_accion+"%): poda, nutrición y control roya; humedad alta la empuja."});
  if(esPlatano)cand.push({id:"sigatoka",nombre:"sigatoka",valor:+(c.sigatoka||0).toFixed(1),umbral:15,labor:"deshoje selectivo (8–9 hojas floración, ≥5 cosecha)",mensaje:"Sigatoka "+(+(c.sigatoka||0).toFixed(1))+"% y "+(c.hojas??9)+" hojas: deshoje selectivo dejando 8–9 a floración y ≥5 a cosecha; húmicos no la curan."});
  if(esPlatano)cand.push({id:"picudo",nombre:"picudo",valor:+(c.picudo||0).toFixed(1),umbral:18,labor:"trampa sanitaria (picudo) + material sano",mensaje:"Picudo "+(+(c.picudo||0).toFixed(1))+"%: trampa de picudo y colinos sanos; el deshoje no cura el cormo."});
  if(esPlatano&&(c.hojas??9)<5)cand.push({id:"hojas",nombre:"pocas hojas",valor:c.hojas,umbral:5,labor:"no deshojar más; recuperar follaje",mensaje:"Solo "+c.hojas+" hojas: no deshojes más, el racimo necesita ≥5 hojas a cosecha."});
  const score=x=>x.id==="moko"?999:x.id==="hojas"?90:(x.valor/Math.max(1,x.umbral));
  cand.sort((a,b)=>score(b)-score(a));
  const d=cand[0];
  const alertas=cand.filter(x=>x.id==="moko"||x.id==="hojas"||x.valor>x.umbral);
  const nivel=d.id==="moko"?"crítico":score(d)>1?"sobre umbral: actuar":score(d)>0.7?"vigilar":"bajo control";
  return{dominante:d.nombre,nivel,aplica:true,valor:d.valor,umbral:d.umbral,labor:d.labor,mensaje:d.mensaje,alertas:alertas.map(x=>x.nombre)};
}
function alertasSanitarias(g){
  const out=[];
  for(const c of g.tiles)if(PARCEL.includes(c.type)){
    const d=diagnosticoSanitario(g,c);
    if(d.alertas.length)out.push({x:c.x,y:c.y,tipo:c.type,dominante:d.dominante,nivel:d.nivel,labor:d.labor,mensaje:d.mensaje});
  }
  return out;
}
function inspectTile(g,x,y){
  const c=tileAt(g,x,y);
  let edu=""; const diag=diagnosticoSanitario(g,c);
  if(c.terrain!=="normal")edu=educationFor(null,c,g);
  else if(PARCEL.includes(c.type)&&(diag.alertas.length||diag.nivel==="vigilar"))edu="Dominante: "+diag.dominante+" ("+diag.nivel+"). "+diag.mensaje;
  else if(c.type==="platano"||c.type==="cafeplatano")edu=educationFor(c.type,c,g)+" Sanidad: "+diag.dominante+" "+diag.nivel+".";
  else if(c.type==="cafe")edu=(c.age<P.cafe_edad_primera_cosecha?"Café joven: aún sin cosecha; primera hacia los 18 meses, plena hacia los 36.":(c.age>=P.zoqueo_edad_renovacion?"Cafetal adulto: ya se puede evaluar zoqueo para renovarlo.":"Café en producción: vigila broca/roya y cosecha en abr–may y oct–nov."))+" Sanidad: "+diag.dominante+" "+diag.nivel+".";
  else if(c.slope>P.pendiente_maxima_siembra)edu=educationFor(null,c,g);
  else if(!c.owned)edu=educationFor("comprar",c,g);
  else edu="Aptitud café "+c.aptCafe+"/100 y plátano "+c.aptPlatano+"/100: siembra donde el terreno ayuda.";
  return{ok:true,tile:c,edu,msg:edu,diagnostico:diag};
}
function aptitudeFor(altitude,slope,crop){
  const range=crop==="platano"?[0,1600]:[1200,1800];
  let a=altitude>=range[0]&&altitude<=range[1]?100:Math.max(25,100-Math.min(Math.abs(altitude-range[0]),Math.abs(altitude-range[1]))/8);
  if(slope>35)a-=Math.min(35,(slope-35)*1.2);
  return Math.max(10,Math.round(a));
}
function layerValue(g,c,layer){
  if(layer==="suelo")return Math.round(c.soil||0);
  if(layer==="humedad")return Math.round(c.moisture??50);
  if(layer==="aptitud")return Math.max(c.aptCafe||0,c.aptPlatano||0);
  if(layer==="tierra"){if(c.terrain!=="normal")return null;const lv=landValue(g,c);return Math.max(0,Math.min(100,Math.round((lv.precio-450)/24)));}
  if(layer==="sanidad"){
    if(!PARCEL.includes(c.type))return null; // sin lote: sin presión de cultivo, no pintar "sano"
    let presion=0;
    if(["cafe","cafeplatano"].includes(c.type))presion+=Math.min(45,(c.broca||0)*2.2)+Math.min(35,(c.roya||0)*1.1);
    if(["platano","cafeplatano"].includes(c.type))presion+=Math.min(35,(c.sigatoka||0)*0.9)+Math.min(25,(c.picudo||0)*0.7)+(c.moko?45:0)+Math.max(0,5-(c.hojas??9))*6;
    return Math.max(0,Math.min(100,Math.round(100-presion)));
  }
  return 0;
}
function cycleLayer(current,dir){let i=LAYERS.indexOf(current);if(i<0)i=0;return LAYERS[(i+(dir||1)+LAYERS.length)%LAYERS.length];}
function normalizeGame(g){
  if(!g||!Array.isArray(g.tiles))return newGame();
  g.tiles.forEach((c,i)=>{c.x=c.x??i%W;c.y=c.y??Math.floor(i/W);c.terrain=c.terrain||"normal";c.slope=c.slope??15;c.altitude=c.altitude??1500;c.ph=c.ph??5.2;c.moisture=c.moisture??50;c.aptCafe=c.aptCafe??aptitudeFor(c.altitude,c.slope,"cafe");c.aptPlatano=c.aptPlatano??aptitudeFor(c.altitude,c.slope,"platano");c.trap=!!c.trap;c.pruned=c.pruned||0;c.owned=c.owned??(c.x>=2&&c.x<=11&&c.y>=3&&c.y<=6);});
  return ensureProgress(g);
}
const MESES = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
const LLUVIA_BASE = [90,110,160,210,200,130,80,90,170,230,210,140]; // mm/mes aprox. zona cafetera
function rnd(seed){ let s=seed>>>0; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
function newGame(seed){
  const r = rnd(seed||20261213);
  const tiles=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const ridge=Math.pow(Math.abs(x-6.5)/6.5,2)*420+Math.pow(Math.abs(y-4.5)/4.5,2)*260;
    const altitude=Math.round(900+x*30+(H-y)*20+ridge*0.75+(r()-0.5)*130); // valle central -> montañas bordes, ~1050-2150 m
    const slope=Math.max(2,Math.min(62,Math.round(4+Math.abs(x-6.5)*3.2+Math.abs(y-4.5)*2.6+ridge/38+r()*10)));
    tiles.push({x,y,type:"vacio",terrain:"normal",owned:(x>=2&&x<=11&&y>=3&&y<=6),altitude,slope,ph:+(4.6+r()*1.4).toFixed(1),moisture:35+Math.round(r()*45),
      aptCafe:aptitudeFor(altitude,slope,"cafe"),aptPlatano:aptitudeFor(altitude,slope,"platano"),trap:false,pruned:0,
      soil:45+Math.round(r()*35),age:0,health:80,broca:1+Math.round(r()*6),roya:2+Math.round(r()*8),sigatoka:2+Math.round(r()*8),picudo:1+Math.round(r()*5),moko:false,mokoRiesgo:0,deshojado:0,hojas:9,repase:0,boost:0,fert:0});
  }
  const g={money:CAPITAL_INICIAL,debt:0,month:0,year:1,price:Math.round(P.precio_carga_nov2025/1000),rain:120,workers:6,pop:6,
    cargasTotal:0,ingresosTotal:0,flujo:null,flujoAcum:{ingresoCafe:0,ingresoPlatano:0,jornales:0,recoleccion:0,mantenimiento:0,labores:0,abonos:0,interes:0,abonoDeuda:0,construccion:0},pendientes:{labores:0,abonos:0,construccion:0,abonoDeuda:0,creditoRecibido:0},tiles,log:["Bienvenido: capital inicial cómodo $50.000 y cupo de crédito $60.000 (1,5%/mes) desde el inicio; terreno 0,08 ha (~400 árboles) y vivero con 400 colinos. Compra tierra e infraestructura sin asfixia."],
    over:null,seed:seed||20261213,harvests:0,clima:{fase:"neutro",meses:12,ciclo:0},climaActual:{fase:"neutro",lluvia:120,sol:"nublado",tempDelta:0},vivero:{cafe:400,platano:120,calidad:72},areaInicialHa:P.area_inicial_ha,tierraCompradaHa:0,spacing:defaultSpacing(),speed:"pausa",speedAccum:0,stats:{platanoBuilt:0,cafeBuilt:0,culturalActions:0,sombraProteccion:0},missionsClaimed:[],conceptos:{xp:0,resueltos:[],intentos:{},racha:0,mejorRacha:0}};
  // arranque jugable: camino central + casa + bodega + 2 parcelas
  const put=(x,y,t,age)=>{const c=tileAt(g,x,y);c.type=t;c.age=age||12;};
  for(let x=2;x<12;x++)put(x,5,"camino");
  put(3,4,"casa");put(4,4,"bodega");put(6,4,"cafe",36);put(7,4,"cafeplatano",36);put(8,4,"platano",14); [6,7,8].forEach(x=>tileAt(g,x,4).spacing="estandar"); // arranque con cultivo adulto: café nuevo tarda 18 meses (datos)
  // quebrada diagonal y bosque protector: no construibles, semilla reproducible
  [[0,9],[1,8],[2,8],[3,7],[4,7],[5,6],[9,2],[10,1],[11,1],[12,0]].forEach(([x,y])=>{const c=tileAt(g,x,y);if(c.type==="vacio"){c.terrain="quebrada";c.moisture=95;c.soil=Math.min(100,c.soil+10);}});
  [[0,0],[1,0],[0,1],[12,9],[13,9],[13,8],[13,0]].forEach(([x,y])=>{const c=tileAt(g,x,y);if(c.type==="vacio"){c.terrain="bosque";c.moisture=Math.max(c.moisture,75);c.soil=Math.min(100,c.soil+15);}});
  g.pop=capacity(g); g.workers=Math.min(capacity(g),laborNeeded(g)); // HUD: necesarios/capacidad desde el arranque
  return g;
}
function tileAt(g,x,y){ return g.tiles[y*W+x]; }
function count(g,t){ return g.tiles.filter(c=>c.type===t).length; }
function capacity(g){ return 6 + count(g,"casa")*4; }
function laborNeeded(g){
  return +g.tiles.reduce((s,c)=>{
    if(PARCEL.includes(c.type)){const sp=tileSpacing(c);return s+(sp?sp.labor:1);}
    return s+({beneficio:2,vivero:1,bodega:1}[c.type]||0);
  },0).toFixed(2);
}
function nearType(g,c,type){
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
    const x=c.x+dx,y=c.y+dy; if(x>=0&&y>=0&&x<W&&y<H&&tileAt(g,x,y).type===type)return true;
  } return false;
}
function nearRoad(g,c){
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
    const x=c.x+dx,y=c.y+dy; if(x>=0&&y>=0&&x<W&&y<H&&tileAt(g,x,y).type==="camino")return true;
  } return false;
}
function buildRaw(g,x,y,tool,spacingId){
  if(g.over) return {ok:false,msg:"Partida terminada."};
  const c=tileAt(g,x,y), t=TOOLS[tool]; if(!t)return{ok:false,msg:"Herramienta inválida."};
  if(ACTIONS.includes(tool)){
    if(!PARCEL.includes(c.type))return{ok:false,msg:"Aplica eso sobre una parcela (café/plátano/asocio)."};
    if(g.money<t.cost)return{ok:false,msg:"Sin presupuesto."};
    g.money-=t.cost;
    if(tool==="humicos"){c.soil=Math.min(100,c.soil+6);c.boost=Math.min(20,c.boost+5);} // efecto modesto: evidencia moderada en vivero, cero contra sigatoka (datos)
    if(tool==="fertilizar"){c.fert=3;} // nutre el ciclo; no destruye suelo (la materia orgánica la reponen sombra/plátano/húmicos)
    if(tool==="broca"){
      if(!["cafe","cafeplatano"].includes(c.type)){g.money+=t.cost;return{ok:false,msg:"Control broca solo en café/asocio: es re-recolección/repase de frutos."};}
      c.broca=+(c.broca*0.45).toFixed(1);c.repase=2; // baja fuerte, no elimina: quedan frutos y presión vecina
    }
    if(tool==="roya"){
      if(!["cafe","cafeplatano"].includes(c.type)){g.money+=t.cost;return{ok:false,msg:"Control roya solo en café/asocio: no cura sigatoka del plátano."};}
      c.roya=+(c.roya*0.55).toFixed(1); // manejo roya café; sigatoka intacta
    }
    if(tool==="zoqueo"){
      if(!["cafe","cafeplatano"].includes(c.type)||c.age<P.zoqueo_edad_renovacion){g.money+=t.cost;return{ok:false,msg:"Zoqueo solo en cafetal adulto de "+P.zoqueo_edad_renovacion+"+ meses."};}
      c.age=0;c.health=92;c.broca=1;c.roya=2;c.boost=8;c.pruned=0;c.repase=0;
    }
    if(tool==="poda"){
      if(!["cafe","cafeplatano"].includes(c.type)){g.money+=t.cost;return{ok:false,msg:"Poda solo en café/asocio."};}
      c.pruned=6;c.roya=Math.max(0,+(c.roya-4).toFixed(1));c.health=Math.min(100,c.health+8);
    }
    if(tool==="deshoje"){
      if(!["platano","cafeplatano"].includes(c.type)){g.money+=t.cost;return{ok:false,msg:"Deshoje solo en plátano/asocio."};}
      if((c.hojas??9)<=5){g.money+=t.cost;return{ok:false,msg:"No deshojar más: quedan "+c.hojas+" hojas y el racimo necesita ≥5 a cosecha."};}
      c.sigatoka=Math.max(0,+(c.sigatoka-14).toFixed(1));c.deshojado=3;c.hojas=Math.max(8,Math.min(9,c.hojas??9));c.health=Math.min(100,c.health+8);
      // picudo/moko intactos: son de cormo/rizoma, el deshoje no los cura
    }
    if(tool==="trampa"){
      if(c.trap){g.money+=t.cost;return{ok:false,msg:"Esa parcela ya tiene trampa sanitaria."};}
      c.trap=true;
      if(["cafe","cafeplatano"].includes(c.type))c.broca=Math.max(0,+(c.broca-2).toFixed(1));
      if(["platano","cafeplatano"].includes(c.type))c.picudo=Math.max(0,+((c.picudo||0)-2).toFixed(1));
    }
    if(tool==="encalado"){
      if(c.ph>=P.ph_objetivo_cafe){g.money+=t.cost;return{ok:false,msg:"pH "+c.ph+" ya está en el objetivo; no encalar a ciegas."};}
      c.ph=+(Math.min(P.ph_objetivo_cafe,c.ph+P.encalado_efecto_ph)).toFixed(1);c.soil=Math.min(100,c.soil+3);
    }
    c.health=Math.min(100,c.health+6);
    return{ok:true,msg:t.name+" aplicado en ("+x+","+y+")."};
  }
  if(tool==="comprar")return buyLand(g,x,y);
  if(c.terrain&&c.terrain!=="normal")return{ok:false,msg:(c.terrain==="quebrada"?"Quebrada":"Bosque protector")+" no construible: se protege el agua y el suelo."};
  let compraMsg="";
  if(!c.owned&&tool!=="demoler"){
    const compra=buyLand(g,x,y); if(!compra.ok)return compra; compraMsg=compra.msg+" ";
    // buyLand ya registró en pendientes; build() sumará solo la construcción por diferencia posterior
  }
  if(tool==="demoler"){ if(c.type==="vacio")return{ok:false,msg:"Ya está vacío."}; c.type="vacio";c.age=0;c.spacing=null;c.trap=false;c.pruned=0;c.moko=false;c.mokoRiesgo=0;c.picudo=0;c.deshojado=0;c.hojas=9;c.repase=0;return{ok:true,msg:"Demolido."}; }
  if(c.type!=="vacio")return{ok:false,msg:"Casilla ocupada por "+c.type+"."};
  if(c.slope>P.pendiente_maxima_siembra&&!["camino","sombra","cerca"].includes(tool))return{ok:false,msg:"Pendiente "+c.slope+"% demasiado fuerte para "+t.name+"; deja sombra/protección."};
  const sp=PARCEL.includes(tool)?spacingFor(tool,spacingId||g.spacing[tool]||"estandar"):null;
  if(PARCEL.includes(tool)&&!sp)return{ok:false,msg:"Distancia inválida: usa amplia, estandar o densa."};
  let cost=t.cost; if(sp)cost=Math.round(cost*sp.costFactor); if(PARCEL.includes(tool)&&count(g,"vivero")>0)cost=Math.round(cost*0.85);
  if(g.money<cost)return{ok:false,msg:"Sin presupuesto: cuesta $"+cost+". Pide crédito (botón Crédito)."};
  g.money-=cost; c.type=tool; c.age=0; if(sp)c.spacing=sp.id; const material=nurseryConsume(g,tool,sp?sp.id:undefined); if(PARCEL.includes(tool)){c.health=Math.round(82+10*material.ratio*(g.vivero.calidad/100));c.materialPropio=Math.round(material.ratio*100);c.boost=Math.round(6*material.ratio);c.broca=2;c.roya=3;c.sigatoka=3;c.picudo=2;c.moko=false;c.mokoRiesgo=0;c.deshojado=0;c.hojas=9;c.repase=0;c.fert=0;c.boost=0;}
  g.pop=capacity(g);
  const apt=tool==="platano"?c.aptPlatano:["cafe","cafeplatano"].includes(tool)?c.aptCafe:null;
  c.etapa=stageForAge(c); if(tool==="vivero")g.vivero.calidad=Math.min(95,g.vivero.calidad+5);
  return{ok:true,msg:compraMsg+t.name+" construido en ("+x+","+y+") por $"+cost+(sp?" · distancia "+sp.label+" ("+sp.distancia+") · "+plantsOnTile(c)+" plantas/casilla":"")+(PARCEL.includes(tool)?" · material vivero "+c.materialPropio+"% · etapa "+c.etapa:"")+(apt!==null?" · aptitud "+apt+"/100 · "+c.altitude+" m · pendiente "+c.slope+"%":"")+"."};
}

function build(g,x,y,tool,spacingId){
  ensureProgress(g);
  const c=tileAt(g,x,y);
  const dineroAntesBuild=g.money;
  const r=buildRaw(g,x,y,tool,spacingId);
  if(r.ok&&g.money<dineroAntesBuild){
    const pagado=Math.max(0,dineroAntesBuild-g.money-(g._landPaidThisBuild||0));
    if(["fertilizar","humicos","encalado"].includes(tool))g.pendientes.abonos+=pagado;
    else if(ACTIONS.includes(tool))g.pendientes.labores+=pagado;
    else if(tool!=="demoler")g.pendientes.construccion+=pagado;
  }
  g._landPaidThisBuild=0;
  const edu=educationFor(tool,c,g);
  if(r.ok){
    if(tool==="platano"||tool==="cafeplatano")g.stats.platanoBuilt++;
    if(tool==="cafe"||tool==="cafeplatano")g.stats.cafeBuilt++;
    if(CULTURAL_ACTIONS.includes(tool))g.stats.culturalActions++;
    if(tool==="sombra"){
      const protege=c.slope>35||g.tiles.some(o=>(o.terrain==="quebrada"||o.terrain==="bosque")&&Math.abs(o.x-c.x)+Math.abs(o.y-c.y)<=1);
      if(protege)g.stats.sombraProteccion++;
    }
    const claimed=claimMissions(g);
    if(claimed.length)r.msg+=" 🏅 "+claimed.map(m=>m.label+" (+$"+m.reward+")").join(" · ");
  }
  if(edu)r.edu=edu;
  return r;
}
function creditInfo(g){
  ensureProgress(g);
  return {capitalInicial:CAPITAL_INICIAL,cupo:CUPO_CREDITO,deuda:g.debt,disponible:Math.max(0,CUPO_CREDITO-g.debt),interesMes:P.interes_credito,
    msg:"Capital inicial $"+CAPITAL_INICIAL+" · cupo de crédito $"+CUPO_CREDITO+" al "+String(P.interes_credito).replace(".",",")+"%/mes · disponible $"+Math.max(0,CUPO_CREDITO-g.debt)+" · deuda $"+g.debt+"."};
}
function loan(g,amount){
  ensureProgress(g);
  amount=amount||10000;
  if(!(amount>0))return{ok:false,msg:"Monto de crédito inválido."};
  if(g.debt+amount>CUPO_CREDITO)return{ok:false,msg:"Banco: cupo máximo $"+CUPO_CREDITO+" de deuda; disponible $"+Math.max(0,CUPO_CREDITO-g.debt)+"."};
  g.debt+=amount; g.money+=amount; g.pendientes.creditoRecibido+=amount;
  return{ok:true,msg:"Crédito +$"+amount+" (interés 1,5%/mes) · deuda $"+g.debt+" · cupo disponible $"+(CUPO_CREDITO-g.debt)+"."};
}
function payDebt(g,amount){
  amount=Math.min(amount||5000,g.debt,g.money); if(amount<=0)return{ok:false,msg:"Nada que abonar."};
  ensureProgress(g); g.debt-=amount; g.money-=amount; g.pendientes.abonoDeuda+=amount; return{ok:true,msg:"Abonaste $"+amount+" a la deuda."};
}
function advanceMonth(g){
  ensureProgress(g);
  if(g.over)return{ok:false,msg:"Partida terminada: "+g.over};
  const cajaAntes=g.money;
  const r=rnd(g.seed+g.year*100+g.month*7+Math.round(g.money));
  const mesIdx=g.month%12;
  const clima=climateStep(g,mesIdx,r); g.rain=clima.lluvia;
  g.price=Math.min(4200,Math.max(900,Math.round(g.price*(0.92+r()*0.18)))); // techo balance: evita explosión de precio
  const cosechaCafe=[3,4,9,10].includes(mesIdx); // abr,may,oct,nov
  const secano=g.rain<80, exceso=g.rain>260, nino=clima.fase==="nino", nina=clima.fase==="nina";
  const cap=capacity(g), need=laborNeeded(g);
  const laborFactor=need===0?1:Math.min(1,cap/Math.max(1,need));
  const beneficio=count(g,"beneficio")>0, bodega=count(g,"bodega")>0, riegoN=count(g,"riego"), tanqueN=count(g,"tanque");
  let ingresoCafe=0,ingresoPlatano=0,cargas=0,recoleccion=0; const eventos=[];
  for(const c of g.tiles){
    if(c.type!=="vacio")c.age++; c.etapa=stageForAge(c);
    if(!PARCEL.includes(c.type))continue;
    // suelo y sanidad
    const sombraCerca=g.tiles.some(o=>o.type==="sombra"&&Math.abs(o.x-c.x)+Math.abs(o.y-c.y)<=1);
    if(c.type==="platano"||sombraCerca)c.soil=Math.min(100,c.soil+0.6);
    else if(c.type==="cafeplatano")c.soil=Math.min(100,c.soil+(c.fert>0?0.6:0.1)-Math.max(0,(tileSpacing(c).competencia-1))*0.25); // asocio sin nutrición (potasio) apenas repone suelo; denso compite más
    else c.soil=Math.max(0,c.soil-(c.fert>0?0.05:0.18)); // café solo agota suelo si no se nutre ni hay sombra
    const humedad=g.rain/200;
    const aguaCerca=g.tiles.some(o=>(o.terrain==="quebrada"||o.terrain==="bosque")&&Math.abs(o.x-c.x)+Math.abs(o.y-c.y)<=1);
    const tanqueCerca=nearType(g,c,"tanque"), cercaCerca=nearType(g,c,"cerca"); // props v0.6.0: efecto balance de juego
    c.moisture=Math.max(5,Math.min(100,Math.round(g.rain/2.6+(aguaCerca?18:0)+(riegoN>0?12:0)+(tanqueCerca?10:0)-Math.max(0,c.slope-30)*0.35)));
    const esCafe=["cafe","cafeplatano"].includes(c.type), esPlatano=["platano","cafeplatano"].includes(c.type);
    if(esCafe){
      if(c.trap)c.broca=Math.max(0,+(c.broca-1.2).toFixed(1));
      if(c.repase>0){c.repase--;c.broca=Math.max(0,+(c.broca-0.8).toFixed(1));}
      if(c.pruned>0){c.pruned--;c.roya=Math.max(0,+(c.roya-0.8).toFixed(1));}
      // broca: sube con frutos/cosecha y humedad; baja fuera de cosecha con repase/trampa
      c.broca=Math.max(0,Math.min(40,+(c.broca+((cosechaCafe&&c.age>=P.cafe_edad_primera_cosecha?1.1:-0.5)+(humedad>1?0.4:-0.2))*tileSpacing(c).sanidad*(cercaCerca?0.85:1)).toFixed(1))); // cerca vecina: menos presión (balance)
      // roya: humedad/lluvia la empuja; sombra moderada, poda y nutrición la moderan
      c.roya=Math.max(0,Math.min(60,+(c.roya+(((nina?1.2:0)+(humedad>1?2.4:humedad>0.6?0.6:-1.4))*tileSpacing(c).sanidad)-(sombraCerca?0.9:0)-(c.fert>0?0.5:0)+(c.age>=60?0.4:0)).toFixed(1)));
    }
    if(esPlatano){
      if(c.deshojado>0)c.deshojado--;
      if(c.trap)c.picudo=Math.max(0,+((c.picudo??2)-1.1).toFixed(1));
      c.sigatoka=Math.max(0,Math.min(60,+((c.sigatoka??3)+(((nina?1.1:0)+(humedad>1?2.1:humedad>0.6?0.5:-1.1))*tileSpacing(c).sanidad)-(c.deshojado>0?1.6:0)).toFixed(1)));
      c.picudo=Math.max(0,Math.min(50,+((c.picudo??2)+((secano?0.5:0.25)+(c.age>24?0.2:0))*tileSpacing(c).sanidad*(cercaCerca?0.85:1)).toFixed(1))); // deshoje no baja picudo; denso presiona más
      // hojas: la planta emite; sigatoka alta quema follaje. Objetivo 8-9 floración, >=5 cosecha.
      c.hojas=Math.max(3,Math.min(11,+(((c.hojas??9)+(c.sigatoka>28?-0.7:c.sigatoka>18?-0.3:0.25))).toFixed(1)));
      // moko: riesgo solo con sanidad muy mala y humedad alta; manejo = erradicar, no deshojar
      if(!c.moko&&c.sigatoka>35&&c.picudo>25&&c.moisture>80){c.mokoRiesgo=(c.mokoRiesgo||0)+1;if(c.mokoRiesgo>=3){c.moko=true;eventos.push("⚠️ Moko en parcela ("+c.x+","+c.y+"): erradica esa mata (demoler) y no muevas material enfermo.");}}
      else if(c.mokoRiesgo>0)c.mokoRiesgo--;
    }
    c.health=Math.max(5,Math.min(100,Math.round(40+c.soil*0.4
      -(esCafe?c.roya*0.6+c.broca*1.2:0)
      -(esPlatano?(c.sigatoka||0)*0.3+(c.picudo||0)*0.25+(c.moko?25:0)+Math.max(0,8-(c.hojas??9))*2:0)
      +c.boost+(c.fert>0?8:0))));
    if(c.fert>0)c.fert--; if(c.boost>0)c.boost=Math.max(0,c.boost-2);
    c.nutricion=Math.max(0,Math.min(100,Math.round(c.soil*0.7+(c.fert>0?30:0))));
    if(nina&&c.slope>45){c.soil=Math.max(0,c.soil-1.2);c.health=Math.max(5,c.health-2);eventos.push("🌧️ La Niña en ladera ("+c.x+","+c.y+"): erosión, protege con sombra/camino.");}
    const aptitud=(c.type==="platano"?c.aptPlatano:c.aptCafe)/100;
    const altCafe=altitudeFactor(c.altitude,"cafe"), altPlatano=altitudeFactor(c.altitude,"platano");
    const phFactor=Math.max(0.55,1-Math.abs((c.ph??5.2)-P.ph_objetivo_cafe)*0.18);
    const humedadFactor=c.moisture<30?0.72:c.moisture>90?0.88:1;
    const base=Math.min(1.12,c.soil/60)*Math.min(1.1,c.health/80)*laborFactor*(nearRoad(g,c)?1.1:0.85)*(0.7+0.3*aptitud)*phFactor*humedadFactor;
    // plátano: t/ha de los libros x 0,1 ha / 12 meses, precio balance $1,2/kg (dinero juego = miles COP)
    if(c.age>=9&&(c.type==="platano"||c.type==="cafeplatano")){
      const tHa=c.type==="platano"?P.platano_rendimiento_mono:4.7; // mono 6,6 t/ha; asocio 4,5-4,9 t/ha/ciclo La Catalina
      const rampaPlatano=Math.min(1,(c.age-8)/4); // 9 meses 25% → 12 meses 100%
      const hojasFactor=(c.hojas??9)>=8?1:(c.hojas??9)>=5?0.78:0.5; // 8-9 hojas floración, >=5 cosecha
      const sanitarioPlatano=Math.max(0.3,1-(c.sigatoka||0)/160-(c.picudo||0)/220-(c.moko?0.55:0))*hojasFactor;
      let ing=tHa*1000*P.parcela_ha/12*1.9*base*altPlatano*rampaPlatano*sanitarioPlatano*tileSpacing(c).yieldPlatano*(secano&&riegoN===0?(tanqueN>0?(nino?0.55:0.72):(nino?0.38:0.55)):1); // tanque amortigua el mes seco (balance); precio plátano $1,9/kg
      ingresoPlatano+=ing;
    }
    // café: cargas/ha/año de El Agrado x 0,1 ha, repartidas en 4 meses de cosecha; edad 18-36 rampa
    const edadFactor=c.age<P.cafe_edad_primera_cosecha?0:Math.min(1,0.35+0.65*(c.age-P.cafe_edad_primera_cosecha)/(P.cafe_edad_plena-P.cafe_edad_primera_cosecha));
    if(edadFactor>0&&cosechaCafe&&(c.type==="cafe"||c.type==="cafeplatano")){
      const sanitarioCafe=Math.max(0.45,1-c.broca/220-c.roya/280); // broca/roya castigan cosecha además de salud
      let cg=P.cafe_cargas_ha_ano*P.parcela_ha/4*edadFactor*base*altCafe*sanitarioCafe*tileSpacing(c).yieldCafe*(secano&&riegoN===0?(tanqueN>0?(nino?0.65:0.75):(nino?0.48:0.6)):1)*(exceso?0.85:1);
      if(c.type==="cafeplatano"){const sp=tileSpacing(c);cg*=(c.fert>0?(sp.penalCafeFert??0.75):(sp.penalCafeSin??0.72));} // estándar La Catalina 0,75/0,72; barreras menos competencia, denso más
      if(!bodega)cg*=0.9; // sin bodega: 10% pérdida poscosecha (balance)
      cargas+=cg;
      ingresoCafe+=cg*g.price*(beneficio?1.35:1); // beneficio +35% valor; precio carga real escalado /1000
      recoleccion+=cg*P.factor_cereza_pergamino*P.carga_kg*(P.destajo_cereza/1000); // destajo $822/kg cereza escalado
    }
  }
  if(count(g,"vivero")>0){g.vivero.cafe=Math.min(2000,g.vivero.cafe+140*count(g,"vivero"));g.vivero.platano=Math.min(800,g.vivero.platano+50*count(g,"vivero"));g.vivero.calidad=Math.min(95,g.vivero.calidad+1);}
  if(nino)eventos.push("☀️ El Niño: "+g.rain+" mm, +1,5 °C; plátano sin riego sufre primero.");
  if(nina)eventos.push("🌧️ La Niña: "+g.rain+" mm; roya/sigatoka y laderas bajo presión.");
  if(cargas>0){g.harvests++;g.cargasTotal+=cargas;}
  // Paso 2: flujo de caja transparente, cada rubro separado
  const jornales=Math.round(need*38); // jornales según distancia: denso exige más mano de obra
  const mantenimiento=count(g,"camino")*4 + count(g,"beneficio")*120 + count(g,"bodega")*40 + count(g,"vivero")*50 + tanqueN*25 + count(g,"cerca")*10;
  const interes=Math.round(g.debt*(P.interes_credito/100)); // 1,5%/mes, parámetro balance de juego
  ingresoCafe=Math.round(ingresoCafe); ingresoPlatano=Math.round(ingresoPlatano);
  recoleccion=Math.round(recoleccion);
  const ingresos=ingresoCafe+ingresoPlatano;
  const egresos=jornales+recoleccion+mantenimiento+interes;
  const gastos=egresos;
  g.money+=ingresos-egresos; g.ingresosTotal+=ingresos; g.pop=cap; g.workers=Math.min(cap,need);
  const pend={...g.pendientes};
  const neto=ingresos-egresos;
  let explicacion;
  if(neto>=0)explicacion="La caja subió este mes: los ingresos cubrieron jornales, recolección, mantenimiento e interés.";
  else{
    const rubros=[["jornales",jornales],["recolección",recoleccion],["mantenimiento",mantenimiento],["interés del crédito",interes]].sort((a,b)=>b[1]-a[1]);
    explicacion="La caja bajó sobre todo por "+rubros[0][0]+" ($"+rubros[0][1]+")"+
      (ingresoCafe===0&&!cosechaCafe?"; este mes no hay cosecha de café (abr–may y oct–nov), el plátano es el puente de caja.":"; revisa si el ingreso de café/plátano alcanza para ese gasto fijo.");
    if(pend.labores+pend.abonos+pend.construccion>0)explicacion+=" Además ya pagaste labores/abonos/construcción entre meses (ver desglose).";
  }
  g.flujo={mes:MESES[mesIdx],ano:g.year,ingresoCafe,ingresoPlatano,ingresos,jornales,recoleccion,mantenimiento,interes,
    labores:pend.labores,abonos:pend.abonos,construccion:pend.construccion,abonoDeuda:pend.abonoDeuda,creditoRecibido:pend.creditoRecibido,
    egresos,neto,cajaAntes,cajaDespues:g.money,deuda:g.debt,cargas:+cargas.toFixed(2),explicacion};
  for(const k of Object.keys(g.flujoAcum))if(Number.isFinite(g.flujo[k]))g.flujoAcum[k]+=g.flujo[k];
  g.pendientes={labores:0,abonos:0,construccion:0,abonoDeuda:0,creditoRecibido:0};
  const alertas=alertasSanitarias(g);
  if(alertas.length)eventos.push("🩺 Alertas sanitarias ("+alertas.length+"): "+alertas.slice(0,3).map(a=>a.dominante+" en ("+a.x+","+a.y+") → "+a.labor).join("; ")+(alertas.length>3?"…":""));
  if(secano)eventos.push("Mes seco ("+g.rain+" mm): sin riego, el rendimiento cae.");
  if(exceso)eventos.push("Exceso de lluvia ("+g.rain+" mm): presión de roya.");
  if(cosechaCafe&&cargas>0)eventos.push("Cosecha de café: "+cargas.toFixed(1)+" cargas vendidas.");
  if(laborFactor<1)eventos.push("Falta mano de obra: construye casas ("+need+" jornales vs "+cap+" disponibles).");
  if(interes>0)eventos.push("Interés del crédito: $"+interes+".");
  const resumen=MESES[mesIdx]+" año "+g.year+" · clima "+clima.fase+" ("+clima.sol+"): lluvia "+g.rain+" mm, precio café $"+g.price+
    ", ingresos café $"+ingresoCafe+" + plátano $"+ingresoPlatano+", egresos $"+egresos+
    " (jornales $"+jornales+", recolección $"+recoleccion+", mantenimiento $"+mantenimiento+", interés $"+interes+")"+
    ", neto $"+neto+", caja $"+g.money+", deuda $"+g.debt+". "+explicacion;
  g.log.unshift(resumen); eventos.forEach(e=>g.log.unshift("• "+e));
  g.log=g.log.slice(0,30);
  g.month++; if(g.month%12===0)g.year++;
  // victoria / derrota
  const soilAvg=avgSoil(g);
  if(g.money<-2000||g.debt>=CUPO_CREDITO&&g.money<0){g.over="derrota: quiebra. La vereda quedó endeudada.";}
  else if(g.cargasTotal>=25&&g.money>=META_CAJA&&soilAvg>=55){g.over="victoria: vereda próspera, 25+ cargas, caja sana y suelo vivo.";}
  else if(g.year>6){g.over=(g.money>0&&g.cargasTotal>=30)?"victoria: fin del mandato con finca viable.":"derrota: fin del mandato sin cumplir metas.";}
  claimMissions(g);
  if(g.over)g.log.unshift("🏁 "+g.over);
  return{ok:true,msg:resumen,ingresos,ingresoCafe,ingresoPlatano,gastos,egresos,cargas,eventos,flujo:g.flujo};
}
function avgSoil(g){const p=g.tiles.filter(c=>PARCEL.includes(c.type));return p.length?Math.round(p.reduce((s,c)=>s+c.soil,0)/p.length):0;}
/* ---------- v0.4.3 Paso 7: HUD coherente, fuente única ---------- */
function fmtHa(v){return (+v).toFixed(2).replace(".",",");}
function plantasSembradas(g){ensureProgress(g);return g.tiles.reduce((s,c)=>s+plantsOnTile(c),0);}
function hudSummary(g){
  ensureProgress(g);
  const areaPropia=ownedAreaHa(g), equiv=treeCapacity(g);
  const nec=laborNeeded(g), cap=capacity(g);
  return {
    areaInicialHa:+g.areaInicialHa, areaCompradaHa:+g.tierraCompradaHa, areaPropiaHa:areaPropia,
    equivalenteCafe:equiv, // areaPropia x cafe_densidad (5000/ha): 0,08 ha = 400
    plantasSembradas:plantasSembradas(g),
    parcelas:g.tiles.filter(c=>PARCEL.includes(c.type)).length,
    colinos:{cafe:g.vivero.cafe,platano:g.vivero.platano,total:g.vivero.cafe+g.vivero.platano,calidad:g.vivero.calidad},
    trabajadores:{necesarios:nec,capacidad:cap,libres:Math.max(0,+(cap-nec).toFixed(2)),deficit:Math.max(0,+(nec-cap).toFixed(2))},
    clima:{fase:g.climaActual.fase,sol:g.climaActual.sol,lluvia:g.rain},
    texto:"Tierra propia "+fmtHa(areaPropia)+" ha (inicial "+fmtHa(g.areaInicialHa)+" + comprada "+fmtHa(g.tierraCompradaHa)+
      ") ≈ "+equiv+" árboles de café a "+P.cafe_densidad+"/ha · sembradas "+plantasSembradas(g)+" plantas en "+
      g.tiles.filter(c=>PARCEL.includes(c.type)).length+" lotes · vivero "+g.vivero.cafe+" colinos café + "+g.vivero.platano+
      " plátano (calidad "+g.vivero.calidad+"/100) · trabajadores "+nec+" necesarios / "+cap+" de capacidad"
  };
}
function tileInfoText(g,x,y){
  ensureProgress(g); const c=tileAt(g,x,y);
  const lv=landValue(g,c);const base="Cursor ("+x+","+y+"): "+lv.texto+" · "+c.altitude+" m s. n. m. · pendiente "+c.slope+"% · pH "+c.ph+
    " · humedad "+Math.round(c.moisture)+" · aptitud café "+c.aptCafe+" / plátano "+c.aptPlatano+" · suelo "+Math.round(c.soil);
  if(c.terrain==="quebrada"||c.terrain==="bosque")
    return base+" · "+c.terrain+" protector, sin lote: no se compra ni se construye; sin presión de plagas de cultivo.";
  if(!PARCEL.includes(c.type))
    return base+" · "+(c.type==="vacio"?(c.owned?"casilla propia sin sembrar":"tierra no propia, comprarla cuesta $"+landPrice(g,c)+" (0,1 ha)"):TOOLS[c.type].name)+
      " · sin lote: broca/roya/sigatoka/picudo no aplican aquí.";
  const esCafe=["cafe","cafeplatano"].includes(c.type), esPlatano=["platano","cafeplatano"].includes(c.type);
  let t=base+" · "+TOOLS[c.type].name+" "+stageForAge(c)+", edad "+c.age+" meses · distancia "+tileSpacing(c).label+
    " · "+plantsOnTile(c)+" plantas · salud "+c.health+" · nutrición "+(c.nutricion??Math.round(c.soil));
  if(esCafe)t+=" · broca "+(+c.broca).toFixed(1)+"% (umbral "+P.broca_umbral_accion+"%) · roya "+(+c.roya).toFixed(1)+"% (umbral "+P.roya_umbral_accion+"%)";
  if(esPlatano)t+=" · sigatoka "+(+(c.sigatoka||0)).toFixed(1)+"% · picudo "+(+(c.picudo||0)).toFixed(1)+"% · hojas "+(c.hojas??9)+(c.moko?" · ⚠️ MOKO":"");
  if(c.trap)t+=" · trampa instalada";
  return t;
}
function rightStickAction(ax,ay,prev){
  // Stick derecho: flick horizontal = distancia de siembra; vertical = cámara.
  const p=prev||{x:0};
  if(Math.abs(ax)>0.75&&Math.abs(p.x)<=0.75)return{accion:"distancia",dir:ax>0?1:-1};
  if(Math.abs(ay)>0.35)return{accion:"camara",dy:ay};
  return{accion:null};
}

function objectives(g){
  return [
    {label:"Cosechar 25 cargas de café (18 cargas/ha/año, El Agrado)",now:Math.floor(g.cargasTotal),goal:25,done:g.cargasTotal>=25},
    {label:"Caja de $90.000 sin quebrar (capital inicial $50.000 + crédito $60.000)",now:g.money,goal:META_CAJA,done:g.money>=META_CAJA},
    {label:"Suelo promedio ≥55",now:avgSoil(g),goal:55,done:avgSoil(g)>=55},
    {label:"Sobrevivir 6 años de mandato",now:g.year,goal:6,done:g.year>6}
  ];
}

/* ---------- v0.4.2 Xbox/TV: mando, guardado y migración (lógica pura) ---------- */
const APP_VERSION="0.7.1";
const SAVE_VERSION=2, SAVE_KEY="simulacion-de-cultivos", SAVE_KEY_VIEJA="vereda-viva";
const PAD_MAP={0:"construir",1:"demoler-cerrar",2:"avanzar-mes",3:"capa",4:"herramienta-anterior",5:"herramienta-siguiente",
  6:"zoom-menos",7:"zoom-mas",8:"pausa",9:"velocidad",10:"comprar-hectarea",11:"distancia",
  12:"cursor-arriba",13:"cursor-abajo",14:"cursor-izquierda",15:"cursor-derecha",16:"panel-datos",17:"panel-datos"};
function padAction(i){return PAD_MAP[i]||null;}
const PAD_ACTIONS=["construir","demoler-cerrar","avanzar-mes","capa","herramienta-anterior","herramienta-siguiente","zoom-menos","zoom-mas","pausa","velocidad","comprar-hectarea","distancia","cursor-arriba","cursor-abajo","cursor-izquierda","cursor-derecha","panel-datos"];
function padMapCoverage(){const acciones=[...new Set(Object.values(PAD_MAP))];
  return{acciones,huerfanas:acciones.filter(a=>!PAD_ACTIONS.includes(a)),
    sinBoton:PAD_ACTIONS.filter(a=>!acciones.includes(a)),
    botones:Object.keys(PAD_MAP).map(Number).sort((a,b)=>a-b)};}
function saveToStorage(storage,g,ui){
  try{storage.setItem(SAVE_KEY,serializeGame(g,ui));
    return{ok:true,msg:"💾 Partida guardada en este equipo."};}
  catch(e){return{ok:false,error:String(e&&e.name||e||"error"),
    msg:"⚠️ No se pudo guardar la partida en este equipo (almacenamiento lleno, bloqueado o no disponible). La partida sigue en memoria: no cierres el juego o perderás el avance."};}}
function moveCursor(cursor,dx,dy){return{x:Math.max(0,Math.min(W-1,(cursor.x||0)+dx)),y:Math.max(0,Math.min(H-1,(cursor.y||0)+dy))};}
function cycleTool(tool,dir){const ks=Object.keys(TOOLS);let i=ks.indexOf(tool);if(i<0)i=0;return ks[(i+(dir||1)+ks.length)%ks.length];}
function defaultUI(){return{cursor:{x:6,y:3},tool:"cafe",layer:"normal",zoom:1,cam:defaultCamera(),panelDatos:false};}
function normalizeUI(ui){
  const d=defaultUI(),u=(ui&&typeof ui==="object")?ui:{};
  const cur=moveCursor({x:Number.isFinite(u.cursor&&u.cursor.x)?u.cursor.x:d.cursor.x,y:Number.isFinite(u.cursor&&u.cursor.y)?u.cursor.y:d.cursor.y},0,0);
  const cam=normalizeCamera(Object.assign({},u.cam||{},{zoom:Number.isFinite(u.zoom)?u.zoom:(u.cam&&u.cam.zoom)}));
  return{cursor:cur,tool:TOOLS[u.tool]?u.tool:d.tool,layer:LAYERS.includes(u.layer)?u.layer:d.layer,
    zoom:cam.zoom,cam,panelDatos:!!u.panelDatos};
}
function serializeGame(g,ui){
  ensureProgress(g);
  return JSON.stringify({version:SAVE_VERSION,savedAt:new Date().toISOString(),game:g,ui:normalizeUI(ui)});
}
function deserializeSave(raw){
  // Acepta: guardado v2 {version,game,ui}, partida plana v0/v1 y clave vieja vereda-viva.
  let data=raw;
  if(typeof raw==="string"){try{data=JSON.parse(raw);}catch(e){return{game:newGame(),ui:defaultUI(),migrated:false,error:"json-corrupto"};}}
  if(!data||typeof data!=="object")return{game:newGame(),ui:defaultUI(),migrated:false,error:"vacio"};
  if(data.game&&Array.isArray(data.game.tiles))
    return{game:normalizeGame(data.game),ui:normalizeUI(data.ui),migrated:(data.version||0)<SAVE_VERSION,version:data.version||1};
  if(Array.isArray(data.tiles))
    return{game:normalizeGame(data),ui:defaultUI(),migrated:true,version:0};
  return{game:newGame(),ui:defaultUI(),migrated:false,error:"sin-partida"};
}
if(typeof module!=="undefined"&&module.exports){
  module.exports={W,H,TOOLS,DATOS,P,LAYERS,newGame,normalizeGame,build,advanceMonth,loan,payDebt,objectives,avgSoil,count,capacity,laborNeeded,tileAt,aptitudeFor,layerValue,cycleLayer,SPEED_MODES,MONTH_MS,setSpeed,cycleSpeed,tickTime,guidedMissions,claimMissions,educationFor,inspectTile,ensureProgress,balanceEstrategias,flujoTexto,diagnosticoSanitario,alertasSanitarias,buyLand,buyHectare,landPrice,ownedAreaHa,treeCapacity,altitudeFactor,stageForAge,climateStep,nurseryConsume,SPACING,SPACING_IDS,SPEED_FACTOR,SPEED_LABEL,CAPITAL_INICIAL,CUPO_CREDITO,META_CAJA,spacingFor,setSpacing,cycleSpacing,tileSpacing,plantsOnTile,creditInfo,APP_VERSION,SAVE_VERSION,SAVE_KEY,SAVE_KEY_VIEJA,PAD_MAP,PAD_ACTIONS,padAction,padMapCoverage,saveToStorage,moveCursor,cycleTool,defaultUI,normalizeUI,serializeGame,deserializeSave,fmtHa,plantasSembradas,hudSummary,tileInfoText,rightStickAction,terrainZone,landValue,mapFeatures,defaultCamera,normalizeCamera,panCamera,zoomCamera,tiltCamera,stepCamera,projectTile,checksumTexto,checksumSave,backupPayload,localAutonomyPlan,LAYER_LEGENDS,layerLegend,thematicColor,elevationAt,elevationGradient,hillshadeAt,contourSegments,projectPoint,smoothPolyline,coverageVisual,tileRenderPlan,PROPS,PROP_FOR_TYPE,propForType,propPolygons,nearType,TOOL_CATEGORIES,categoryOfTool,CONCEPTOS,NIVELES_CONCEPTOS,ensureConceptos,nivelConceptos,insigniasConceptos,conceptosEstado,conceptoActual,responderConcepto};
}
/* ---------- capa navegador / Xbox ---------- */
if(typeof document!=="undefined"){
  let g,ui0=defaultUI();
  try{const s=localStorage.getItem(SAVE_KEY)||localStorage.getItem(SAVE_KEY_VIEJA);
    const cargado=deserializeSave(s);g=cargado.game;ui0=cargado.ui;
    if(cargado.migrated&&s)console.info("Guardado migrado a v"+SAVE_VERSION);
  }catch(e){g=newGame();}
  let tool=ui0.tool,cursor=ui0.cursor,timer=null,layer=ui0.layer,cam=normalizeCamera(ui0.cam),zoom=cam.zoom,panelDatosAbierto=ui0.panelDatos,lastTick=0;
  const $=id=>document.getElementById(id);
  const canvas=$("map"),ctx=canvas.getContext("2d");
  if(window.matchMedia&&window.matchMedia("(max-width:900px)").matches){
    document.querySelectorAll("details.guia,details.conceptos-panel").forEach(d=>d.removeAttribute("open"));
  }
  function uiState(){cam=normalizeCamera(cam);zoom=cam.zoom;return{cursor,tool,layer,zoom,cam,panelDatos:panelDatosAbierto};}
  function save(){const r=saveToStorage(localStorage,g,uiState());
    const aviso=$("save-warning");
    if(aviso){aviso.hidden=r.ok;aviso.textContent=r.ok?"":r.msg;}
    if(!r.ok){const m=$("msg");if(m)m.textContent=r.msg;}
    return r;}
  function togglePanelDatos(force){panelDatosAbierto=(typeof force==="boolean")?force:!panelDatosAbierto;
    const d=$("panel-datos");if(d)d.hidden=!panelDatosAbierto;
    render(panelDatosAbierto?"📚 Panel de datos abierto (B cierra).":"Panel de datos cerrado.");return panelDatosAbierto;}
  function baseColor(c){
    if(c.terrain==="quebrada")return "#2477b8"; if(c.terrain==="bosque")return "#174d26";
    if(layer!=="normal")return thematicColor(layer,layerValue(g,c,layer));
    if(c.type==="vacio")return "rgb("+(105+c.soil)+","+(140+Math.round(c.soil/2))+",75)";
    return TOOLS[c.type].color;
  }
  function layerColor(c){return baseColor(c);}
  function shadeRgb(color,f){
    let r,gcol,b;
    if(color.startsWith("#")){const n=parseInt(color.slice(1),16);r=(n>>16)&255;gcol=(n>>8)&255;b=n&255;}
    else{const m=color.match(/\d+/g);if(!m)return color;[r,gcol,b]=m.map(Number);}
    return "rgb("+[r,gcol,b].map(v=>Math.max(0,Math.min(255,Math.round(v*f)))).join(",")+")";
  }
  function iso(c){return projectTile(c,cam,canvas.width,canvas.height);}
  function isoXY(x,y){return projectPoint(g,x,y,cam,canvas.width,canvas.height);}
  function poly(pts,fill,stroke){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();
    if(stroke===true){ctx.strokeStyle="rgba(30,50,25,.16)";ctx.lineWidth=1;ctx.stroke();}}
  function smoothPath(tiles,color,width){
    if(tiles.length<2)return;
    const pts=smoothPolyline(tiles.map(c=>[c.x,c.y]),10).map(([x,y])=>isoXY(x,y));
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();
    pts.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.stroke();
  }
  function mapLabel(text,x,y){ctx.font="700 15px system-ui";ctx.textAlign="center";
    ctx.fillStyle="rgba(255,255,255,.82)";const w=ctx.measureText(text).width+16;
    ctx.beginPath();ctx.roundRect(x-w/2,y-13,w,24,12);ctx.fill();ctx.fillStyle="#17351c";ctx.fillText(text,x,y+4);}
  function shade(hex,f){return shadeRgb(hex,f);}
  function drawProp(c,cx,cy,sc){
    // Prop Text3D: sombra de contacto + polígonos isométricos ya
    // ordenados por el pintor (propPolygons, lógica pura testeada).
    ctx.fillStyle="rgba(20,40,18,.28)";ctx.beginPath();
    ctx.ellipse(cx,cy+sc*0.3,sc*0.78,sc*0.3*cam.tilt+2,0,0,7);ctx.fill();
    ctx.lineJoin="round";
    for(const p of propPolygons(c.type,cam.tilt)){
      ctx.beginPath();
      p.pts.forEach(([px,py],i)=>i?ctx.lineTo(cx+px*sc,cy+py*sc):ctx.moveTo(cx+px*sc,cy+py*sc));
      ctx.closePath();ctx.fillStyle=p.color;ctx.fill();
      ctx.strokeStyle="rgba(25,35,20,.16)";ctx.lineWidth=0.6;ctx.stroke();
    }
  }
  function drawPlant(c,cx,cy,sc){
    const vis=coverageVisual(c,cam.zoom),n=Math.max(1,vis.plantasVisibles);
    const offsets=[[-.42,-.08],[0,.08],[.42,-.06],[-.25,.22],[.28,.2],[-.5,.16],[.52,.14],[-.12,-.2],[.15,-.22],[0,-.02]];
    const drawTree=(dx,dy,h,col,rad)=>{ctx.strokeStyle="#5b3a1e";ctx.lineWidth=Math.max(2,sc*0.055);
      ctx.beginPath();ctx.moveTo(cx+dx,cy+dy);ctx.lineTo(cx+dx,cy+dy-h);ctx.stroke();
      ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx+dx,cy+dy-h-rad*0.4,rad,0,7);ctx.fill();
      ctx.beginPath();ctx.arc(cx+dx-rad*0.7,cy+dy-h,rad*0.62,0,7);ctx.fill();
      ctx.beginPath();ctx.arc(cx+dx+rad*0.7,cy+dy-h,rad*0.62,0,7);ctx.fill();};
    if(c.type==="cafe"||c.type==="cafeplatano")
      for(let i=0;i<n;i++){const [ox,oy]=offsets[i%offsets.length];
        drawTree(ox*sc,oy*sc*cam.tilt,sc*vis.alturaCafe,vis.salud<0.55?"#7a7a35":"#1f6b2e",sc*(0.16+0.13*Math.min(1,c.age/36)));}
    if(c.type==="platano"||c.type==="cafeplatano"){
      const np=Math.max(1,Math.round(n*0.55));
      for(let i=0;i<np;i++){const [ox,oy]=offsets[(i*2+1)%offsets.length],x=cx+ox*sc,y=cy+oy*sc*cam.tilt,h=sc*vis.alturaPlatano;
        ctx.strokeStyle="#7aa63a";ctx.lineWidth=Math.max(3,sc*0.085);
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-h);ctx.stroke();
        ctx.strokeStyle=vis.salud<0.55?"#a8a04a":"#57a773";ctx.lineWidth=Math.max(2,sc*0.065);
        const hojas=vis.detalle==="cercano"?7:5;
        for(let j=0;j<hojas;j++){const a=-2.7+j*(5.4/(hojas-1));ctx.beginPath();ctx.moveTo(x,y-h);
          ctx.quadraticCurveTo(x+Math.cos(a)*sc*0.5,y-h+Math.sin(a)*sc*0.38-sc*0.18,x+Math.cos(a)*sc*0.82,y-h+Math.sin(a)*sc*0.52);ctx.stroke();}}
    }
    if(c.type==="sombra"||c.terrain==="bosque")
      for(let i=0;i<Math.max(2,Math.round(n*0.7));i++){const [ox,oy]=offsets[i%offsets.length];
        drawTree(ox*sc,oy*sc*cam.tilt,sc*vis.alturaBosque,"#174d26",sc*0.42);}
    if(propForType(c.type))drawProp(c,cx,cy,sc);
  }
  function drawSurface(){
    const step=cam.zoom>1.55?0.34:cam.zoom>0.95?0.5:0.67;
    // Malla continua interpolada: sin rombos ni bordes duros por casilla.
    for(let y=-0.5;y<H-0.5;y+=step)for(let x=-0.5;x<W-0.5;x+=step){
      const pts=[[x,y],[x+step,y],[x+step,y+step],[x,y+step]].map(([px,py])=>isoXY(px,py));
      const cx=x+step/2,cy=y+step/2;
      const near=tileAt(g,Math.max(0,Math.min(W-1,Math.round(cx))),Math.max(0,Math.min(H-1,Math.round(cy))));
      const hs=hillshadeAt(g,cx,cy);
      poly(pts.map(q=>[q.x,q.y]),shadeRgb(baseColor(near),hs));
      if(!near.owned&&near.terrain==="normal"&&layer==="normal"){
        ctx.fillStyle="rgba(238,230,205,.20)";ctx.beginPath();
        pts.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fill();
      }
    }
    // Curvas de nivel por marching squares sobre la elevación interpolada.
    ctx.lineCap="round";
    for(const level of [1200,1350,1500,1650,1800,1950]){
      ctx.strokeStyle=level%300===0?"rgba(80,55,25,.42)":"rgba(80,55,25,.24)";
      ctx.lineWidth=level%300===0?1.6:1;
      for(const seg of contourSegments(g,level)){
        const a=isoXY(seg[0][0],seg[0][1]),b=isoXY(seg[1][0],seg[1][1]);
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
      }
    }
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const sky=g.climaActual&&g.climaActual.sol==="sol"?"#bfe3ff":g.rain>220?"#5d7183":"#9fc7d9";
    const grad=ctx.createLinearGradient(0,0,0,canvas.height);grad.addColorStop(0,sky);grad.addColorStop(0.45,"#d9e8c9");grad.addColorStop(1,"#10240f");
    ctx.fillStyle=grad;ctx.fillRect(0,0,canvas.width,canvas.height);
    if(g.climaActual&&g.climaActual.sol==="sol"){ctx.fillStyle="#ffd54d";ctx.beginPath();ctx.arc(canvas.width-90,72,38,0,7);ctx.fill();}
    drawSurface();
    // Quebrada y caminos como polilíneas suaves Catmull-Rom con casing cartográfico.
    const quebrada=g.tiles.filter(c=>c.terrain==="quebrada").sort((a,b)=>a.x-b.x||a.y-b.y);
    smoothPath(quebrada,"rgba(18,82,135,.92)",Math.max(9,42*cam.zoom*0.32));
    smoothPath(quebrada,"rgba(64,165,225,.95)",Math.max(6,42*cam.zoom*0.23));
    smoothPath(quebrada,"rgba(220,245,255,.9)",Math.max(2,42*cam.zoom*0.08));
    const camino=g.tiles.filter(c=>c.type==="camino").sort((a,b)=>a.x-b.x);
    smoothPath(camino,"rgba(105,82,50,.82)",Math.max(8,42*cam.zoom*0.28));
    smoothPath(camino,"rgba(238,226,198,.97)",Math.max(6,42*cam.zoom*0.21));
    smoothPath(camino,"rgba(120,96,62,.55)",2);
    const ordered=[...g.tiles].sort((a,b)=>(a.x+a.y)-(b.x+b.y)||a.altitude-b.altitude);
    for(const c of ordered){
      const {x,y,sc}=iso(c);
      drawPlant(c,x,y+sc*cam.tilt*0.25,sc);
      if(c.trap){ctx.font="bold 15px sans-serif";ctx.textAlign="center";ctx.fillText("🪤",x-sc*0.55,y-sc*cam.tilt*0.4);}
      if(PARCEL.includes(c.type)&&diagnosticoSanitario(g,c).alertas.length){ctx.fillStyle="#ff5252";ctx.beginPath();ctx.arc(x+sc*0.62,y-sc*cam.tilt*0.55,6,0,7);ctx.fill();}
    }
    const labelAt=(x,y,t)=>{const q=iso(tileAt(g,x,y));mapLabel(t,q.x,q.y-34*cam.zoom);};
    labelAt(5,7,"🌾 Valle");labelAt(1,3,"🌄 Ladera suave");labelAt(11,2,"⛰️ Alta montaña");labelAt(2,8,"💧 Quebrada");labelAt(9,5,"🛣️ Camino veredal");
    ctx.fillStyle="rgba(255,255,255,.9)";ctx.beginPath();ctx.arc(canvas.width-54,118,28,0,7);ctx.fill();
    ctx.fillStyle="#17351c";ctx.font="800 17px system-ui";ctx.textAlign="center";ctx.fillText("N ↑",canvas.width-54,124);
    ctx.fillStyle="rgba(0,0,0,.55)";ctx.fillRect(24,canvas.height-38,150,8);ctx.fillStyle="#fff";ctx.font="13px system-ui";ctx.textAlign="left";
    ctx.fillText("0 ——— 100 m",24,canvas.height-44);
    const cur=tileAt(g,cursor.x,cursor.y),ci=iso(cur);
    ctx.strokeStyle="#111";ctx.lineWidth=9;ctx.beginPath();
    [[ci.x,ci.y-ci.sc/2],[ci.x+ci.sc,ci.y],[ci.x,ci.y+ci.sc/2],[ci.x-ci.sc,ci.y]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.closePath();ctx.stroke();
    ctx.strokeStyle="#ffd54d";ctx.lineWidth=5;ctx.beginPath();
    [[ci.x,ci.y-ci.sc/2],[ci.x+ci.sc,ci.y],[ci.x,ci.y+ci.sc/2],[ci.x-ci.sc,ci.y]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.closePath();ctx.stroke();
    ctx.strokeStyle="#111";ctx.lineWidth=3;ctx.beginPath();
    ctx.moveTo(ci.x-34,ci.y);ctx.lineTo(ci.x-14,ci.y);ctx.moveTo(ci.x+14,ci.y);ctx.lineTo(ci.x+34,ci.y);
    ctx.moveTo(ci.x,ci.y-34);ctx.lineTo(ci.x,ci.y-14);ctx.moveTo(ci.x,ci.y+14);ctx.lineTo(ci.x,ci.y+34);ctx.stroke();
    ctx.strokeStyle="#ffd54d";ctx.lineWidth=2;ctx.beginPath();ctx.arc(ci.x,ci.y,13,0,7);ctx.stroke();
    if(g.rain>110){ctx.strokeStyle="rgba(220,240,255,.75)";ctx.lineWidth=2;
      for(let i=0;i<Math.min(140,g.rain/2);i++){const rx=(i*97+g.month*131)%canvas.width,ry=(i*57+g.month*89)%canvas.height;
        ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(rx-7,ry+18);ctx.stroke();}}
    const mini=$("minimap"); if(mini){const m=mini.getContext("2d"),mw=mini.width/W,mh=mini.height/H;
      for(const c of g.tiles){m.fillStyle=c.owned?layerColor(c):"#777";m.fillRect(c.x*mw,c.y*mh,mw-1,mh-1);}
      m.strokeStyle="#fff";m.lineWidth=3;m.strokeRect(cursor.x*mw+1,cursor.y*mh+1,mw-2,mh-2);}
  }
  function updateLegend(){const leg=layerLegend(layer),el=$("layer-legend");if(!el)return;
    const grad="linear-gradient(90deg,"+leg.paradas.map(p=>p.color+" "+p.valor+"%").join(",")+")";
    el.innerHTML="<strong>🗺️ "+leg.titulo+"</strong><div class=\"legend-gradient\" style=\"background:"+grad+"\"></div>"+
      "<div class=\"legend-labels\">"+leg.paradas.map(p=>"<span>"+p.label+"</span>").join("")+"</div><small>"+leg.descripcion+"</small>";
    const li=$("layerinfo");if(li)li.textContent=leg.titulo+". "+leg.descripcion;}
  function setLayer(next){layer=next;const b=$("btn-layer");if(b)b.textContent="🗺️ Capa: "+layer+" (C / Y)";updateLegend();render("Capa visual: "+layerLegend(layer).titulo);}
  function render(msg){
    draw();
    const hs=hudSummary(g);
    $("hud").innerHTML=
      "<b>"+MESES[g.month%12]+" · Año "+g.year+"</b> &nbsp; 💰 $"+g.money+" &nbsp; 🏦 Deuda $"+g.debt+
      " &nbsp; ☕ Precio $"+g.price+" &nbsp; 🌦️ "+hs.clima.fase+" · "+hs.clima.sol+" · "+hs.clima.lluvia+" mm"+
      " &nbsp; 👷 "+hs.trabajadores.necesarios+"/"+hs.trabajadores.capacidad+" trabajadores"+
      " &nbsp; 🌍 Suelo "+avgSoil(g)+" &nbsp; 📦 "+g.cargasTotal.toFixed(1)+" cargas"+
      " &nbsp; 🧭 "+fmtHa(hs.areaPropiaHa)+" ha ≈ "+hs.equivalenteCafe+" café"+
      " &nbsp; 🌱 Vivero "+hs.colinos.cafe+" café + "+hs.colinos.platano+" plátano";
    const sb=$("statusbar"); if(sb)sb.innerHTML="🧰 Herramienta: <b>"+TOOLS[tool].icon+" "+TOOLS[tool].name+"</b> (LB/RB)"+
      " &nbsp;·&nbsp; 🗺️ Capa: <b>"+layer+"</b> (Y)"+
      " &nbsp;·&nbsp; 📐 Distancia: <b>"+(PARCEL.includes(tool)?spacingFor(tool,g.spacing[tool]).label:"elige café/plátano/asocio")+"</b> (stick der. ↔ / R3)"+
      " &nbsp;·&nbsp; ⏱️ <b>"+SPEED_LABEL[g.speed]+"</b> (Menu)"+
      " &nbsp;·&nbsp; 🎯 ("+cursor.x+","+cursor.y+") "+terrainZone(tileAt(g,cursor.x,cursor.y)).label+" &nbsp;·&nbsp; 🧭 Cámara "+cam.targetZoom.toFixed(1)+"× inclinación "+Math.round(cam.targetTilt*100)+"% &nbsp;·&nbsp; 📴 100 % local, sin conexión";
    $("objectives").innerHTML=objectives(g).map(o=>(o.done?"✅ ":"⬜ ")+o.label+" ("+o.now+"/"+o.goal+")").join("<br>");
    const gm=$("missions"); if(gm)gm.innerHTML=guidedMissions(g).map(m=>(m.done?"🏅 ":"⬜ ")+m.label+" ("+m.now+"/"+m.goal+")"+(m.done?"":"<br><small>"+m.hint+"</small>")).join("<br>");
    document.querySelectorAll("[data-spacing]").forEach(b=>{
      const active=PARCEL.includes(tool)&&g.spacing[tool]===b.dataset.spacing;
      b.classList.toggle("sel",active);b.classList.toggle("pad-focus",active);b.setAttribute("aria-pressed",active?"true":"false");
    });
    const spEl=$("spacinginfo");
    if(spEl){if(PARCEL.includes(tool)){const sp=spacingFor(tool,g.spacing[tool]);
      spEl.innerHTML="<strong>📐 Distancia "+TOOLS[tool].name+": "+sp.label+"</strong> ("+sp.distancia+") · "+Math.round((sp.cafeHa+sp.platanoHa)*P.parcela_ha)+" plantas/casilla · costo ×"+sp.costFactor+" · jornales "+sp.labor+" · "+sp.desc+"<br><small>Botones Amplia/Estándar/Densa, tecla F o stick derecho del mando.</small>";
    }else spEl.innerHTML="<strong>📐 Distancia de siembra:</strong> elige Café, Plátano o Café+Plátano para seleccionar amplia, estándar o densa.";}
    const credEl=$("credito-info"); if(credEl)credEl.innerHTML="<strong>🏦 Capital y crédito</strong><br>"+creditInfo(g).msg;
    document.querySelectorAll("[data-speed]").forEach(b=>{b.classList.toggle("sel",b.dataset.speed===g.speed);b.classList.toggle("pad-focus",b.dataset.speed===g.speed);b.setAttribute("aria-pressed",b.dataset.speed===g.speed?"true":"false");});
    const c=tileAt(g,cursor.x,cursor.y);
    const diag=diagnosticoSanitario(g,c);
    $("tileinfo").textContent=tileInfoText(g,cursor.x,cursor.y);
    const insp=$("map-inspector");if(insp){const lv=landValue(g,c),plan=tileRenderPlan(g,c,layer,cam.zoom);
      insp.innerHTML="<strong>🎯 "+terrainZone(c).icon+" "+terrainZone(c).label+" · "+c.altitude+" m s. n. m.</strong><br>"+
      (c.type==="vacio"?(c.owned?"Tierra propia lista para sembrar":"Tierra en venta"):"Lote: "+TOOLS[c.type].name+(PARCEL.includes(c.type)?" · "+stageForAge(c)+" · "+c.age+" meses":""))+
      "<br>☕ potencial "+lv.potencialCafe+"/100 · 🍌 "+lv.potencialPlatano+"/100"+
      (lv.precio?"<br>🧭 Valor: <b>$"+lv.precio+" / 0,1 ha</b> ("+lv.clase+")":"<br>🌳 Protegida, sin precio")+
      "<br><small>Capa "+layer+(plan.valorTematico===null?"":" · valor "+plan.valorTematico)+
      " · hillshade "+plan.hillshade.toFixed(2)+" · detalle "+plan.cobertura.detalle+"</small>";}
    updateLegend();
    const sanEl=$("sanidad"); if(sanEl){const al=alertasSanitarias(g);
      sanEl.innerHTML="<strong>🩺 Sanidad"+(diag.aplica?" — problema dominante aquí: "+diag.dominante+" ("+diag.nivel+")":" — sin lote, no aplica")+"</strong><br>"+diag.mensaje+
      "<br><small>Labor que ataca la causa: "+diag.labor+". Alertas en la finca: "+al.length+
      (al.length?" — "+al.slice(0,4).map(a=>a.dominante+" ("+a.x+","+a.y+")").join(", "):"")+". Capa sanidad (Y/C): color solo en lotes sembrados; gris = sin lote.</small>";}
    $("log").innerHTML=g.log.slice(0,8).map(l=>"<div>"+l+"</div>").join("");
    const eduEl=$("edu"); if(eduEl)eduEl.textContent="💡 "+inspectTile(g,cursor.x,cursor.y).edu;
    const flujoEl=$("flujo"); if(flujoEl)flujoEl.innerHTML="<strong>💸 Flujo de caja del último mes</strong><br>"+flujoTexto(g.flujo)+
      "<br><small>Acumulado: café $"+g.flujoAcum.ingresoCafe+" · plátano $"+g.flujoAcum.ingresoPlatano+" · jornales $"+g.flujoAcum.jornales+" · recolección $"+g.flujoAcum.recoleccion+" · interés $"+g.flujoAcum.interes+"</small>";
    const estEl=$("estrategia"); if(estEl&&!estEl.dataset.done){estEl.dataset.done="1";
      estEl.innerHTML="<strong>⚖️ Café solo vs plátano vs asocio</strong><br>"+balanceEstrategias().map(e=>"<b>"+e.nombre+"</b>: "+e.cuando+". "+e.potencial+". <i>"+e.riesgo+"</i>").join("<br>");}
      if(msg)$("msg").textContent=msg;
    if(window.__abrirCategoriaDeHerramienta)window.__abrirCategoriaDeHerramienta();
    document.querySelectorAll("[data-tool]").forEach(b=>{
      b.classList.toggle("sel",b.dataset.tool===tool);b.classList.toggle("pad-focus",b.dataset.tool===tool);
      b.setAttribute("aria-pressed",b.dataset.tool===tool?"true":"false");
    });
    const conEl=$("conceptos");
    if(conEl){const est=conceptosEstado(g),act=conceptoActual(g),nv=nivelConceptos(g.conceptos.xp);
      const firma=(act?act.id:"fin")+"|"+g.conceptos.xp+"|"+g.conceptos.resueltos.length+"|"+(window.__conceptoFeedback||"")+"|"+est.filter(e=>e.desbloqueado).length;
      if(conEl.dataset.firma!==firma){conEl.dataset.firma=firma;
        let html="<strong>🎓 Conceptos Informáticos con Ejemplos de Finca</strong><br>"+
          "Nivel "+nv.nivel+": "+nv.titulo+" · "+nv.xp+" XP"+(nv.siguiente?" (faltan "+nv.faltan+" para el siguiente nivel)":"")+
          " · Resueltos "+g.conceptos.resueltos.length+"/"+CONCEPTOS.length+
          (insigniasConceptos(g).length?" · "+insigniasConceptos(g).join(" "):"")+"<br>";
        if(act){html+="<br>"+act.icon+" <b>Reto · "+act.concepto+"</b> <small>("+act.episodio+")</small><br>"+
          "<i>"+act.analogia+"</i><br><b>"+act.pregunta+"</b>";
          conEl.innerHTML=html;
          act.opciones.forEach((op,i)=>{const b=document.createElement("button");b.type="button";
            b.dataset.conceptoOpcion=i;b.style.display="block";b.style.width="100%";b.style.margin="5px 0";
            b.innerHTML=(i+7)+") "+op;
            b.onclick=()=>{const r=responderConcepto(g,act.id,i);window.__conceptoFeedback=r.msg;render(r.msg);};
            conEl.appendChild(b);});
          const fb=document.createElement("div");fb.innerHTML="<small>Teclas <b>7 / 8 / 9</b> o tocar una opción. Acertar a la primera da 100 XP; tras fallar, 50 XP.</small>"+
            (window.__conceptoFeedback?"<br>"+window.__conceptoFeedback:"");
          conEl.appendChild(fb);
        }else{
          const bloqueados=est.filter(e=>!e.desbloqueado&&!e.resuelto);
          html+=g.conceptos.resueltos.length>=CONCEPTOS.length
            ?"🏆 Serie completa: resolviste los "+CONCEPTOS.length+" conceptos. ¡A seguir con el podcast!"
            :"<br>🔒 Siguiente reto: <b>"+bloqueados[0].icon+" "+bloqueados[0].concepto+"</b> — "+bloqueados[0].desbloqueo;
          if(window.__conceptoFeedback)html+="<br>"+window.__conceptoFeedback;
          conEl.innerHTML=html;
        }
      }
    }
    const climaEl=$("clima-tierra"); if(climaEl){const mf=mapFeatures(g);
      climaEl.innerHTML="<strong>🌦️ Clima, geografía y tierra</strong><br>"+g.climaActual.fase+" · "+g.climaActual.sol+" · "+g.rain+" mm. "+
      "Mapa "+mf.altitudMin+"–"+mf.altitudMax+" m s. n. m.; precios $"+mf.precioMin+"–$"+mf.precioMax+" por 0,1 ha según valle/ladera, agua, camino y altitud.<br>"+
      "🧭 "+ownedAreaHa(g)+" ha · "+treeCapacity(g)+" café equiv. · 🌱 vivero "+g.vivero.cafe+"+"+g.vivero.platano+
      "<br><small>📴 Juego 100 % autónomo: mapa, simulación y guardado viven en este equipo; no requiere conexión ni servidor externo.</small>";}
    save();
  }
  function act(fn){const r=fn();render(r.msg+(r.edu?" 💡 "+r.edu:""));return r;}
  function buildHere(){return act(()=>build(g,cursor.x,cursor.y,tool));}
  function nextMonth(){return act(()=>advanceMonth(g));}
  // paleta
  const pal=$("palette");
  let categoriaAbierta=categoryOfTool(tool)||"sembrar";
  function pintarPaleta(){
    pal.innerHTML="";
    const barra=document.createElement("div");barra.className="categorias";barra.setAttribute("role","tablist");barra.setAttribute("aria-label","Categorías de herramientas");
    TOOL_CATEGORIES.forEach(cat=>{
      const b=document.createElement("button");b.type="button";b.className="categoria"+(cat.id===categoriaAbierta?" sel":"");
      b.dataset.categoria=cat.id;b.setAttribute("aria-expanded",cat.id===categoriaAbierta?"true":"false");
      b.innerHTML=cat.icon+" "+cat.name+" "+(cat.id===categoriaAbierta?"▾":"▸");
      b.onclick=()=>{categoriaAbierta=(categoriaAbierta===cat.id?null:cat.id);pintarPaleta();
        render(cat.icon+" "+cat.name+": "+cat.hint);};
      barra.appendChild(b);
    });
    pal.appendChild(barra);
    const cat=TOOL_CATEGORIES.find(c=>c.id===categoriaAbierta);
    if(cat){
      const ayuda=document.createElement("div");ayuda.className="categoria-ayuda";
      ayuda.textContent=cat.icon+" "+cat.name+" — "+cat.hint+" Toca una herramienta y luego una parcela del mapa.";
      pal.appendChild(ayuda);
      const fila=document.createElement("div");fila.className="herramientas-categoria";
      cat.tools.forEach(k=>{const t=TOOLS[k];
        const b=document.createElement("button");b.type="button";b.dataset.tool=k;b.className="tool"+(k===tool?" sel pad-focus":"");
        b.setAttribute("aria-pressed",k===tool?"true":"false");
        b.innerHTML=t.icon+" "+t.name+"<small>$"+t.cost+" · "+t.desc+"</small>";b.title=t.desc;
        b.onclick=()=>{tool=k;pintarPaleta();render(t.name+" ($"+t.cost+"): "+t.desc);};
        fila.appendChild(b);
      });
      pal.appendChild(fila);
    }
  }
  pintarPaleta();
  window.__abrirCategoriaDeHerramienta=function(){const c=categoryOfTool(tool);if(c&&c!==categoriaAbierta){categoriaAbierta=c;pintarPaleta();}};
  document.querySelectorAll("[data-spacing]").forEach(b=>b.onclick=()=>{
    if(!PARCEL.includes(tool)){render("Distancia: elige primero Café, Plátano o Café+Plátano.");return;}
    const r=setSpacing(g,tool,b.dataset.spacing);render(r.msg);
  });
  $("btn-month").onclick=nextMonth;
  $("btn-layer").onclick=()=>setLayer(cycleLayer(layer,1));
  function applyCamera(next,msg){cam=normalizeCamera(next);zoom=cam.targetZoom;render(msg||("🧭 Cámara "+cam.targetZoom.toFixed(1)+"× · inclinación "+Math.round(cam.targetTilt*100)+"%"));}
  $("btn-zoom-in").onclick=()=>applyCamera(zoomCamera(cam,1.22));
  $("btn-zoom-out").onclick=()=>applyCamera(zoomCamera(cam,0.82));
  const btnTilt=$("btn-tilt"); if(btnTilt)btnTilt.onclick=()=>applyCamera(tiltCamera(cam,cam.targetTilt>0.62?-0.22:0.14));
  const btnLocal=$("btn-local"); if(btnLocal)btnLocal.onclick=()=>{const p=localAutonomyPlan(g,uiState());render("📴 100 % autónomo local: sin conexión ni servidor externo. Respaldo local "+p.payload.checksum+".");};
  const panelDatos=$("datos-libros");
  if(panelDatos)panelDatos.innerHTML="<strong>📚 Datos de tus libros (v0.7.1)</strong><br>"+DATOS.parametros.map(p=>
    "• <b>"+p.id+"</b>: "+p.valor+" "+p.unidad+" <i>["+p.etiqueta+"]</i><br><small>"+p.fuente+" — "+p.uso_en_juego+"</small>").join("<br>");
  const btnDatos=$("btn-datos"); if(btnDatos)btnDatos.onclick=()=>togglePanelDatos();
  $("btn-loan").onclick=()=>act(()=>loan(g));
  const btnHa=$("btn-hectarea"); if(btnHa)btnHa.onclick=()=>act(()=>buyHectare(g));
  $("btn-pay").onclick=()=>act(()=>payDebt(g));
  $("btn-reset").onclick=()=>{clearInterval(timer);g=newGame();cursor={x:6,y:3};cam=defaultCamera();zoom=1;render("Partida nueva en pausa con capital $50.000 y crédito $60.000: elige distancia, cumple misiones y pon Normal/Rápido/Turbo.");};
  function applySpeed(mode){const r=setSpeed(g,mode);clearInterval(timer);lastTick=Date.now();
    if(g.speed!=="pausa")timer=setInterval(()=>{const now=Date.now();const t=tickTime(g,now-lastTick);lastTick=now;if(t.months>0)render(t.msg);},200);
    render(r.msg);return r;}
  document.querySelectorAll("[data-speed]").forEach(b=>b.onclick=()=>applySpeed(b.dataset.speed));
  let drag=null;
  canvas.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,moved:false};canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.abs(dx)+Math.abs(dy)>7)drag.moved=true;
    if(drag.moved){cam=panCamera(cam,dx,dy);cam.x=cam.targetX;cam.y=cam.targetY;drag.x=e.clientX;drag.y=e.clientY;draw();}});
  canvas.addEventListener("pointerup",e=>{
    if(drag&&drag.moved){drag=null;render("🧭 Cámara desplazada. Toca una parcela para construir; arrastra para explorar.");return;}
    drag=null;const r=canvas.getBoundingClientRect();
    const px=(e.clientX-r.left)/r.width*canvas.width,py=(e.clientY-r.top)/r.height*canvas.height;
    let best=null,bd=1e18;for(const c of g.tiles){const q=iso(c),d=(q.x-px)**2+(q.y-py)**2;if(d<bd){bd=d;best=c;}}
    if(best){cursor={x:best.x,y:best.y};buildHere();}
  });
  canvas.addEventListener("wheel",e=>{e.preventDefault();applyCamera(zoomCamera(cam,e.deltaY<0?1.12:0.89));},{passive:false});
  const keys=Object.keys(TOOLS);
  document.addEventListener("keydown",e=>{
    const k=e.key.toLowerCase();
    if(k==="arrowleft"||k==="a")cursor.x=Math.max(0,cursor.x-1);
    else if(k==="arrowright"||k==="d")cursor.x=Math.min(W-1,cursor.x+1);
    else if(k==="arrowup"||k==="w")cursor.y=Math.max(0,cursor.y-1);
    else if(k==="arrowdown"||k==="s")cursor.y=Math.min(H-1,cursor.y+1);
    else if(k==="enter"){buildHere();return;}
    else if(k===" "){e.preventDefault();nextMonth();return;}
    else if(k==="p"){applySpeed("pausa");return;}
    else if(k==="1"){applySpeed("normal");return;}
    else if(k==="2"){applySpeed("rapido");return;}
    else if(k==="3"){applySpeed("turbo");return;}
    else if(k==="f"){if(PARCEL.includes(tool)){const r=cycleSpacing(g,tool);render(r.msg);}else render("Distancia: elige primero Café, Plátano o Café+Plátano y pulsa F.");return;}
    else if(k==="q"||k==="e"){let i=keys.indexOf(tool);i=(i+(k==="e"?1:-1)+keys.length)%keys.length;tool=keys[i];}
    else if(k==="c"){setLayer(cycleLayer(layer,e.shiftKey?-1:1));return;}
    else if(k==="h"){act(()=>buyHectare(g));return;}
    else if(k==="7"||k==="8"||k==="9"){const act=conceptoActual(g);
      if(act){const r=responderConcepto(g,act.id,Number(k)-7);window.__conceptoFeedback=r.msg;render(r.msg);}
      else render("🎓 Sin reto de concepto activo: seguí trabajando la finca para desbloquear el siguiente.");return;}
    else if(k==="i"){togglePanelDatos();return;}
    else if(k==="escape"&&panelDatosAbierto){togglePanelDatos(false);return;}
    else if(k==="+"||k==="="){applyCamera(zoomCamera(cam,1.18));return;}
    else if(k==="-"||k==="_"){applyCamera(zoomCamera(cam,0.85));return;}
    else if(k==="["){applyCamera(tiltCamera(cam,-0.08));return;}
    else if(k==="]"){applyCamera(tiltCamera(cam,0.08));return;}
    else return;
    render();
  });
  // mando Xbox TV: cruceta/stick izq. cursor, stick der. cámara, A construye,
  // B demuele/cierra panel, X mes, Y capa, LB/RB herramienta, LT/RT zoom,
  // Menu velocidad, View pausa, L3 comprar hectárea, R3 distancia, Guide/Share o LB+RB panel datos
  let padPrev=[],padTick=0,padPrevAxes2=0;
  function pollPad(){
    const p=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean);
    if(p){
      const b=p.buttons.map(x=>x.pressed),edge=i=>b[i]&&!padPrev[i];
      padTick++;
      if(padTick%9===0){
        let dx=0,dy=0;
        if(b[14]||p.axes[0]<-0.6)dx=-1; if(b[15]||p.axes[0]>0.6)dx=1;
        if(b[12]||p.axes[1]<-0.6)dy=-1; if(b[13]||p.axes[1]>0.6)dy=1;
        if(dx||dy){cursor=moveCursor(cursor,dx,dy);render();}
        // stick derecho: flick horizontal = distancia de siembra; vertical = cámara
        const rs=rightStickAction(p.axes[2]||0,p.axes[3]||0,{x:padPrevAxes2});
        if(rs.accion==="distancia"){if(PARCEL.includes(tool)){const r=cycleSpacing(g,tool);render(r.msg);}else render("Distancia: elige Café, Plátano o Asocio y mueve el stick derecho ↔.");}
        else if(rs.accion==="camara"){cam=panCamera(cam,0,-rs.dy*24);draw();}
        padPrevAxes2=p.axes[2]||0;
      }
      if(edge(0))buildHere();
      if(edge(1)){if(panelDatosAbierto)togglePanelDatos(false);
        else{const old=tool;tool="demoler";buildHere();tool=old;render();}}
      if(edge(2))nextMonth();
      if(edge(9))applySpeed(SPEED_MODES[(SPEED_MODES.indexOf(g.speed)+1)%SPEED_MODES.length]);
      if(edge(8))applySpeed("pausa");
      if(edge(3))setLayer(cycleLayer(layer,1));
      if(edge(10))act(()=>buyHectare(g));
      if(edge(11)){if(PARCEL.includes(tool)){const r=cycleSpacing(g,tool);render(r.msg);}else render("Distancia: elige Café, Plátano o Asocio y pulsa R3 (stick derecho).");}
      if(edge(16)||edge(17)||(b[4]&&b[5]&&!(padPrev[4]&&padPrev[5])))togglePanelDatos();
      if(edge(6))applyCamera(zoomCamera(cam,0.85),"Zoom "+cam.targetZoom.toFixed(1)+"× (LT/RT)");
      if(edge(7))applyCamera(zoomCamera(cam,1.18),"Zoom "+cam.targetZoom.toFixed(1)+"× (LT/RT)");
      if(!(b[4]&&b[5])&&(edge(4)||edge(5))){tool=cycleTool(tool,edge(5)?1:-1);render(TOOLS[tool].name+": "+TOOLS[tool].desc);}
      padPrev=b;
    }
    requestAnimationFrame(pollPad);
  }
  if(typeof window!=="undefined")window.__game={get state(){return g;},balanceEstrategias,flujoTexto:()=>flujoTexto(g.flujo),buildAt:(x,y,t)=>{cursor={x,y};tool=t;return buildHere();},
    advanceMonth:nextMonth,buyHectare:()=>act(()=>buyHectare(g)),buyLand:(x,y)=>act(()=>buyLand(g,x,y)),loan:()=>act(()=>loan(g)),render,tools:TOOLS,setSpeed:applySpeed,setSpacing:(crop,id)=>act(()=>setSpacing(g,crop,id)),cycleSpacing:(crop)=>act(()=>cycleSpacing(g,crop)),spacing:SPACING,creditInfo:()=>creditInfo(g),guidedMissions:()=>guidedMissions(g),conceptos:()=>conceptosEstado(g),conceptoActual:()=>conceptoActual(g),responderConcepto:(id,i)=>{const r=responderConcepto(g,id,i);window.__conceptoFeedback=r.msg;render(r.msg);return r;},inspectTile:(x,y)=>inspectTile(g,x,y),padAction,save,uiState,serialize:()=>serializeGame(g,uiState()),togglePanelDatos,setLayer:(l)=>setLayer(l)};
  if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
  if(panelDatosAbierto){const d=$("panel-datos");if(d)d.hidden=false;}
  render("🎓 v0.7.1 Conceptos Informáticos en el juego: retos del podcast que se desbloquean trabajando la finca (panel 🎓, teclas 7/8/9). Menú por categorías: Sembrar, Construir, Manejo, Sanidad y Tierra. Mando: A construye, B demuele, X mes, Y capa, LB/RB herramienta, LT/RT zoom. Guardado local v"+SAVE_VERSION+".");
  if(false)render("🏠 v0.6.0 props Text3D (casa, beneficiadero, tanque, cerca, vivero) sobre el render cartográfico: arrastra para explorar, rueda/LT-RT zoom, [ ] inclinación. Mando Xbox listo: A construye, B demuele/cierra, X mes, Y capa, LB/RB herramienta, LT/RT zoom, L3 hectárea, R3 distancia, Menu velocidad, Guide/LB+RB datos. Guardado local v"+SAVE_VERSION+".");
  if(g.speed!=="pausa")applySpeed(g.speed);
  let lastFrame=performance.now();
  function animateCamera(now){const dt=now-lastFrame;lastFrame=now;const before=cam;cam=stepCamera(cam,dt);zoom=cam.zoom;
    if(Math.abs(cam.x-before.x)+Math.abs(cam.y-before.y)+Math.abs(cam.zoom-before.zoom)+Math.abs(cam.tilt-before.tilt)>0.0005)draw();
    requestAnimationFrame(animateCamera);}
  requestAnimationFrame(animateCamera);
  pollPad();
}
