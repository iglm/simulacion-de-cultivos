"use strict";
/* Simulación de Cultivos — simulador agronómico cafetero. Autor: Lucas Mateo Tabares Franco.
   Lógica pura testeable en Node + capa DOM/canvas/mando para Xbox PWA. */
const W = 14, H = 10;
const DATOS = (typeof DATOS_LIBROS!=="undefined")?DATOS_LIBROS:require("./datos.js");
const P = {}; DATOS.parametros.forEach(p=>P[p.id]=p.valor);
/* v0.3.3 Paso 3: manejo integrado sanitario sin soluciones mágicas. v0.3.2 Paso 2: balance café/plátano/asocio y flujo de caja transparente. v0.3.1 ritmo/misiones/mensajes; v0.3.0 terreno; v0.2.0 data-driven desde datos-libros.json (libros de Lucas). */
const TOOLS = {
  camino:{name:"Camino",cost:240,icon:"🛣️",color:"#b8a888",desc:"Conecta parcelas: +rendimiento y cosecha más barata."},
  casa:{name:"Casa",cost:2700,icon:"🏠",color:"#e8b04b",desc:"Vivienda: +4 trabajadores disponibles."},
  bodega:{name:"Bodega",cost:3600,icon:"🏚️",color:"#9c6b4f",desc:"Guarda cosecha: menos pérdidas poscosecha."},
  beneficio:{name:"Beneficio",cost:7500,icon:"🏭",color:"#7d8ca3",desc:"Despulpado/secado: café vale +35%."},
  vivero:{name:"Vivero",cost:2100,icon:"🌱",color:"#57a773",desc:"Colinos sanos: siembras nuevas +calidad."},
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
  demoler:{name:"Demoler",cost:0,icon:"🧹",color:"#888",desc:"Quita lo construido (sin reembolso)."}
};
const PARCEL = ["cafe","platano","cafeplatano"];
const ACTIONS = ["humicos","fertilizar","broca","roya","zoqueo","poda","deshoje","trampa","encalado"];
const LAYERS = ["normal","suelo","sanidad","humedad","aptitud"];

const SPEED_MODES=["pausa","1x","2x"];
const MONTH_MS=1600;
const CULTURAL_ACTIONS=["deshoje","poda","trampa","encalado"];
function ensureProgress(g){
  g.speed=SPEED_MODES.includes(g.speed)?g.speed:"pausa";
  g.speedAccum=Number.isFinite(g.speedAccum)?g.speedAccum:0;
  g.stats=g.stats||{};
  for(const k of ["platanoBuilt","cafeBuilt","culturalActions","sombraProteccion"])g.stats[k]=g.stats[k]||0;
  g.missionsClaimed=Array.isArray(g.missionsClaimed)?g.missionsClaimed:[];
  // Paso 2: flujo de caja transparente (desglose mensual + acumulados)
  g.flujo=g.flujo||null;
  g.flujoAcum=g.flujoAcum||{ingresoCafe:0,ingresoPlatano:0,jornales:0,recoleccion:0,mantenimiento:0,labores:0,abonos:0,interes:0,abonoDeuda:0,construccion:0};
  g.pendientes=g.pendientes||{labores:0,abonos:0,construccion:0,abonoDeuda:0,creditoRecibido:0};
  if(Array.isArray(g.tiles))for(const c of g.tiles){c.picudo=c.picudo??2;c.moko=!!c.moko;c.mokoRiesgo=c.mokoRiesgo||0;c.deshojado=c.deshojado||0;c.hojas=c.hojas??9;c.repase=c.repase||0;c.podaEfecto=c.podaEfecto||c.pruned||0;}
  return g;
}
function setSpeed(g,mode){
  ensureProgress(g);
  if(!SPEED_MODES.includes(mode))return{ok:false,msg:"Velocidad inválida: usa pausa, 1x o 2x.",speed:g.speed};
  g.speed=mode;g.speedAccum=0;
  return{ok:true,msg:mode==="pausa"?"⏸ Tiempo en pausa: planea sin afán.":"▶ Tiempo a "+mode+": un mes cada "+(mode==="2x"?"0,8":"1,6")+" s.",speed:mode};
}
function cycleSpeed(g){ensureProgress(g);return setSpeed(g,SPEED_MODES[(SPEED_MODES.indexOf(g.speed)+1)%SPEED_MODES.length]);}
function tickTime(g,elapsedMs){
  ensureProgress(g);
  if(g.over||g.speed==="pausa"||!(elapsedMs>0))return{ok:true,months:0,msg:"",speed:g.speed};
  g.speedAccum+=elapsedMs*(g.speed==="2x"?2:1);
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
     hint:"Meta final: 25 cargas, caja ≥$30.000 y suelo ≥55 antes de que acabe el mandato."}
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
  if(c&&(c.terrain==="quebrada"||c.terrain==="bosque"))return "Quebrada/bosque protector: no se construye; conserva agua, suelo y humedad para la finca.";
  if(tool==="humicos")return "Ácidos húmicos: apoyan raíz y suelo, pero no curan sigatoka; esa se maneja con deshoje selectivo.";
  if(tool==="deshoje")return "Deshoje selectivo: retira hojas enfermas y deja 8–9 hojas funcionales para llenar el racimo.";
  if(tool==="zoqueo")return "Zoqueo: renueva cafetal adulto ("+P.zoqueo_edad_renovacion+"+ meses); en cafetal joven perderías años de espera.";
  if(tool==="poda")return "Poda café: abre la planta, baja roya y ordena la estructura sin tumbar el lote.";
  if(tool==="trampa")return "Trampa sanitaria: en café suma a re-recolección contra broca; en plátano atrapa picudo. Sola no reemplaza el manejo.";
  if(tool==="encalado")return "Encalado: corrige pH ácido según análisis; si ya está en objetivo, encalar a ciegas gasta plata.";
  if(tool==="platano")return "Plátano solo: flujo mensual desde 9–12 meses; vigila sigatoka, picudo y moko con manejo sanitario.";
  if(tool==="cafeplatano")return "Asocio: plátano da flujo y sombra, pero el café rinde 0,75 fertilizado / 0,72 sin fertilizar: nutre, sobre todo potasio.";
  if(tool==="cafe")return "Café nuevo: primera cosecha hacia los 18 meses y plena hacia los 36; por eso conviene el plátano puente.";
  if(tool==="sombra")return "Sombra: protege suelo y humedad, y ayuda a moderar roya en café.";
  if(tool==="broca")return "Control broca: re-recolección/repase al superar 5% de frutos brocados; baja fuerte, no elimina la plaga.";
  if(tool==="roya")return "Control roya: actúa sobre 10% de incidencia; poda, sombra y nutrición bajan la presión. No cura sigatoka.";
  if(tool==="fertilizar")return "Fertilizar: nutre este ciclo, pero no reemplaza suelo vivo, sombra ni manejo cultural.";
  if(c&&c.slope>P.pendiente_maxima_siembra)return "Pendiente fuerte: mejor sombra/protección que siembra, para no perder suelo con la lluvia.";
  return "";
}

function diagnosticoSanitario(g,c){
  const esCafe=["cafe","cafeplatano"].includes(c.type), esPlatano=["platano","cafeplatano"].includes(c.type);
  if(!PARCEL.includes(c.type))return{dominante:"sin cultivo",nivel:"—",labor:"sembrar/inspeccionar",mensaje:"Sin parcela: revisa aptitud, pendiente y pH antes de sembrar.",alertas:[]};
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
  return{dominante:d.nombre,nivel,valor:d.valor,umbral:d.umbral,labor:d.labor,mensaje:d.mensaje,alertas:alertas.map(x=>x.nombre)};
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
  if(layer==="sanidad"){
    if(!PARCEL.includes(c.type))return 100;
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
  g.tiles.forEach((c,i)=>{c.x=c.x??i%W;c.y=c.y??Math.floor(i/W);c.terrain=c.terrain||"normal";c.slope=c.slope??15;c.altitude=c.altitude??1500;c.ph=c.ph??5.2;c.moisture=c.moisture??50;c.aptCafe=c.aptCafe??aptitudeFor(c.altitude,c.slope,"cafe");c.aptPlatano=c.aptPlatano??aptitudeFor(c.altitude,c.slope,"platano");c.trap=!!c.trap;c.pruned=c.pruned||0;});
  return ensureProgress(g);
}
const MESES = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
const LLUVIA_BASE = [90,110,160,210,200,130,80,90,170,230,210,140]; // mm/mes aprox. zona cafetera
function rnd(seed){ let s=seed>>>0; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
function newGame(seed){
  const r = rnd(seed||20261213);
  const tiles=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const altitude=Math.round(1280+x*28+(H-y)*18+(r()-0.5)*180);
    const slope=Math.max(3,Math.min(68,Math.round(10+Math.abs(x-6)*4+Math.abs(y-5)*3+r()*24)));
    tiles.push({x,y,type:"vacio",terrain:"normal",altitude,slope,ph:+(4.6+r()*1.4).toFixed(1),moisture:35+Math.round(r()*45),
      aptCafe:aptitudeFor(altitude,slope,"cafe"),aptPlatano:aptitudeFor(altitude,slope,"platano"),trap:false,pruned:0,
      soil:45+Math.round(r()*35),age:0,health:80,broca:1+Math.round(r()*6),roya:2+Math.round(r()*8),sigatoka:2+Math.round(r()*8),picudo:1+Math.round(r()*5),moko:false,mokoRiesgo:0,deshojado:0,hojas:9,repase:0,boost:0,fert:0});
  }
  const g={money:25000,debt:0,month:0,year:1,price:Math.round(P.precio_carga_nov2025/1000),rain:120,workers:6,pop:6,
    cargasTotal:0,ingresosTotal:0,flujo:null,flujoAcum:{ingresoCafe:0,ingresoPlatano:0,jornales:0,recoleccion:0,mantenimiento:0,labores:0,abonos:0,interes:0,abonoDeuda:0,construccion:0},pendientes:{labores:0,abonos:0,construccion:0,abonoDeuda:0,creditoRecibido:0},tiles,log:["Bienvenido, alcalde agrónomo. Construye caminos, casas y parcelas."],
    over:null,seed:seed||20261213,harvests:0,speed:"pausa",speedAccum:0,stats:{platanoBuilt:0,cafeBuilt:0,culturalActions:0,sombraProteccion:0},missionsClaimed:[]};
  // arranque jugable: camino central + casa + bodega + 2 parcelas
  const put=(x,y,t,age)=>{const c=tileAt(g,x,y);c.type=t;c.age=age||12;};
  for(let x=2;x<12;x++)put(x,5,"camino");
  put(3,4,"casa");put(4,4,"bodega");put(6,4,"cafe",36);put(7,4,"cafeplatano",36);put(8,4,"platano",14); // arranque con cultivo adulto: café nuevo tarda 18 meses (datos)
  // quebrada diagonal y bosque protector: no construibles, semilla reproducible
  [[0,9],[1,8],[2,8],[3,7],[4,7],[5,6],[9,2],[10,1],[11,1],[12,0]].forEach(([x,y])=>{const c=tileAt(g,x,y);if(c.type==="vacio"){c.terrain="quebrada";c.moisture=95;c.soil=Math.min(100,c.soil+10);}});
  [[0,0],[1,0],[0,1],[12,9],[13,9],[13,8],[13,0]].forEach(([x,y])=>{const c=tileAt(g,x,y);if(c.type==="vacio"){c.terrain="bosque";c.moisture=Math.max(c.moisture,75);c.soil=Math.min(100,c.soil+15);}});
  return g;
}
function tileAt(g,x,y){ return g.tiles[y*W+x]; }
function count(g,t){ return g.tiles.filter(c=>c.type===t).length; }
function capacity(g){ return 6 + count(g,"casa")*4; }
function laborNeeded(g){ return g.tiles.reduce((s,c)=>s+({cafe:1,platano:1,cafeplatano:2,beneficio:2,vivero:1,bodega:1}[c.type]||0),0); }
function nearRoad(g,c){
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
    const x=c.x+dx,y=c.y+dy; if(x>=0&&y>=0&&x<W&&y<H&&tileAt(g,x,y).type==="camino")return true;
  } return false;
}
function buildRaw(g,x,y,tool){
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
  if(c.terrain&&c.terrain!=="normal")return{ok:false,msg:(c.terrain==="quebrada"?"Quebrada":"Bosque protector")+" no construible: se protege el agua y el suelo."};
  if(tool==="demoler"){ if(c.type==="vacio")return{ok:false,msg:"Ya está vacío."}; c.type="vacio";c.age=0;c.trap=false;c.pruned=0;c.moko=false;c.mokoRiesgo=0;c.picudo=0;c.deshojado=0;c.hojas=9;c.repase=0;return{ok:true,msg:"Demolido."}; }
  if(c.type!=="vacio")return{ok:false,msg:"Casilla ocupada por "+c.type+"."};
  if(c.slope>P.pendiente_maxima_siembra&&!["camino","sombra"].includes(tool))return{ok:false,msg:"Pendiente "+c.slope+"% demasiado fuerte para "+t.name+"; deja sombra/protección."};
  let cost=t.cost; if(PARCEL.includes(tool)&&count(g,"vivero")>0)cost=Math.round(cost*0.85);
  if(g.money<cost)return{ok:false,msg:"Sin presupuesto: cuesta $"+cost+". Pide crédito (botón Crédito)."};
  g.money-=cost; c.type=tool; c.age=0; if(PARCEL.includes(tool)){c.health=85;c.broca=2;c.roya=3;c.sigatoka=3;c.picudo=2;c.moko=false;c.mokoRiesgo=0;c.deshojado=0;c.hojas=9;c.repase=0;c.fert=0;c.boost=0;}
  g.pop=capacity(g);
  const apt=tool==="platano"?c.aptPlatano:["cafe","cafeplatano"].includes(tool)?c.aptCafe:null;
  return{ok:true,msg:t.name+" construido en ("+x+","+y+") por $"+cost+(apt!==null?" · aptitud "+apt+"/100 · "+c.altitude+" m · pendiente "+c.slope+"%":"")+"."};
}

function build(g,x,y,tool){
  ensureProgress(g);
  const c=tileAt(g,x,y);
  const dineroAntesBuild=g.money;
  const r=buildRaw(g,x,y,tool);
  if(r.ok&&g.money<dineroAntesBuild){
    const pagado=dineroAntesBuild-g.money;
    if(["fertilizar","humicos","encalado"].includes(tool))g.pendientes.abonos+=pagado;
    else if(ACTIONS.includes(tool))g.pendientes.labores+=pagado;
    else if(tool!=="demoler")g.pendientes.construccion+=pagado;
  }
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
function loan(g,amount){
  amount=amount||3000; if(g.debt+amount>20000)return{ok:false,msg:"Banco: cupo máximo $20.000 de deuda."};
  ensureProgress(g); g.debt+=amount; g.money+=amount; g.pendientes.creditoRecibido+=amount; return{ok:true,msg:"Crédito +$"+amount+" (interés 1.5%/mes)."};
}
function payDebt(g,amount){
  amount=Math.min(amount||1000,g.debt,g.money); if(amount<=0)return{ok:false,msg:"Nada que abonar."};
  ensureProgress(g); g.debt-=amount; g.money-=amount; g.pendientes.abonoDeuda+=amount; return{ok:true,msg:"Abonaste $"+amount+" a la deuda."};
}
function advanceMonth(g){
  ensureProgress(g);
  if(g.over)return{ok:false,msg:"Partida terminada: "+g.over};
  const cajaAntes=g.money;
  const r=rnd(g.seed+g.year*100+g.month*7+Math.round(g.money));
  const mesIdx=g.month%12;
  g.rain=Math.max(10,Math.round(LLUVIA_BASE[mesIdx]*(0.6+r()*0.9)));
  g.price=Math.min(4200,Math.max(900,Math.round(g.price*(0.92+r()*0.18)))); // techo balance: evita explosión de precio
  const cosechaCafe=[3,4,9,10].includes(mesIdx); // abr,may,oct,nov
  const secano=g.rain<80, exceso=g.rain>260;
  const cap=capacity(g), need=laborNeeded(g);
  const laborFactor=need===0?1:Math.min(1,cap/Math.max(1,need));
  const beneficio=count(g,"beneficio")>0, bodega=count(g,"bodega")>0, riegoN=count(g,"riego");
  let ingresoCafe=0,ingresoPlatano=0,cargas=0,recoleccion=0; const eventos=[];
  for(const c of g.tiles){
    if(c.type!=="vacio")c.age++;
    if(!PARCEL.includes(c.type))continue;
    // suelo y sanidad
    const sombraCerca=g.tiles.some(o=>o.type==="sombra"&&Math.abs(o.x-c.x)+Math.abs(o.y-c.y)<=1);
    if(c.type==="platano"||sombraCerca)c.soil=Math.min(100,c.soil+0.6);
    else if(c.type==="cafeplatano")c.soil=Math.min(100,c.soil+(c.fert>0?0.6:0.1)); // asocio sin nutrición (potasio) apenas repone suelo
    else c.soil=Math.max(0,c.soil-(c.fert>0?0.05:0.18)); // café solo agota suelo si no se nutre ni hay sombra
    const humedad=g.rain/200;
    const aguaCerca=g.tiles.some(o=>(o.terrain==="quebrada"||o.terrain==="bosque")&&Math.abs(o.x-c.x)+Math.abs(o.y-c.y)<=1);
    c.moisture=Math.max(5,Math.min(100,Math.round(g.rain/2.6+(aguaCerca?18:0)+(riegoN>0?12:0)-Math.max(0,c.slope-30)*0.35)));
    const esCafe=["cafe","cafeplatano"].includes(c.type), esPlatano=["platano","cafeplatano"].includes(c.type);
    if(esCafe){
      if(c.trap)c.broca=Math.max(0,+(c.broca-1.2).toFixed(1));
      if(c.repase>0){c.repase--;c.broca=Math.max(0,+(c.broca-0.8).toFixed(1));}
      if(c.pruned>0){c.pruned--;c.roya=Math.max(0,+(c.roya-0.8).toFixed(1));}
      // broca: sube con frutos/cosecha y humedad; baja fuera de cosecha con repase/trampa
      c.broca=Math.max(0,Math.min(40,+(c.broca+(cosechaCafe&&c.age>=P.cafe_edad_primera_cosecha?1.1:-0.5)+(humedad>1?0.4:-0.2)).toFixed(1)));
      // roya: humedad/lluvia la empuja; sombra moderada, poda y nutrición la moderan
      c.roya=Math.max(0,Math.min(60,+(c.roya+(humedad>1?2.4:humedad>0.6?0.6:-1.4)-(sombraCerca?0.9:0)-(c.fert>0?0.5:0)+(c.age>=60?0.4:0)).toFixed(1)));
    }
    if(esPlatano){
      if(c.deshojado>0)c.deshojado--;
      if(c.trap)c.picudo=Math.max(0,+((c.picudo??2)-1.1).toFixed(1));
      c.sigatoka=Math.max(0,Math.min(60,+((c.sigatoka??3)+(humedad>1?2.1:humedad>0.6?0.5:-1.1)-(c.deshojado>0?1.6:0)).toFixed(1)));
      c.picudo=Math.max(0,Math.min(50,+((c.picudo??2)+(secano?0.5:0.25)+(c.age>24?0.2:0)).toFixed(1))); // deshoje no baja picudo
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
    const aptitud=(c.type==="platano"?c.aptPlatano:c.aptCafe)/100;
    const phFactor=Math.max(0.55,1-Math.abs((c.ph??5.2)-P.ph_objetivo_cafe)*0.18);
    const humedadFactor=c.moisture<30?0.72:c.moisture>90?0.88:1;
    const base=Math.min(1.12,c.soil/60)*Math.min(1.1,c.health/80)*laborFactor*(nearRoad(g,c)?1.1:0.85)*(0.7+0.3*aptitud)*phFactor*humedadFactor;
    // plátano: t/ha de los libros x 0,1 ha / 12 meses, precio balance $1,2/kg (dinero juego = miles COP)
    if(c.age>=9&&(c.type==="platano"||c.type==="cafeplatano")){
      const tHa=c.type==="platano"?P.platano_rendimiento_mono:4.7; // mono 6,6 t/ha; asocio 4,5-4,9 t/ha/ciclo La Catalina
      const rampaPlatano=Math.min(1,(c.age-8)/4); // 9 meses 25% → 12 meses 100%
      const hojasFactor=(c.hojas??9)>=8?1:(c.hojas??9)>=5?0.78:0.5; // 8-9 hojas floración, >=5 cosecha
      const sanitarioPlatano=Math.max(0.3,1-(c.sigatoka||0)/160-(c.picudo||0)/220-(c.moko?0.55:0))*hojasFactor;
      let ing=tHa*1000*P.parcela_ha/12*1.9*base*rampaPlatano*sanitarioPlatano*(secano&&riegoN===0?0.55:1); // precio plátano balance $1,9/kg
      ingresoPlatano+=ing;
    }
    // café: cargas/ha/año de El Agrado x 0,1 ha, repartidas en 4 meses de cosecha; edad 18-36 rampa
    const edadFactor=c.age<P.cafe_edad_primera_cosecha?0:Math.min(1,0.35+0.65*(c.age-P.cafe_edad_primera_cosecha)/(P.cafe_edad_plena-P.cafe_edad_primera_cosecha));
    if(edadFactor>0&&cosechaCafe&&(c.type==="cafe"||c.type==="cafeplatano")){
      const sanitarioCafe=Math.max(0.45,1-c.broca/220-c.roya/280); // broca/roya castigan cosecha además de salud
      let cg=P.cafe_cargas_ha_ano*P.parcela_ha/4*edadFactor*base*sanitarioCafe*(secano&&riegoN===0?0.6:1)*(exceso?0.85:1);
      if(c.type==="cafeplatano")cg*=(c.fert>0?0.75:0.72); // -25% fertilizado / -28% sin fertilizar, La Catalina
      if(!bodega)cg*=0.9; // sin bodega: 10% pérdida poscosecha (balance)
      cargas+=cg;
      ingresoCafe+=cg*g.price*(beneficio?1.35:1); // beneficio +35% valor; precio carga real escalado /1000
      recoleccion+=cg*P.factor_cereza_pergamino*P.carga_kg*(P.destajo_cereza/1000); // destajo $822/kg cereza escalado
    }
  }
  if(cargas>0){g.harvests++;g.cargasTotal+=cargas;}
  // Paso 2: flujo de caja transparente, cada rubro separado
  const jornales=need*38;
  const mantenimiento=count(g,"camino")*4 + count(g,"beneficio")*120 + count(g,"bodega")*40 + count(g,"vivero")*50;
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
  const resumen=MESES[mesIdx]+" año "+g.year+": lluvia "+g.rain+" mm, precio café $"+g.price+
    ", ingresos café $"+ingresoCafe+" + plátano $"+ingresoPlatano+", egresos $"+egresos+
    " (jornales $"+jornales+", recolección $"+recoleccion+", mantenimiento $"+mantenimiento+", interés $"+interes+")"+
    ", neto $"+neto+", caja $"+g.money+", deuda $"+g.debt+". "+explicacion;
  g.log.unshift(resumen); eventos.forEach(e=>g.log.unshift("• "+e));
  g.log=g.log.slice(0,30);
  g.month++; if(g.month%12===0)g.year++;
  // victoria / derrota
  const soilAvg=avgSoil(g);
  if(g.money<-2000||g.debt>=20000&&g.money<0){g.over="derrota: quiebra. La vereda quedó endeudada.";}
  else if(g.cargasTotal>=25&&g.money>=30000&&soilAvg>=55){g.over="victoria: vereda próspera, 25+ cargas, caja sana y suelo vivo.";}
  else if(g.year>6){g.over=(g.money>0&&g.cargasTotal>=30)?"victoria: fin del mandato con finca viable.":"derrota: fin del mandato sin cumplir metas.";}
  claimMissions(g);
  if(g.over)g.log.unshift("🏁 "+g.over);
  return{ok:true,msg:resumen,ingresos,ingresoCafe,ingresoPlatano,gastos,egresos,cargas,eventos,flujo:g.flujo};
}
function avgSoil(g){const p=g.tiles.filter(c=>PARCEL.includes(c.type));return p.length?Math.round(p.reduce((s,c)=>s+c.soil,0)/p.length):0;}
function objectives(g){
  return [
    {label:"Cosechar 25 cargas de café (18 cargas/ha/año, El Agrado)",now:Math.floor(g.cargasTotal),goal:25,done:g.cargasTotal>=25},
    {label:"Caja de $30.000 sin quebrar",now:g.money,goal:30000,done:g.money>=30000},
    {label:"Suelo promedio ≥55",now:avgSoil(g),goal:55,done:avgSoil(g)>=55},
    {label:"Sobrevivir 6 años de mandato",now:g.year,goal:6,done:g.year>6}
  ];
}
if(typeof module!=="undefined"&&module.exports){
  module.exports={W,H,TOOLS,DATOS,P,LAYERS,newGame,normalizeGame,build,advanceMonth,loan,payDebt,objectives,avgSoil,count,capacity,laborNeeded,tileAt,aptitudeFor,layerValue,cycleLayer,SPEED_MODES,MONTH_MS,setSpeed,cycleSpeed,tickTime,guidedMissions,claimMissions,educationFor,inspectTile,ensureProgress,balanceEstrategias,flujoTexto,diagnosticoSanitario,alertasSanitarias};
}
/* ---------- capa navegador / Xbox ---------- */
if(typeof document!=="undefined"){
  let g; try{const s=localStorage.getItem("simulacion-de-cultivos")||localStorage.getItem("vereda-viva");g=s?normalizeGame(JSON.parse(s)):newGame();}catch(e){g=newGame();}
  let tool="cafe",cursor={x:6,y:3},timer=null,layer="normal",zoom=1,lastTick=0;
  const $=id=>document.getElementById(id);
  const canvas=$("map"),ctx=canvas.getContext("2d");
  function save(){try{localStorage.setItem("simulacion-de-cultivos",JSON.stringify(g));}catch(e){}}
  function layerColor(c){
    if(c.terrain==="quebrada")return "#2477b8"; if(c.terrain==="bosque")return "#174d26";
    if(layer==="normal")return c.type==="vacio"?("rgb("+(105+c.soil)+","+(140+c.soil/2)+",75)"):TOOLS[c.type].color;
    const v=layerValue(g,c,layer);
    if(layer==="humedad")return "rgb("+(40+v)+","+(100+v)+",220)";
    if(layer==="sanidad")return v>=75?"#43a047":v>=50?"#c9a227":"#c62828";
    if(layer==="aptitud")return v>=85?"#2e7d32":v>=65?"#9ccc65":v>=45?"#ffb300":"#8d6e63";
    return "rgb("+(90+v)+","+(70+v)+",45)";
  }
  function draw(){
    const cw=canvas.width/W*zoom,ch=canvas.height/H*zoom;
    const ox=Math.min(0,Math.max(canvas.width-W*cw,canvas.width/2-(cursor.x+0.5)*cw));
    const oy=Math.min(0,Math.max(canvas.height-H*ch,canvas.height/2-(cursor.y+0.5)*ch));
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle="#10240f";ctx.fillRect(0,0,canvas.width,canvas.height);
    for(const c of g.tiles){
      const x=ox+c.x*cw,y=oy+c.y*ch;
      ctx.fillStyle=layerColor(c);ctx.fillRect(x+1,y+1,cw-2,ch-2);
      ctx.strokeStyle="rgba(0,0,0,.18)";ctx.strokeRect(x+1,y+1,cw-2,ch-2);
      ctx.font=Math.round(ch*0.46)+"px serif";ctx.textAlign="center";ctx.textBaseline="middle";
      if(c.terrain==="quebrada")ctx.fillText("💧",x+cw/2,y+ch/2);
      else if(c.terrain==="bosque")ctx.fillText("🌲",x+cw/2,y+ch/2);
      else if(c.type!=="vacio")ctx.fillText(TOOLS[c.type].icon,x+cw/2,y+ch/2);
      if(layer!=="normal"){ctx.fillStyle="#fff";ctx.font="bold "+Math.max(12,Math.round(ch*0.22))+"px sans-serif";ctx.fillText(String(layerValue(g,c,layer)),x+cw/2,y+ch-12);}
      if(c.trap){ctx.fillStyle="#fff";ctx.font="bold 15px sans-serif";ctx.fillText("🪤",x+13,y+13);}
      if(PARCEL.includes(c.type)&&diagnosticoSanitario(g,c).alertas.length){ctx.fillStyle="#ff5252";ctx.beginPath();ctx.arc(x+cw-9,y+9,6,0,7);ctx.fill();}
    }
    ctx.strokeStyle="#fff";ctx.lineWidth=4;ctx.strokeRect(ox+cursor.x*cw+2,oy+cursor.y*ch+2,cw-4,ch-4);
    ctx.strokeStyle="#111";ctx.lineWidth=1.5;ctx.strokeRect(ox+cursor.x*cw+5,oy+cursor.y*ch+5,cw-10,ch-10);
    const mini=$("minimap"); if(mini){const m=mini.getContext("2d"),mw=mini.width/W,mh=mini.height/H;
      for(const c of g.tiles){m.fillStyle=layerColor(c);m.fillRect(c.x*mw,c.y*mh,mw-1,mh-1);}
      m.strokeStyle="#fff";m.lineWidth=3;m.strokeRect(cursor.x*mw+1,cursor.y*mh+1,mw-2,mh-2);}
  }
  function setLayer(next){layer=next;const b=$("btn-layer");if(b)b.textContent="🗺️ Capa: "+layer+" (C / Y)";const li=$("layerinfo");if(li)li.textContent="Capa "+layer+": valores 0-100 por casilla.";render("Capa visual: "+layer);}
  function render(msg){
    draw();
    $("hud").innerHTML=
      "<b>"+MESES[g.month%12]+" · Año "+g.year+"</b> &nbsp; 💰 $"+g.money+" &nbsp; 🏦 Deuda $"+g.debt+
      " &nbsp; ☕ Precio $"+g.price+" &nbsp; 🌧️ "+g.rain+" mm &nbsp; 👷 "+laborNeeded(g)+"/"+capacity(g)+
      " &nbsp; 🌍 Suelo "+avgSoil(g)+" &nbsp; 📦 "+g.cargasTotal.toFixed(1)+" cargas";
    $("objectives").innerHTML=objectives(g).map(o=>(o.done?"✅ ":"⬜ ")+o.label+" ("+o.now+"/"+o.goal+")").join("<br>");
    const gm=$("missions"); if(gm)gm.innerHTML=guidedMissions(g).map(m=>(m.done?"🏅 ":"⬜ ")+m.label+" ("+m.now+"/"+m.goal+")"+(m.done?"":"<br><small>"+m.hint+"</small>")).join("<br>");
    document.querySelectorAll("[data-speed]").forEach(b=>{b.classList.toggle("sel",b.dataset.speed===g.speed);b.setAttribute("aria-pressed",b.dataset.speed===g.speed?"true":"false");});
    const c=tileAt(g,cursor.x,cursor.y);
    const diag=diagnosticoSanitario(g,c);
    $("tileinfo").textContent="Cursor ("+cursor.x+","+cursor.y+"): "+(c.terrain!=="normal"?c.terrain:c.type)+" · "+c.altitude+" m · pendiente "+c.slope+"% · pH "+c.ph+" · humedad "+Math.round(c.moisture)+" · aptitud café "+c.aptCafe+" / plátano "+c.aptPlatano+" · suelo "+Math.round(c.soil)+" · salud "+c.health+" · broca "+(+c.broca).toFixed(1)+"% (umbral "+P.broca_umbral_accion+"%) · roya "+(+c.roya).toFixed(1)+"% (umbral "+P.roya_umbral_accion+"%) · sigatoka "+(+(c.sigatoka||0)).toFixed(1)+"% · picudo "+(+(c.picudo||0)).toFixed(1)+"% · hojas "+(c.hojas??9)+(c.moko?" · ⚠️ MOKO":"")+" · edad "+c.age+" meses"+(c.trap?" · trampa instalada":"");
    const sanEl=$("sanidad"); if(sanEl){const al=alertasSanitarias(g);
      sanEl.innerHTML="<strong>🩺 Sanidad — problema dominante aquí: "+diag.dominante+" ("+diag.nivel+")</strong><br>"+diag.mensaje+
      "<br><small>Labor que ataca la causa: "+diag.labor+". Alertas en la finca: "+al.length+
      (al.length?" — "+al.slice(0,4).map(a=>a.dominante+" ("+a.x+","+a.y+")").join(", "):"")+". Capa sanidad (Y/C) pinta presión real por cultivo.</small>";}
    $("log").innerHTML=g.log.slice(0,8).map(l=>"<div>"+l+"</div>").join("");
    const eduEl=$("edu"); if(eduEl)eduEl.textContent="💡 "+inspectTile(g,cursor.x,cursor.y).edu;
    const flujoEl=$("flujo"); if(flujoEl)flujoEl.innerHTML="<strong>💸 Flujo de caja del último mes</strong><br>"+flujoTexto(g.flujo)+
      "<br><small>Acumulado: café $"+g.flujoAcum.ingresoCafe+" · plátano $"+g.flujoAcum.ingresoPlatano+" · jornales $"+g.flujoAcum.jornales+" · recolección $"+g.flujoAcum.recoleccion+" · interés $"+g.flujoAcum.interes+"</small>";
    const estEl=$("estrategia"); if(estEl&&!estEl.dataset.done){estEl.dataset.done="1";
      estEl.innerHTML="<strong>⚖️ Café solo vs plátano vs asocio</strong><br>"+balanceEstrategias().map(e=>"<b>"+e.nombre+"</b>: "+e.cuando+". "+e.potencial+". <i>"+e.riesgo+"</i>").join("<br>");}
    if(msg)$("msg").textContent=msg;
    document.querySelectorAll("[data-tool]").forEach(b=>{
      b.classList.toggle("sel",b.dataset.tool===tool);
      b.setAttribute("aria-pressed",b.dataset.tool===tool?"true":"false");
    });
    save();
  }
  function act(fn){const r=fn();render(r.msg+(r.edu?" 💡 "+r.edu:""));return r;}
  function buildHere(){return act(()=>build(g,cursor.x,cursor.y,tool));}
  function nextMonth(){return act(()=>advanceMonth(g));}
  // paleta
  const pal=$("palette");
  Object.entries(TOOLS).forEach(([k,t],i)=>{
    const b=document.createElement("button");b.dataset.tool=k;b.className="tool";
    b.innerHTML=t.icon+" "+t.name+"<small>$"+t.cost+"</small>";b.title=t.desc;
    b.onclick=()=>{tool=k;render(t.name+": "+t.desc);};
    pal.appendChild(b);
  });
  $("btn-month").onclick=nextMonth;
  $("btn-layer").onclick=()=>setLayer(cycleLayer(layer,1));
  $("btn-zoom-in").onclick=()=>{zoom=Math.min(1.8,+(zoom+0.2).toFixed(1));render("Zoom "+zoom+"×");};
  $("btn-zoom-out").onclick=()=>{zoom=Math.max(1,+(zoom-0.2).toFixed(1));render("Zoom "+zoom+"×");};
  const panelDatos=$("datos-libros");
  if(panelDatos)panelDatos.innerHTML="<strong>📚 Datos de tus libros (v0.3.3)</strong><br>"+DATOS.parametros.map(p=>
    "• <b>"+p.id+"</b>: "+p.valor+" "+p.unidad+" <i>["+p.etiqueta+"]</i><br><small>"+p.fuente+" — "+p.uso_en_juego+"</small>").join("<br>");
  const btnDatos=$("btn-datos"); if(btnDatos)btnDatos.onclick=()=>{const d=$("panel-datos");d.hidden=!d.hidden;};
  $("btn-loan").onclick=()=>act(()=>loan(g));
  $("btn-pay").onclick=()=>act(()=>payDebt(g));
  $("btn-reset").onclick=()=>{clearInterval(timer);g=newGame();render("Partida nueva en pausa: cumple las misiones guiadas y pon 1x o 2x.");};
  function applySpeed(mode){const r=setSpeed(g,mode);clearInterval(timer);lastTick=Date.now();
    if(g.speed!=="pausa")timer=setInterval(()=>{const now=Date.now();const t=tickTime(g,now-lastTick);lastTick=now;if(t.months>0)render(t.msg);},200);
    render(r.msg);return r;}
  document.querySelectorAll("[data-speed]").forEach(b=>b.onclick=()=>applySpeed(b.dataset.speed));
  canvas.addEventListener("pointerdown",e=>{
    const r=canvas.getBoundingClientRect();
    const px=(e.clientX-r.left)/r.width*canvas.width,py=(e.clientY-r.top)/r.height*canvas.height;
    const cw=canvas.width/W*zoom,ch=canvas.height/H*zoom;
    const ox=Math.min(0,Math.max(canvas.width-W*cw,canvas.width/2-(cursor.x+0.5)*cw));
    const oy=Math.min(0,Math.max(canvas.height-H*ch,canvas.height/2-(cursor.y+0.5)*ch));
    cursor.x=Math.max(0,Math.min(W-1,Math.floor((px-ox)/cw)));
    cursor.y=Math.max(0,Math.min(H-1,Math.floor((py-oy)/ch)));
    buildHere();
  });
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
    else if(k==="1"){applySpeed("1x");return;}
    else if(k==="2"){applySpeed("2x");return;}
    else if(k==="q"||k==="e"){let i=keys.indexOf(tool);i=(i+(k==="e"?1:-1)+keys.length)%keys.length;tool=keys[i];}
    else if(k==="c"){setLayer(cycleLayer(layer,e.shiftKey?-1:1));return;}
    else if(k==="+"||k==="="){zoom=Math.min(1.8,+(zoom+0.2).toFixed(1));}
    else if(k==="-"||k==="_"){zoom=Math.max(1,+(zoom-0.2).toFixed(1));}
    else return;
    render();
  });
  // mando Xbox: stick/cruceta mueve, A construye, B demoler, X mes, Y capa, LT/RT zoom, LB/RB herramienta
  let padPrev=[],padTick=0;
  function pollPad(){
    const p=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean);
    if(p){
      const b=p.buttons.map(x=>x.pressed),edge=i=>b[i]&&!padPrev[i];
      padTick++;
      if(padTick%9===0){
        if(b[14]||p.axes[0]<-0.6)cursor.x=Math.max(0,cursor.x-1);
        if(b[15]||p.axes[0]>0.6)cursor.x=Math.min(W-1,cursor.x+1);
        if(b[12]||p.axes[1]<-0.6)cursor.y=Math.max(0,cursor.y-1);
        if(b[13]||p.axes[1]>0.6)cursor.y=Math.min(H-1,cursor.y+1);
        if(b[12]||b[13]||b[14]||b[15]||Math.abs(p.axes[0])>0.6||Math.abs(p.axes[1])>0.6)render();
      }
      if(edge(0))buildHere();
      if(edge(1)){const old=tool;tool="demoler";buildHere();tool=old;render();}
      if(edge(2))nextMonth();
      if(edge(9))applySpeed(SPEED_MODES[(SPEED_MODES.indexOf(g.speed)+1)%SPEED_MODES.length]);
      if(edge(8))applySpeed("pausa");
      if(edge(3))setLayer(cycleLayer(layer,1));
      if(edge(6)){zoom=Math.max(1,+(zoom-0.2).toFixed(1));render("Zoom "+zoom+"×");}
      if(edge(7)){zoom=Math.min(1.8,+(zoom+0.2).toFixed(1));render("Zoom "+zoom+"×");}
      if(edge(4)||edge(5)){let i=keys.indexOf(tool);i=(i+(edge(5)?1:-1)+keys.length)%keys.length;tool=keys[i];render(TOOLS[tool].name+": "+TOOLS[tool].desc);}
      padPrev=b;
    }
    requestAnimationFrame(pollPad);
  }
  if(typeof window!=="undefined")window.__game={get state(){return g;},balanceEstrategias,flujoTexto:()=>flujoTexto(g.flujo),buildAt:(x,y,t)=>{cursor={x,y};tool=t;return buildHere();},
    advanceMonth:nextMonth,loan:()=>act(()=>loan(g)),render,tools:TOOLS,setSpeed:applySpeed,guidedMissions:()=>guidedMissions(g),inspectTile:(x,y)=>inspectTile(g,x,y)};
  if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
  render("⏸ En pausa. Misión 1: llega a 3 parcelas con plátano/asocio. Mando: A construye, X mes, Menu velocidad, LB/RB herramienta.");
  pollPad();
}
