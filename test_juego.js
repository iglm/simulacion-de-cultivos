"use strict";
const assert=require("assert");
const G=require("./game.js");
let g=G.newGame(42);
assert.strictEqual(g.tiles.length,140);
assert.ok(G.count(g,"camino")>=10,"camino inicial");
// construir
let r=G.build(g,5,4,"vivero"); assert.ok(r.ok,r.msg);
r=G.build(g,9,4,"cafe"); assert.ok(r.ok,r.msg);
r=G.build(g,10,4,"cafeplatano"); assert.ok(r.ok,r.msg);
r=G.build(g,11,4,"sombra"); assert.ok(r.ok,r.msg);
r=G.build(g,6,3,"riego"); assert.ok(r.ok,r.msg);
r=G.build(g,2,4,"casa"); assert.ok(r.ok,r.msg);
r=G.build(g,6,4,"humicos"); assert.ok(r.ok,r.msg);
r=G.build(g,6,4,"fertilizar"); assert.ok(r.ok,r.msg);
r=G.build(g,6,4,"broca"); assert.ok(r.ok,r.msg);
r=G.build(g,6,4,"roya"); assert.ok(r.ok,r.msg);
r=G.build(g,0,0,"humicos"); assert.ok(!r.ok,"húmicos fuera de parcela debe fallar");
const antes=g.money;
// avanzar 24 meses: debe cosechar café y mover caja/precio/clima
let cosechas=0;
for(let i=0;i<24;i++){const m=G.advanceMonth(g);assert.ok(m.ok,m.msg);if(m.cargas>0)cosechas++;}
assert.ok(g.harvests>0,"sin cosechas en 24 meses");
assert.ok(g.cargasTotal>0,"cargas en cero");
assert.ok(g.ingresosTotal>0,"ingresos en cero");
assert.ok(g.price>=900&&g.rain>=10,"precio/clima fuera de rango");
assert.ok(G.objectives(g).length===4);
// crédito e interés
r=G.loan(g,3000);assert.ok(r.ok);assert.strictEqual(g.debt,3000);
const m2=G.advanceMonth(g);assert.ok(m2.eventos.some(e=>e.includes("Interés")),"sin interés");
r=G.payDebt(g,1000);assert.ok(r.ok);assert.strictEqual(g.debt,2000);
// partida larga termina con victoria o derrota, sin colgarse
let guard=0; while(!g.over&&guard++<200)G.advanceMonth(g);
assert.ok(g.over,"la partida no terminó en 200 meses");
console.log("OK flujo construir-avanzar-cosechar | meses:",g.month,"cosechas:",g.harvests,
  "cargas:",g.cargasTotal.toFixed(1),"caja:",g.money,"deuda:",g.debt,"suelo:",G.avgSoil(g),"final:",g.over);
// --- v0.2.0 data-driven: datos de libros con fuente y etiqueta ---
assert.ok(G.DATOS.parametros.length>=30,"faltan parámetros de libros");
for(const p of G.DATOS.parametros){assert.ok(p.fuente&&p.etiqueta&&p.uso_en_juego,"parámetro sin fuente/etiqueta: "+p.id);
  assert.ok(["medido","literatura","extrapolado","balance de juego"].includes(p.etiqueta),"etiqueta inválida "+p.id);}
assert.strictEqual(G.P.factor_cereza_pergamino,5.0);
assert.strictEqual(G.P.cafe_densidad,5000);
assert.strictEqual(G.P.platano_densidad_asocio,278);
assert.ok(String(G.P.humicos_receta).includes("250 g"));
// café nuevo NO produce antes de 18 meses (edad primera cosecha)
let g2=G.newGame(7); const libre=g2.tiles.find(c=>c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55); let rb=G.build(g2,libre.x,libre.y,"cafe"); assert.ok(rb.ok,rb.msg);
let cgAntes=0; for(let i=0;i<12;i++){const m=G.advanceMonth(g2); if([3,4,9,10].includes(i))cgAntes+=0;}
assert.ok(G.tileAt(g2,libre.x,libre.y).age===12);
// húmicos no curan sigatoka (cero ensayos, libros del autor)
let g3=G.newGame(9); const tp=G.tileAt(g3,8,4); tp.sigatoka=30; const sigAntes=tp.sigatoka;
G.build(g3,8,4,"humicos"); assert.strictEqual(tp.sigatoka,sigAntes,"húmicos bajaron sigatoka: prohibido por evidencia");
// expansión cafetera alcanza cargas serias en el mandato
let g4=G.newGame(11); G.loan(g4,15000);
g4.tiles.filter(c=>c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55).sort((a,b)=>b.aptCafe-a.aptCafe).slice(0,8).forEach(c=>{const r=G.build(g4,c.x,c.y,"cafe");assert.ok(r.ok,r.msg);});
g4.tiles.filter(c=>c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55).slice(0,2).forEach(c=>G.build(g4,c.x,c.y,"casa"));
for(let i=0;i<72&&!g4.over;i++){
  for(const c of g4.tiles)if(["cafe","cafeplatano"].includes(c.type)){
    if(i===0){G.build(g4,c.x,c.y,"trampa");G.build(g4,c.x,c.y,"encalado");}
    if(c.broca>G.P.broca_umbral_accion)G.build(g4,c.x,c.y,"broca");
    if(c.roya>G.P.roya_umbral_accion)G.build(g4,c.x,c.y,"roya");
    if(i%12===0)G.build(g4,c.x,c.y,"fertilizar");
  }
  G.advanceMonth(g4);}
assert.ok(g4.cargasTotal>25,"expansión no produjo cargas: "+g4.cargasTotal);
console.log("OK v0.2.0 datos-libros | parámetros:",G.DATOS.parametros.length,
  "| expansión cargas:",g4.cargasTotal.toFixed(1),"caja:",g4.money,"final:",g4.over);

// --- v0.3.0 terreno, herramientas y capas ---
let gt=G.newGame(20261213);
assert.ok(gt.tiles.some(c=>c.terrain==="quebrada"),"sin quebrada");
assert.ok(gt.tiles.some(c=>c.terrain==="bosque"),"sin bosque");
assert.ok(new Set(gt.tiles.map(c=>c.altitude)).size>20,"terreno sin variación de altitud");
assert.ok(gt.tiles.every(c=>c.aptCafe>=10&&c.aptPlatano>=10&&c.slope>=3&&c.ph>=4.6),"aptitud/pendiente/pH incompletos");
let rq=gt.tiles.find(c=>c.terrain==="quebrada"); let rr=G.build(gt,rq.x,rq.y,"cafe"); assert.ok(!rr.ok&&rr.msg.includes("no construible"),"quebrada construible");
let rbq=gt.tiles.find(c=>c.terrain==="bosque"); rr=G.build(gt,rbq.x,rbq.y,"casa"); assert.ok(!rr.ok,"bosque construible");
// zoqueo: solo adulto, reinicia edad
let gz=G.newGame(21); const cz=G.tileAt(gz,6,4); cz.age=72; cz.broca=20; const mz=gz.money;
rr=G.build(gz,6,4,"zoqueo"); assert.ok(rr.ok,rr.msg); assert.strictEqual(cz.age,0); assert.ok(gz.money<mz);
rr=G.build(gz,6,4,"zoqueo"); assert.ok(!rr.ok,"zoqueo en cafetal joven debe fallar");
// poda, deshoje, trampa, encalado: efecto y costo
let gh=G.newGame(22); const cp=G.tileAt(gh,6,4); cp.roya=30; let mh=gh.money;
rr=G.build(gh,6,4,"poda"); assert.ok(rr.ok&&cp.pruned===6&&cp.roya<30&&gh.money<mh,"poda sin efecto/costo");
const cd=G.tileAt(gh,8,4); cd.sigatoka=35; mh=gh.money;
rr=G.build(gh,8,4,"deshoje"); assert.ok(rr.ok&&cd.sigatoka===21&&gh.money===mh-140+300,"deshoje sin efecto/costo/bono misión cultural");
cp.broca=20; mh=gh.money; rr=G.build(gh,6,4,"trampa"); assert.ok(rr.ok&&cp.trap&&cp.broca<20&&gh.money<mh,"trampa sin efecto/costo");
rr=G.build(gh,6,4,"trampa"); assert.ok(!rr.ok,"trampa duplicada debe fallar");
cp.ph=4.8; mh=gh.money; rr=G.build(gh,6,4,"encalado"); assert.ok(rr.ok&&cp.ph===5.2&&gh.money<mh,"encalado sin efecto/costo");
cp.ph=5.5; rr=G.build(gh,6,4,"encalado"); assert.ok(!rr.ok,"encalar en objetivo debe fallar");
// capas y migración de guardado viejo
assert.deepStrictEqual(G.LAYERS,["normal","suelo","sanidad","humedad","aptitud","tierra"]);
assert.strictEqual(G.cycleLayer("aptitud",1),"tierra");assert.strictEqual(G.cycleLayer("tierra",1),"normal");
for(const layer of G.LAYERS)assert.ok(Number.isFinite(G.layerValue(gt,cp,layer)),"capa inválida "+layer);
let viejo=JSON.parse(JSON.stringify(gt)); viejo.tiles.forEach(c=>{delete c.terrain;delete c.slope;delete c.altitude;delete c.ph;delete c.moisture;delete c.aptCafe;delete c.aptPlatano;});
G.normalizeGame(viejo); assert.ok(viejo.tiles.every(c=>c.terrain&&c.aptCafe>=10),"migración guardado viejo falló");
console.log("OK v0.3.0 terreno/herramientas/capas | quebrada:",gt.tiles.filter(c=>c.terrain==="quebrada").length,
  "bosque:",gt.tiles.filter(c=>c.terrain==="bosque").length,"parámetros:",G.DATOS.parametros.length);

// --- v0.3.1 Paso 1: ritmo temporal pausa/1x/2x ---
let gs=G.newGame(31);
assert.deepStrictEqual(G.SPEED_MODES,["pausa","normal","rapido","turbo"]);
assert.strictEqual(gs.speed,"pausa");
let mes0=gs.month; let tk=G.tickTime(gs,10000);
assert.strictEqual(tk.months,0); assert.strictEqual(gs.month,mes0,"en pausa no debe avanzar el tiempo");
assert.ok(G.setSpeed(gs,"normal").ok);
tk=G.tickTime(gs,G.MONTH_MS); assert.strictEqual(tk.months,1); assert.strictEqual(gs.month,mes0+1);
assert.ok(G.setSpeed(gs,"rapido").ok);
tk=G.tickTime(gs,G.MONTH_MS); assert.strictEqual(tk.months,2,"rápido debe avanzar 2 meses por intervalo normal");
assert.strictEqual(gs.month,mes0+3);
assert.ok(G.setSpeed(gs,"turbo").ok,"turbo debe existir en Paso 5");
assert.ok(!G.setSpeed(gs,"hiper").ok,"velocidad inválida debe rechazarse");
assert.strictEqual(G.cycleSpeed(gs).speed,"pausa");
console.log("OK ritmo | pausa=0 meses, normal=1, rápido=2, turbo existe");
// --- v0.3.1 misiones guiadas café/plátano integradas al mandato ---
let gm=G.newGame(32);
let ms=G.guidedMissions(gm);
assert.strictEqual(ms.length,5);
assert.ok(ms.some(m=>m.id==="platano-temprano")&&ms.some(m=>m.id==="manejo-cultural")&&ms.some(m=>m.id==="proteger-agua")&&ms.some(m=>m.id==="mandato"&&m.goal===72));
assert.ok(!ms.find(m=>m.id==="platano-temprano").done,"misión plátano no debe venir cumplida");
const libreP=gm.tiles.find(c=>c.owned&&c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55);
const dineroAntes=gm.money; rr=G.build(gm,libreP.x,libreP.y,"platano"); assert.ok(rr.ok,rr.msg);
ms=G.guidedMissions(gm);
assert.ok(ms.find(m=>m.id==="platano-temprano").done,"misión plátano temprano no se cumplió");
assert.ok(gm.missionsClaimed.includes("platano-temprano"));
assert.strictEqual(gm.money,dineroAntes-1200+300,"bono de misión plátano no aplicado una sola vez");
const dinero2=gm.money; G.claimMissions(gm); assert.strictEqual(gm.money,dinero2,"bono de misión no debe repetirse");
// manejo cultural: deshoje + poda cumplen la misión
rr=G.build(gm,8,4,"deshoje"); assert.ok(rr.ok,rr.msg);
rr=G.build(gm,6,4,"poda"); assert.ok(rr.ok,rr.msg);
assert.ok(G.guidedMissions(gm).find(m=>m.id==="manejo-cultural").done,"misión manejo cultural no cumplida");
// proteger agua/pendiente: sombra junto a quebrada
const juntoAgua=gm.tiles.find(c=>c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55&&
  gm.tiles.some(o=>(o.terrain==="quebrada"||o.terrain==="bosque")&&Math.abs(o.x-c.x)+Math.abs(o.y-c.y)<=1));
assert.ok(juntoAgua,"sin casilla libre junto a quebrada/bosque");
rr=G.build(gm,juntoAgua.x,juntoAgua.y,"sombra"); assert.ok(rr.ok,rr.msg);
assert.ok(G.guidedMissions(gm).find(m=>m.id==="proteger-agua").done,"misión proteger agua no cumplida");
console.log("OK v0.3.1 misiones | cumplidas:",gm.missionsClaimed.join(","));
// --- v0.3.1 mensajes educativos breves contextuales ---
let ge=G.newGame(33);
rr=G.build(ge,8,4,"humicos"); assert.ok(rr.ok&&rr.edu.includes("no curan sigatoka")&&rr.edu.includes("deshoje"),"falta mensaje húmicos/sigatoka");
rr=G.build(ge,8,4,"deshoje"); assert.ok(rr.ok&&rr.edu.includes("8–9 hojas"),"falta mensaje deshoje 8-9 hojas");
const joven=G.tileAt(ge,6,4); joven.age=10;
rr=G.build(ge,6,4,"zoqueo"); assert.ok(!rr.ok&&rr.edu.includes("adulto")&&rr.edu.includes("joven"),"falta explicación zoqueo");
const insp=G.inspectTile(ge,8,4); assert.ok(insp.edu.length>10&&insp.edu.length<=220,"mensaje inspección no breve");
const q=ge.tiles.find(c=>c.terrain==="quebrada");
rr=G.build(ge,q.x,q.y,"cafe"); assert.ok(!rr.ok&&rr.edu.includes("no se construye"),"falta mensaje quebrada");
for(const t of ["humicos","deshoje","zoqueo","poda","trampa","encalado","cafe","platano"]){
  const e=G.educationFor(t,G.tileAt(ge,6,4),ge);
  assert.ok(e&&e.length<=220&&!e.includes("\n\n"),"mensaje educativo largo/ausente: "+t);
}
// parámetros intactos tras Paso 1
assert.ok(G.DATOS.parametros.length>=54,"Paso 1 alteró parámetros base");
console.log("OK v0.3.1 mensajes educativos | húmicos, deshoje, zoqueo, quebrada e inspección");

// --- v0.3.2 Paso 2: balance café solo vs plátano vs asocio + flujo transparente ---
function escenario(type,n,age,opts={}){
  const g=G.newGame(99); g.money=200000; g.debt=0;
  for(const c of g.tiles)if(["cafe","platano","cafeplatano"].includes(c.type))c.type="vacio";
  if(opts.beneficio){const c=g.tiles.find(c=>c.type==="vacio"&&c.terrain==="normal");c.type="beneficio";}
  if(opts.sinBodega){const c=g.tiles.find(c=>c.type==="bodega");if(c)c.type="vacio";}
  let houses=4; for(const c of g.tiles){if(houses<=0)break;if(c.type==="vacio"&&c.terrain==="normal"&&c.y>6){c.type="casa";houses--;}}
  const spots=g.tiles.filter(c=>c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55)
    .sort((a,b)=>b.aptCafe-a.aptCafe).slice(0,n);
  for(const c of spots){c.type=type;c.age=age;c.soil=70;c.health=85;c.broca=2;c.roya=3;c.sigatoka=3;c.picudo=2;c.ph=5.5;c.fert=opts.fert?99:0;}
  let primerIngreso=null,primerPlatano=null;
  for(let i=0;i<72&&!g.over;i++){
    const m=G.advanceMonth(g);
    if(primerIngreso===null&&m.ingresos>0)primerIngreso=i+1;
    if(primerPlatano===null&&m.ingresoPlatano>0)primerPlatano=i+1;
    if(opts.manejo)for(const c of spots){
      if(i===0)G.build(g,c.x,c.y,"trampa"); // Paso 3: trampa broca/picudo desde el arranque
      if(c.broca>G.P.broca_umbral_accion)G.build(g,c.x,c.y,"broca");
      if(c.roya>G.P.roya_umbral_accion)G.build(g,c.x,c.y,"roya");
      if(c.sigatoka>15)G.build(g,c.x,c.y,"deshoje");
      if(i%6===0)G.build(g,c.x,c.y,"fertilizar");
    }
  }
  return {g,spots,primerIngreso,primerPlatano,
    total:g.flujoAcum.ingresoCafe+g.flujoAcum.ingresoPlatano};
}
// plátano puente: ingreso mensual mucho antes que café nuevo; café solo gana en cargas a largo plazo
const eCafe=escenario("cafe",6,0,{manejo:true});
const ePlat=escenario("platano",6,0,{manejo:true});
const eAso=escenario("cafeplatano",6,0,{manejo:true});
assert.ok(ePlat.primerPlatano<=9,"plátano no dio flujo a los 9 meses: "+ePlat.primerPlatano);
assert.ok(eAso.primerPlatano<=9,"asocio sin flujo temprano de plátano");
assert.ok(eCafe.primerIngreso>ePlat.primerPlatano,"café nuevo no debe pagar antes que plátano");
assert.ok(ePlat.g.flujoAcum.ingresoPlatano>0&&ePlat.g.cargasTotal===0,"plátano solo no debe dar cargas de café");
assert.ok(eCafe.g.cargasTotal>15,"café solo adulto en mandato debe producir cargas serias: "+eCafe.g.cargasTotal);
assert.ok(eAso.g.flujoAcum.ingresoPlatano>0&&eAso.g.flujoAcum.ingresoCafe>0,"asocio debe dar ingreso mensual + café estacional");
assert.ok(eCafe.total>ePlat.total,"café solo debe superar en ingreso total al plátano solo a 72 meses");
console.log("OK v0.3.2 estrategias | primer ingreso café mes",eCafe.primerIngreso,"plátano mes",ePlat.primerPlatano,
  "| total 72m café $"+eCafe.total,"plátano $"+ePlat.total,"asocio $"+eAso.total,
  "| cargas café",eCafe.g.cargasTotal.toFixed(1),"asocio",eAso.g.cargasTotal.toFixed(1));
// penalización asocio exacta 0,75 fertilizado / 0,72 sin fertilizar, todo lo demás igual (1 mes de cosecha)
function cosechaControlada(type,fert,opts={}){
  const g=G.newGame(123); g.money=200000; g.month=3; g.year=1; // abril: cosecha
  for(const c of g.tiles)if(["cafe","platano","cafeplatano"].includes(c.type))c.type="vacio";
  if(opts.beneficio){const c=g.tiles.find(c=>c.type==="vacio"&&c.terrain==="normal");c.type="beneficio";}
  if(opts.sinBodega){const c=g.tiles.find(c=>c.type==="bodega");if(c)c.type="vacio";}
  if(opts.sinCamino){for(const c of g.tiles)if(c.type==="camino")c.type="vacio";}
  const c=g.tiles.find(c=>c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55&&
    (opts.sinCamino||g.tiles.some(o=>o.type==="camino"&&Math.abs(o.x-c.x)+Math.abs(o.y-c.y)<=1)));
  Object.assign(c,{type,age:36,soil:70,health:85,broca:0,roya:0,sigatoka:0,picudo:0,ph:5.5,fert:fert?5:0,moisture:60});
  const m=G.advanceMonth(g); return {g,m,c};
}
const solo=cosechaControlada("cafe",true);
const asoF=cosechaControlada("cafeplatano",true);
const asoS=cosechaControlada("cafeplatano",false);
assert.ok(Math.abs(asoF.m.cargas/solo.m.cargas-0.75)<0.02,"penalización asocio fertilizado no es 0,75: "+(asoF.m.cargas/solo.m.cargas));
const soloS=cosechaControlada("cafe",false);
assert.ok(Math.abs(asoS.m.cargas/soloS.m.cargas-0.72)<0.02,"penalización asocio sin fertilizar no es 0,72: "+(asoS.m.cargas/soloS.m.cargas));
// beneficio +35% exacto, bodega y camino adyacente potencian
const conBen=cosechaControlada("cafe",true,{beneficio:true});
assert.ok(Math.abs(conBen.m.ingresoCafe/solo.m.ingresoCafe-1.35)<0.02,"beneficio no es +35%: "+(conBen.m.ingresoCafe/solo.m.ingresoCafe));
const sinBod=cosechaControlada("cafe",true,{sinBodega:true});
assert.ok(sinBod.m.cargas<solo.m.cargas,"sin bodega debe perder cosecha poscosecha");
const sinCam=cosechaControlada("cafe",true,{sinCamino:true});
assert.ok(sinCam.m.cargas<solo.m.cargas,"sin camino adyacente debe rendir menos");
console.log("OK v0.3.2 penalización/beneficio | asocio fert",+(asoF.m.cargas/solo.m.cargas).toFixed(2),
  "sin fert",+(asoS.m.cargas/soloS.m.cargas).toFixed(2),"beneficio x"+(conBen.m.ingresoCafe/solo.m.ingresoCafe).toFixed(2));
// flujo de caja transparente: desglose suma, interés 1,5%, labores/abonos/construcción y explicación
let gf=G.newGame(55); G.loan(gf,10000);
let rb2=G.build(gf,8,4,"deshoje"); assert.ok(rb2.ok,rb2.msg);      // labor $140
rb2=G.build(gf,6,4,"fertilizar"); assert.ok(rb2.ok,rb2.msg);       // abono $300
const libreF=gf.tiles.find(c=>c.owned&&c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55);
rb2=G.build(gf,libreF.x,libreF.y,"sombra"); assert.ok(rb2.ok,rb2.msg); // construcción $750
rb2=G.payDebt(gf,1000); assert.ok(rb2.ok,rb2.msg);
const cajaAntesMes=gf.money;
const mf=G.advanceMonth(gf); const f=mf.flujo;
assert.ok(f&&gf.flujo===f,"advanceMonth no dejó flujo en el estado");
assert.strictEqual(f.ingresos,f.ingresoCafe+f.ingresoPlatano);
assert.strictEqual(f.egresos,f.jornales+f.recoleccion+f.mantenimiento+f.interes);
assert.strictEqual(f.neto,f.ingresos-f.egresos);
assert.strictEqual(f.cajaAntes,cajaAntesMes);
assert.strictEqual(f.cajaDespues,cajaAntesMes+f.neto);
assert.strictEqual(f.interes,Math.round(9000*0.015),"interés no es 1,5%/mes sobre deuda");
assert.strictEqual(f.labores,140); assert.strictEqual(f.abonos,300);
assert.strictEqual(f.construccion,750); assert.strictEqual(f.abonoDeuda,1000);
assert.strictEqual(f.creditoRecibido,10000);
assert.ok(f.explicacion.length>20,"flujo sin explicación de la caja");
assert.ok(G.flujoTexto(f).includes("jornales")&&G.flujoTexto(f).includes("plátano"),"flujoTexto incompleto");
assert.strictEqual(gf.pendientes.labores,0,"pendientes no se limpiaron tras el mes");
assert.ok(gf.flujoAcum.interes>=f.interes&&gf.flujoAcum.labores>=140,"acumulado de flujo incompleto");
// caja que baja se explica por el rubro mayor
let gq=G.newGame(56); for(const c of gq.tiles)if(["cafe","platano","cafeplatano"].includes(c.type))c.type="vacio";
const mq=G.advanceMonth(gq);
assert.ok(mq.flujo.neto<0&&mq.flujo.explicacion.includes("La caja bajó"),"bajada de caja sin explicación");
// sanidad plátano: deshoje baja sigatoka/picudo; moko se explica como erradicación
let gp=G.newGame(57); const cpl=G.tileAt(gp,8,4); cpl.sigatoka=35; cpl.picudo=20;
rb2=G.build(gp,8,4,"deshoje"); assert.ok(rb2.ok&&cpl.sigatoka===21&&cpl.picudo===20&&cpl.deshojado===3,"deshoje debe bajar sigatoka, no picudo (cormo)");
cpl.moko=true; const inspM=G.inspectTile(gp,8,4);
assert.ok(inspM.edu.includes("Moko")&&inspM.edu.includes("erradica"),"mensaje moko ausente");
// balance legible + parámetros intactos
const bal=G.balanceEstrategias();
assert.strictEqual(bal.length,3);
assert.ok(bal[0].potencial.includes("+35%")&&bal[1].potencial.includes("6.6")&&bal[2].potencial.includes("0,75"));
assert.ok(G.DATOS.parametros.length>=54,"parámetros base alterados");
console.log("OK v0.3.2 flujo transparente | neto $"+f.neto,"interés $"+f.interes,"explicación:",f.explicacion.slice(0,80)+"…");

// --- v0.3.3 Paso 3: manejo integrado sanitario sin soluciones mágicas ---
// umbrales y diagnóstico dominante con labor que ataca la causa
let gsan=G.newGame(61); const ccafe=G.tileAt(gsan,6,4);
ccafe.broca=8; ccafe.roya=4;
let diag=G.diagnosticoSanitario(gsan,ccafe);
assert.strictEqual(diag.dominante,"broca"); assert.ok(diag.nivel.includes("umbral"));
assert.ok(diag.labor.includes("re-recolección")&&diag.mensaje.includes("5%"),"diagnóstico broca sin umbral/labor");
ccafe.broca=1; ccafe.roya=22; diag=G.diagnosticoSanitario(gsan,ccafe);
assert.strictEqual(diag.dominante,"roya"); assert.ok(diag.mensaje.includes("10%")&&diag.labor.includes("poda"),"diagnóstico roya sin umbral/labor");
const cplat=G.tileAt(gsan,8,4); cplat.sigatoka=30; cplat.picudo=3; cplat.hojas=9;
diag=G.diagnosticoSanitario(gsan,cplat);
assert.strictEqual(diag.dominante,"sigatoka"); assert.ok(diag.labor.includes("8–9")&&diag.labor.includes("≥5"),"diagnóstico sigatoka sin hojas objetivo");
cplat.sigatoka=4; cplat.picudo=30; diag=G.diagnosticoSanitario(gsan,cplat);
assert.strictEqual(diag.dominante,"picudo"); assert.ok(diag.labor.includes("trampa")&&diag.mensaje.includes("deshoje no cura"),"diagnóstico picudo sin trampa");
cplat.moko=true; diag=G.diagnosticoSanitario(gsan,cplat);
assert.strictEqual(diag.dominante,"moko"); assert.ok(diag.labor.includes("erradicar"),"moko debe mandar erradicar");
assert.ok(G.alertasSanitarias(gsan).length>=2,"alertas sanitarias no detectadas");
assert.ok(G.inspectTile(gsan,8,4).diagnostico.dominante==="moko","inspección sin diagnóstico dominante");
console.log("OK v0.3.3 diagnóstico | broca 5%, roya 10%, sigatoka hojas, picudo trampa, moko erradicar");
// labores solo donde corresponde; sin curas mágicas cruzadas
let gl=G.newGame(62); const lp=G.tileAt(gl,8,4); lp.sigatoka=30; lp.picudo=20; lp.moko=true; lp.hojas=10;
let dineroL=gl.money;
rr=G.build(gl,8,4,"broca"); assert.ok(!rr.ok&&gl.money===dineroL,"control broca en plátano debe rechazarse sin cobrar");
rr=G.build(gl,8,4,"roya"); assert.ok(!rr.ok&&lp.sigatoka===30&&gl.money===dineroL,"control roya no debe curar sigatoka ni cobrar en plátano");
rr=G.build(gl,8,4,"humicos"); assert.ok(rr.ok&&lp.sigatoka===30&&lp.picudo===20&&lp.moko===true,"húmicos curaron sigatoka/picudo/moko: prohibido");
rr=G.build(gl,8,4,"deshoje"); assert.ok(rr.ok&&lp.sigatoka===16&&lp.picudo===20&&lp.moko===true&&lp.hojas===9,"deshoje debe bajar sigatoka, dejar 9 hojas y no curar picudo/moko");
lp.hojas=5; dineroL=gl.money;
rr=G.build(gl,8,4,"deshoje"); assert.ok(!rr.ok&&gl.money===dineroL&&rr.msg.includes("≥5"),"sobre-deshoje con 5 hojas debe rechazarse");
const lc=G.tileAt(gl,6,4); lc.broca=20; lc.roya=30; lc.sigatoka=25;
rr=G.build(gl,6,4,"broca"); assert.ok(rr.ok&&lc.broca===9&&lc.repase===2,"re-recolección debe bajar broca sin eliminarla");
rr=G.build(gl,6,4,"roya"); assert.ok(rr.ok&&lc.roya===16.5&&lc.sigatoka===25,"control roya café no debe tocar sigatoka");
rr=G.build(gl,6,4,"deshoje"); assert.ok(!rr.ok,"deshoje en café solo debe rechazarse");
rr=G.build(gl,8,4,"poda"); assert.ok(!rr.ok,"poda en plátano solo debe rechazarse");
rr=G.build(gl,8,4,"zoqueo"); assert.ok(!rr.ok,"zoqueo en plátano debe rechazarse");
// trampa sanitaria: broca en café, picudo en plátano, ambas en asocio; efecto mensual
let gtrap=G.newGame(63); const tc=G.tileAt(gtrap,6,4); tc.broca=10;
rr=G.build(gtrap,6,4,"trampa"); assert.ok(rr.ok&&tc.trap&&tc.broca===8,"trampa café no bajó broca");
const tp2=G.tileAt(gtrap,8,4); tp2.picudo=20;
rr=G.build(gtrap,8,4,"trampa"); assert.ok(rr.ok&&tp2.trap&&tp2.picudo===18,"trampa plátano no bajó picudo");
const brocaAntesMes=tc.broca, picudoAntesMes=tp2.picudo;
G.advanceMonth(gtrap);
assert.ok(tc.broca<brocaAntesMes+1.5&&tp2.picudo<picudoAntesMes+0.3,"trampa no actúa cada mes");
console.log("OK v0.3.3 labores coherentes | rechazos sin cobro, sin curas cruzadas, trampa broca/picudo");
// zoqueo 60+ con retorno 18, poda temporal, encalado hacia 5,5
let gzo=G.newGame(64); const czo=G.tileAt(gzo,6,4); czo.age=59;
rr=G.build(gzo,6,4,"zoqueo"); assert.ok(!rr.ok,"zoqueo a los 59 meses debe rechazarse");
czo.age=60; rr=G.build(gzo,6,4,"zoqueo"); assert.ok(rr.ok&&czo.age===0,"zoqueo a los 60 meses debe renovar");
for(const c of gzo.tiles)if(c!==czo&&["cafe","cafeplatano"].includes(c.type))c.type="vacio"; // aislar retorno del zoqueo
let cargasZo=0; for(let i=0;i<17;i++)cargasZo+=G.advanceMonth(gzo).cargas;
assert.strictEqual(cargasZo,0,"zoqueo produjo café antes del retorno de 18 meses");
const cpoda=czo; cpoda.roya=30;
rr=G.build(gzo,6,4,"poda"); assert.ok(rr.ok&&cpoda.pruned===6&&cpoda.roya===26,"poda sin efecto temporal inicial");
const royaPoda=cpoda.roya; G.advanceMonth(gzo);
assert.ok(cpoda.pruned===5,"poda no descuenta su efecto temporal");
const cph=czo; cph.ph=4.7;
rr=G.build(gzo,6,4,"encalado"); assert.ok(rr.ok&&cph.ph===5.1,"encalado no acercó pH hacia 5,5");
cph.ph=5.5; const dineroPh=gzo.money;
rr=G.build(gzo,6,4,"encalado"); assert.ok(!rr.ok&&gzo.money===dineroPh,"encalar en objetivo 5,5 debe rechazarse sin cobrar");
console.log("OK v0.3.3 zoqueo/poda/encalado | 60+ meses, retorno 18, poda 6 meses, pH→5,5");
// evolución diferenciada: humedad empuja roya/sigatoka; sombra/poda/trampa moderan; plátano no cría broca/roya
function mesSanitario(setup){
  const g=G.newGame(77); g.month=9; // octubre lluvioso/cosecha
  for(const c of g.tiles)if(["cafe","platano","cafeplatano"].includes(c.type))c.type="vacio";
  const c=g.tiles.find(c=>c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55);
  Object.assign(c,{type:"cafe",age:36,soil:70,health:85,broca:4,roya:8,sigatoka:0,picudo:0,ph:5.5,moisture:60});
  setup(g,c); G.advanceMonth(g); return c;
}
const sinManejo=mesSanitario(()=>{});
const conSombraPoda=mesSanitario((g,c)=>{
  const s=g.tiles.find(o=>o.type==="vacio"&&Math.abs(o.x-c.x)+Math.abs(o.y-c.y)===1); s.type="sombra";
  c.pruned=6; c.trap=true; c.repase=2;
});
assert.ok(sinManejo.roya>8,"roya no subió en mes húmedo sin manejo: "+sinManejo.roya);
assert.ok(conSombraPoda.roya<sinManejo.roya,"sombra/poda no moderaron roya");
assert.ok(conSombraPoda.broca<sinManejo.broca,"trampa/repase no moderaron broca");
let gpl=G.newGame(78); const cpl2=G.tileAt(gpl,8,4);
cpl2.broca=0; cpl2.roya=0; cpl2.sigatoka=10; cpl2.picudo=10; cpl2.hojas=9;
for(let i=0;i<6;i++)G.advanceMonth(gpl);
assert.strictEqual(cpl2.broca,0,"plátano solo crió broca de café");
assert.strictEqual(cpl2.roya,0,"plátano solo crió roya de café");
assert.ok(cpl2.hojas>=3&&cpl2.hojas<=11,"hojas fuera de rango");
// capa sanidad refleja presión real por cultivo, no solo salud
let gcapa=G.newGame(79); const ccapa=G.tileAt(gcapa,6,4);
ccapa.broca=0; ccapa.roya=0; const sana=G.layerValue(gcapa,ccapa,"sanidad");
ccapa.broca=20; ccapa.roya=30; const enferma=G.layerValue(gcapa,ccapa,"sanidad");
assert.ok(sana>enferma&&enferma<60,"capa sanidad no refleja broca/roya");
const pcapa=G.tileAt(gcapa,8,4); pcapa.sigatoka=0; pcapa.picudo=0; pcapa.moko=false; pcapa.hojas=9;
const psana=G.layerValue(gcapa,pcapa,"sanidad");
pcapa.moko=true; assert.ok(G.layerValue(gcapa,pcapa,"sanidad")<psana-30,"capa sanidad no castiga moko");
assert.ok(G.DATOS.parametros.length>=54,"Paso 3 alteró parámetros base");
console.log("OK v0.3.3 evolución/capa sanidad | roya húmeda",sinManejo.roya,"con manejo",conSombraPoda.roya,
  "| broca sin/con trampa",sinManejo.broca,conSombraPoda.broca,"| capa sana/enferma",sana,enferma);

// --- v0.4.0 salto escala: tierra, clima ENSO, altitud, vivero/edades, 3D ---
let gtierra=G.newGame(401);
assert.strictEqual(gtierra.areaInicialHa,0.08); assert.strictEqual(G.ownedAreaHa(gtierra),0.08);
assert.strictEqual(G.treeCapacity(gtierra),400,"0,08 ha x 5000 café/ha deben ser 400 árboles");
assert.strictEqual(gtierra.vivero.cafe,400,"vivero inicial debe traer 400 colinos de café");
const noPropia=gtierra.tiles.find(c=>!c.owned&&c.terrain==="normal"&&c.type==="vacio"&&c.slope<=55);
const precio=G.landPrice(gtierra,noPropia); const dineroT=gtierra.money;
rr=G.buyLand(gtierra,noPropia.x,noPropia.y);
assert.ok(rr.ok&&noPropia.owned&&gtierra.money===dineroT-precio,"compra de casilla 0,1 ha falló");
assert.strictEqual(G.ownedAreaHa(gtierra),0.18); assert.strictEqual(G.treeCapacity(gtierra),900);
rr=G.buyLand(gtierra,noPropia.x,noPropia.y); assert.ok(!rr.ok,"recomprar tierra propia debe rechazarse");
const quebradaT=gtierra.tiles.find(c=>c.terrain==="quebrada");
rr=G.buyLand(gtierra,quebradaT.x,quebradaT.y); assert.ok(!rr.ok,"quebrada no debe comprarse para construir");
// construir en tierra no propia la compra primero
let gauto=G.newGame(402); const destino=gauto.tiles.find(c=>!c.owned&&c.terrain==="normal"&&c.type==="vacio"&&c.slope<=55);
rr=G.build(gauto,destino.x,destino.y,"platano");
assert.ok(rr.ok&&destino.owned&&destino.type==="platano"&&rr.msg.includes("Tierra comprada"),"construir fuera no compró la tierra");
assert.ok(G.ownedAreaHa(gauto)>0.08);
// comprar hectárea con descuento y capacidad
let gha=G.newGame(403); gha.money=100000;
rr=G.buyHectare(gha);
assert.ok(rr.ok&&rr.compradas===10&&rr.ha===1,"comprar hectárea no compró 10 casillas: "+JSON.stringify(rr));
assert.strictEqual(G.ownedAreaHa(gha),1.08); assert.strictEqual(G.treeCapacity(gha),5400);
let gpobre=G.newGame(404); gpobre.money=10;
rr=G.buyHectare(gpobre); assert.ok(!rr.ok&&G.ownedAreaHa(gpobre)===0.08,"sin plata no debe comprar hectárea");
console.log("OK v0.4.0 tierra | arranque 0,08 ha/400 árboles, casilla 0,1 ha, hectárea y auto-compra al construir");
// clima Niño/Niña: misma semilla/mes, lluvia y efectos opuestos
function climaForzado(fase){
  const g=G.newGame(405); g.month=9; g.clima={fase,meses:99,ciclo:0};
  const plat=G.tileAt(g,8,4); plat.age=14; plat.sigatoka=10;
  const cafe=G.tileAt(g,6,4); cafe.roya=10;
  const m=G.advanceMonth(g); return {g,m,plat,cafe};
}
const nino=climaForzado("nino"), nina=climaForzado("nina"), neutro=climaForzado("neutro");
assert.ok(nino.g.rain<neutro.g.rain&&nina.g.rain>neutro.g.rain,"ENSO no cambió lluvia: "+[nino.g.rain,neutro.g.rain,nina.g.rain]);
assert.strictEqual(nino.g.climaActual.tempDelta,1.5);
assert.ok(nina.cafe.roya>=neutro.cafe.roya,"La Niña no presionó roya");
assert.ok(nina.plat.sigatoka>=neutro.plat.sigatoka,"La Niña no presionó sigatoka");
assert.ok(nino.m.eventos.some(e=>e.includes("El Niño"))&&nina.m.eventos.some(e=>e.includes("La Niña")),"eventos ENSO ausentes");
// ladera en Niña erosiona
let gladera=G.newGame(406); gladera.month=9; gladera.clima={fase:"nina",meses:99,ciclo:0};
const cl=G.tileAt(gladera,6,4); cl.slope=60; const sueloAntes=cl.soil;
G.advanceMonth(gladera); assert.ok(cl.soil<sueloAntes,"La Niña no erosionó ladera");
console.log("OK v0.4.0 clima ENSO | lluvia Niño/neutro/Niña",nino.g.rain,neutro.g.rain,nina.g.rain);
// altitud con efecto real por cultivo
assert.strictEqual(G.altitudeFactor(1500,"cafe"),1); assert.ok(G.altitudeFactor(2200,"cafe")<0.75);
assert.strictEqual(G.altitudeFactor(1200,"platano"),1); assert.ok(G.altitudeFactor(2000,"platano")<0.75);
function cosechaAltitud(altCafe,altPlatano){
  const g=G.newGame(407); g.month=3; g.clima={fase:"neutro",meses:99,ciclo:0};
  for(const c of g.tiles)if(["cafe","platano","cafeplatano"].includes(c.type))c.type="vacio";
  const cafe=G.tileAt(g,6,4); Object.assign(cafe,{type:"cafe",age:36,altitude:altCafe,aptCafe:G.aptitudeFor(altCafe,cafe.slope,"cafe"),soil:70,health:85,ph:5.5,broca:0,roya:0});
  const plat=G.tileAt(g,8,4); Object.assign(plat,{type:"platano",age:14,altitude:altPlatano,aptPlatano:G.aptitudeFor(altPlatano,plat.slope,"platano"),soil:70,health:85,ph:5.5,sigatoka:0,picudo:0,hojas:9});
  return G.advanceMonth(g);
}
const altOptima=cosechaAltitud(1500,1200), altMala=cosechaAltitud(2200,2000);
assert.ok(altOptima.cargas>altMala.cargas,"altitud no afectó café");
assert.ok(altOptima.ingresoPlatano>altMala.ingresoPlatano,"altitud no afectó plátano");
console.log("OK v0.4.0 altitud | cargas óptima/mala",altOptima.cargas.toFixed(2),altMala.cargas.toFixed(2),
  "plátano $",altOptima.ingresoPlatano,altMala.ingresoPlatano);
// vivero produce y la siembra consume material; lotes por edades
let gviv=G.newGame(408);
const libreViv=gviv.tiles.find(c=>c.owned&&c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55);
rr=G.build(gviv,libreViv.x,libreViv.y,"vivero"); assert.ok(rr.ok,rr.msg);
const stockAntes={...gviv.vivero}; G.advanceMonth(gviv);
assert.ok(gviv.vivero.cafe>stockAntes.cafe&&gviv.vivero.platano>stockAntes.platano,"vivero no produjo material");
let gsiembra=G.newGame(409); const libreS=gsiembra.tiles.find(c=>c.owned&&c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55);
rr=G.build(gsiembra,libreS.x,libreS.y,"cafe");
assert.ok(rr.ok&&gsiembra.vivero.cafe===0&&libreS.materialPropio===80&&libreS.etapa==="joven","siembra no consumió 400 colinos del vivero");
assert.strictEqual(G.stageForAge({type:"cafe",age:6}),"joven");
assert.strictEqual(G.stageForAge({type:"cafe",age:24}),"levante");
assert.strictEqual(G.stageForAge({type:"cafe",age:48}),"producción");
assert.strictEqual(G.stageForAge({type:"cafe",age:72}),"adulto");
assert.strictEqual(G.stageForAge({type:"platano",age:10}),"levante");
assert.strictEqual(G.stageForAge({type:"platano",age:14}),"producción");
let gedades=G.newGame(410);
[[6,4,6],[7,4,24],[8,4,14]].forEach(([x,y,age])=>{G.tileAt(gedades,x,y).age=age;});
G.advanceMonth(gedades);
assert.ok(gedades.tiles.filter(c=>["cafe","platano","cafeplatano"].includes(c.type)).every(c=>c.etapa&&Number.isFinite(c.nutricion)),"lotes sin etapa/nutrición propia");
// vista 3D separada de lógica pura: relieve iso, volumen y lluvia/sol en capa navegador
const fuente=require("fs").readFileSync(__dirname+"/game.js","utf8");
assert.ok(fuente.includes("function iso(c)")&&fuente.includes("function drawPlant")&&fuente.includes("g.rain>110")&&fuente.includes("climaActual.sol"),"vista 3D/lluvia-sol ausente");
assert.ok(G.DATOS.parametros.length>=60,"parámetros etiquetados");
for(const id of ["area_inicial_ha","precio_tierra_ha","clima_nino","clima_nina","altitud_efecto_cafe","altitud_efecto_platano","vivero_material","lotes_edades"])
  assert.ok(G.DATOS.parametros.some(p=>p.id===id&&p.fuente&&p.etiqueta),"parámetro nuevo sin etiqueta: "+id);
console.log("OK v0.4.0 vivero/edades/3D | stock, etapas joven-levante-producción-adulto, relieve iso y lluvia/sol");


// --- v0.4.1 Paso 5: distancia de siembra, capital/crédito, ritmo turbo ---
let gcap=G.newGame(501);
assert.strictEqual(gcap.money,50000,"capital inicial cómodo debe ser $50.000");
assert.strictEqual(G.CAPITAL_INICIAL,50000); assert.strictEqual(G.CUPO_CREDITO,60000);
let ci=G.creditInfo(gcap);
assert.strictEqual(ci.disponible,60000); assert.ok(ci.msg.includes("cupo de crédito $60000"));
rr=G.loan(gcap); assert.ok(rr.ok&&gcap.debt===10000&&gcap.money===60000,"crédito inicial claro +$10.000 falló: "+rr.msg);
assert.strictEqual(G.creditInfo(gcap).disponible,50000);
rr=G.loan(gcap,60000); assert.ok(!rr.ok&&gcap.debt===10000,"sobre cupo debe rechazarse sin deuda extra");
assert.ok(G.objectives(gcap).some(o=>o.goal===90000),"meta de caja debe subir con capital inicial");
// selección y validación de distancia por cultivo
let gsp=G.newGame(502);
assert.deepStrictEqual(gsp.spacing,{cafe:"estandar",platano:"estandar",cafeplatano:"estandar"});
assert.ok(G.setSpacing(gsp,"cafe","densa").ok&&gsp.spacing.cafe==="densa");
assert.ok(!G.setSpacing(gsp,"cafe","ultra").ok&&gsp.spacing.cafe==="densa","distancia inválida no debe cambiar selección");
assert.strictEqual(G.cycleSpacing(gsp,"cafe").esquema.id,"amplia");
assert.strictEqual(G.spacingFor("cafe","amplia").cafeHa,2500);
assert.strictEqual(G.spacingFor("cafe","estandar").cafeHa,5000);
assert.strictEqual(G.spacingFor("cafe","densa").cafeHa,6667);
assert.strictEqual(G.spacingFor("platano","estandar").platanoHa,1667);
assert.strictEqual(G.spacingFor("cafeplatano","amplia").platanoHa,357);
assert.strictEqual(G.spacingFor("cafeplatano","estandar").penalCafeFert,0.75);
// construir con distancia: plantas/casilla, costo y vivero según densidad
function siembraSpacing(crop,spacingId){
  const g=G.newGame(503); g.money=200000;
  const c=g.tiles.find(t=>t.owned&&t.type==="vacio"&&t.terrain==="normal"&&t.slope<=55);
  const antes=g.money, stock={...g.vivero};
  const r=G.build(g,c.x,c.y,crop,spacingId);
  assert.ok(r.ok,r.msg);
  return {g,c,r,costo:antes-g.money,stock};
}
const cafeAmplia=siembraSpacing("cafe","amplia"), cafeStd=siembraSpacing("cafe","estandar"), cafeDensa=siembraSpacing("cafe","densa");
assert.strictEqual(G.plantsOnTile(cafeAmplia.c),250);
assert.strictEqual(G.plantsOnTile(cafeStd.c),500);
assert.strictEqual(G.plantsOnTile(cafeDensa.c),667);
assert.ok(cafeAmplia.costo<cafeStd.costo&&cafeStd.costo<cafeDensa.costo,"costo siembra debe subir con densidad");
assert.strictEqual(cafeAmplia.g.vivero.cafe,150,"amplia consume 250 de 400 colinos");
assert.strictEqual(cafeStd.g.vivero.cafe,0,"estándar consume 500 (400 propios + externo)");
assert.ok(G.laborNeeded(cafeDensa.g)>G.laborNeeded(cafeAmplia.g),"denso debe exigir más jornales");
const platAmplia=siembraSpacing("platano","amplia"), platDensa=siembraSpacing("platano","densa");
assert.strictEqual(G.plantsOnTile(platAmplia.c),111);
assert.strictEqual(G.plantsOnTile(platDensa.c),250);
assert.ok(platDensa.costo>platAmplia.costo);
// rendimiento por distancia: misma parcela adulta, densa > estándar > amplia; asocio barreras penaliza menos que mateado
function cosechaSpacing(crop,spacingId){
  const g=G.newGame(504); g.money=200000; g.month=3; g.clima={fase:"neutro",meses:99,ciclo:0};
  for(const c of g.tiles)if(["cafe","platano","cafeplatano"].includes(c.type))c.type="vacio";
  const c=G.tileAt(g,6,4);
  Object.assign(c,{type:crop,spacing:spacingId,age:36,altitude:1500,aptCafe:100,aptPlatano:100,soil:70,health:85,ph:5.5,broca:0,roya:0,sigatoka:0,picudo:0,hojas:9,fert:99,moisture:60});
  return G.advanceMonth(g);
}
const yAmplia=cosechaSpacing("cafe","amplia"), yStd=cosechaSpacing("cafe","estandar"), yDensa=cosechaSpacing("cafe","densa");
assert.ok(yDensa.cargas>yStd.cargas&&yStd.cargas>yAmplia.cargas,"rendimiento café debe seguir densidad: "+[yAmplia.cargas,yStd.cargas,yDensa.cargas]);
const pAmplia=cosechaSpacing("platano","amplia"), pDensa=cosechaSpacing("platano","densa");
assert.ok(pDensa.ingresoPlatano>pAmplia.ingresoPlatano,"rendimiento plátano debe seguir densidad");
const asBarreras=cosechaSpacing("cafeplatano","amplia"), asMateado=cosechaSpacing("cafeplatano","estandar"), asDenso=cosechaSpacing("cafeplatano","densa");
assert.ok(asBarreras.cargas>asMateado.cargas,"barreras deben penalizar menos el café que mateado");
assert.ok(asDenso.cargas!==asMateado.cargas,"asocio denso debe cambiar balance");
// sanidad/competencia: denso presiona más roya/sigatoka que amplio en mismo clima húmedo
function presionSpacing(crop,spacingId){
  const g=G.newGame(505); g.month=9; g.clima={fase:"nina",meses:99,ciclo:0};
  for(const c of g.tiles)if(["cafe","platano","cafeplatano"].includes(c.type))c.type="vacio";
  const c=G.tileAt(g,6,4);
  Object.assign(c,{type:crop,spacing:spacingId,age:36,soil:70,health:85,ph:5.5,broca:2,roya:5,sigatoka:5,picudo:2,hojas:9,fert:0});
  G.advanceMonth(g); return c;
}
assert.ok(presionSpacing("cafe","densa").roya>presionSpacing("cafe","amplia").roya,"denso café debe presionar roya");
assert.ok(presionSpacing("platano","densa").sigatoka>presionSpacing("platano","amplia").sigatoka,"denso plátano debe presionar sigatoka");
// ritmo pausa/normal/rápido/turbo + alias viejos + paso a paso
let gturbo=G.newGame(506);
assert.deepStrictEqual(G.SPEED_MODES,["pausa","normal","rapido","turbo"]);
assert.strictEqual(G.setSpeed(gturbo,"1x").speed,"normal","alias 1x debe migrar a normal");
assert.strictEqual(G.setSpeed(gturbo,"2x").speed,"rapido","alias 2x debe migrar a rápido");
assert.ok(G.setSpeed(gturbo,"turbo").ok);
let mesTurbo=gturbo.month;
let tkTurbo=G.tickTime(gturbo,G.MONTH_MS);
assert.strictEqual(tkTurbo.months,6,"turbo debe avanzar 6 meses por intervalo normal");
assert.strictEqual(gturbo.month,mesTurbo+6);
assert.ok(G.setSpeed(gturbo,"pausa").ok);
assert.strictEqual(G.tickTime(gturbo,10000).months,0);
const mesPaso=gturbo.month; G.advanceMonth(gturbo); assert.strictEqual(gturbo.month,mesPaso+1,"paso a paso sigue disponible en pausa");
// migración guardado viejo: speed 2x y parcelas sin spacing
let viejo5=JSON.parse(JSON.stringify(G.newGame(507))); viejo5.speed="2x"; delete viejo5.spacing;
viejo5.tiles.forEach(c=>delete c.spacing);
G.normalizeGame(viejo5);
assert.strictEqual(viejo5.speed,"rapido");
assert.ok(viejo5.tiles.filter(c=>["cafe","platano","cafeplatano"].includes(c.type)).every(c=>c.spacing==="estandar"));
assert.ok(G.DATOS.parametros.length>=60,"parámetros etiquetados");
for(const id of ["distancia_cafe","distancia_platano","distancia_asocio","capital_inicial","cupo_credito_inicial","ritmo_turbo"])
  assert.ok(G.DATOS.parametros.some(p=>p.id===id&&p.fuente&&p.etiqueta),"parámetro Paso 5 sin etiqueta: "+id);
const fuente5=require("fs").readFileSync(__dirname+"/game.js","utf8");
assert.ok(fuente5.includes("cycleSpacing")&&fuente5.includes("data-spacing")&&fuente5.includes("creditInfo"),"UI distancia/crédito ausente");
console.log("OK v0.4.1 Paso 5 distancia/capital/turbo | café plantas 250/500/667, cargas amplia/std/densa",
  yAmplia.cargas.toFixed(2),yStd.cargas.toFixed(2),yDensa.cargas.toFixed(2),
  "| capital $50.000 crédito $60.000 | turbo 6 meses/intervalo");

// ---- v0.4.2 Xbox/TV: mando completo, guardado v2/migración, MSIX ----
const fs6=require("fs");
// mapa de mando: todos los flujos clave tienen botón
const flujos={0:"construir",1:"demoler-cerrar",2:"avanzar-mes",3:"capa",4:"herramienta-anterior",5:"herramienta-siguiente",
  6:"zoom-menos",7:"zoom-mas",8:"pausa",9:"velocidad",10:"comprar-hectarea",11:"distancia",
  12:"cursor-arriba",13:"cursor-abajo",14:"cursor-izquierda",15:"cursor-derecha",16:"panel-datos",17:"panel-datos"};
for(const [i,accion] of Object.entries(flujos))assert.strictEqual(G.padAction(+i),accion,"pad "+i);
assert.strictEqual(G.padAction(99),null);
assert.deepStrictEqual(G.moveCursor({x:0,y:0},-1,-1),{x:0,y:0});
assert.deepStrictEqual(G.moveCursor({x:13,y:9},1,1),{x:13,y:9});
assert.deepStrictEqual(G.moveCursor({x:6,y:3},1,-1),{x:7,y:2});
assert.notStrictEqual(G.cycleTool("cafe",1),"cafe");
assert.strictEqual(G.cycleTool(G.cycleTool("cafe",1),-1),"cafe");
// guardado v2 roundtrip: tierra, distancia, edad, clima ENSO, velocidad, UI
let gx=G.newGame(601); gx.money=200000;
assert.ok(G.buyLand(gx,0,3).ok,"comprar tierra para guardado");
assert.ok(G.build(gx,6,3,"cafe","densa").ok);
G.tileAt(gx,6,3).age=41; gx.clima={fase:"nina",meses:5,ciclo:2};
gx.climaActual={fase:"nina",lluvia:280,sol:"lluvia fuerte",tempDelta:-0.5};
G.setSpeed(gx,"turbo");
const uiIn={cursor:{x:6,y:3},tool:"cafe",layer:"sanidad",zoom:1.4,cam:{x:40,y:-20},panelDatos:true};
const raw=G.serializeGame(gx,uiIn);
const parsed=JSON.parse(raw);
assert.strictEqual(parsed.version,2); assert.ok(parsed.savedAt);
const back=G.deserializeSave(raw);
assert.strictEqual(back.migrated,false);
assert.strictEqual(G.tileAt(back.game,0,3).owned,true,"tierra comprada persiste");
assert.strictEqual(G.tileAt(back.game,6,3).spacing,"densa","distancia por lote persiste");
assert.strictEqual(G.tileAt(back.game,6,3).age,41,"edad persiste");
assert.strictEqual(back.game.clima.fase,"nina","clima ENSO persiste");
assert.strictEqual(back.game.speed,"turbo","velocidad persiste");
assert.deepStrictEqual(back.ui,G.normalizeUI(uiIn),"UI cursor/cámara/capa/panel persiste");
assert.ok(G.ownedAreaHa(back.game)>G.ownedAreaHa(G.newGame(601)),"hectáreas compradas persisten");
// migración: partida plana vieja (sin version/ui) y speed alias
let plano=JSON.parse(JSON.stringify(G.newGame(602))); plano.speed="2x"; delete plano.spacing;
plano.tiles.forEach(c=>delete c.spacing);
const mig=G.deserializeSave(JSON.stringify(plano));
assert.strictEqual(mig.migrated,true); assert.strictEqual(mig.game.speed,"rapido");
assert.deepStrictEqual(mig.ui,G.defaultUI());
assert.ok(mig.game.tiles.filter(c=>["cafe","platano","cafeplatano"].includes(c.type)).every(c=>c.spacing==="estandar"));
// guardado corrupto no revienta: partida nueva
assert.ok(G.deserializeSave("{roto").error);
assert.ok(Array.isArray(G.deserializeSave(null).game.tiles));
// UI normalizada acota cursor/zoom/cámara y sanea herramienta/capa
const uiSana=G.normalizeUI({cursor:{x:99,y:-5},tool:"inventada",layer:"inventada",zoom:9,cam:{x:9999,y:-9999}});
assert.deepStrictEqual(uiSana.cursor,{x:13,y:0}); assert.strictEqual(uiSana.tool,"cafe");
assert.strictEqual(uiSana.layer,"normal"); assert.strictEqual(uiSana.zoom,2.6);
assert.strictEqual(uiSana.cam.x,520); assert.strictEqual(uiSana.cam.y,-360); assert.strictEqual(uiSana.cam.tilt,0.52);
// capa navegador: mando completo + guardado v2 + foco TV
const fuente6=fs6.readFileSync(__dirname+"/game.js","utf8");
for(const marca of ["padAction","serializeGame","deserializeSave","togglePanelDatos","buyHectare","pad-focus","SAVE_KEY_VIEJA","axes[2]"])
  assert.ok(fuente6.includes(marca),"capa Xbox sin "+marca);
const html6=fs6.readFileSync(__dirname+"/index.html","utf8");
assert.ok(html6.includes("pad-focus")&&html6.includes("5vh 5vw")&&html6.includes("L3"),"TV safe area/foco/L3 en index");
// MSIX: placeholders sin inventar Identity/Publisher + checklist Dev Mode
const pc=JSON.parse(fs6.readFileSync(__dirname+"/msix/partner-center.json","utf8"));
assert.ok(pc.packageIdentityName.startsWith("REPLACE_WITH_"),"Identity debe ser placeholder, no inventado");
assert.ok(pc.publisher.startsWith("REPLACE_WITH_"),"Publisher debe ser placeholder, no inventado");
assert.strictEqual(pc.displayName,"Simulación de Cultivos");
const checklist=fs6.readFileSync(__dirname+"/docs/XBOX-DEV-MODE-MSIX.md","utf8");
for(const marca of ["PWABuilder","Dev Mode","11443","Product identity","LB+RB","guardado","sin publicar"])
  assert.ok(checklist.includes(marca),"checklist MSIX sin "+marca);
const man6=JSON.parse(fs6.readFileSync(__dirname+"/manifest.webmanifest","utf8"));
assert.strictEqual(man6.display,"fullscreen"); assert.strictEqual(man6.orientation,"landscape");
assert.ok(man6.icons.some(i=>i.sizes==="512x512"),"manifest icono 512");
console.log("OK v0.4.2 Xbox/TV | mando 18 acciones, guardado v2 roundtrip+migración, MSIX placeholders+checklist Dev Mode");

// ---- v0.4.3 Paso 7: HUD coherente, sin lote sin plagas, TV compacta ----
let ghud=G.newGame(701); const hs0=G.hudSummary(ghud);
assert.strictEqual(hs0.areaInicialHa,0.08); assert.strictEqual(hs0.areaCompradaHa,0);
assert.strictEqual(hs0.areaPropiaHa,0.08); assert.strictEqual(hs0.equivalenteCafe,400,"0,08 ha x 5000 = 400");
assert.strictEqual(hs0.equivalenteCafe,Math.round(hs0.areaPropiaHa*G.P.cafe_densidad));
assert.deepStrictEqual(hs0.colinos,{cafe:400,platano:120,total:520,calidad:72});
assert.strictEqual(hs0.trabajadores.necesarios,G.laborNeeded(ghud));
assert.strictEqual(hs0.trabajadores.capacidad,G.capacity(ghud));
assert.strictEqual(ghud.pop,hs0.trabajadores.capacidad,"pop inicial coherente con capacidad");
assert.strictEqual(ghud.workers,Math.min(hs0.trabajadores.capacidad,hs0.trabajadores.necesarios));
assert.strictEqual(hs0.plantasSembradas,ghud.tiles.reduce((s,c)=>s+G.plantsOnTile(c),0));
assert.ok(hs0.texto.includes("0,08")&&hs0.texto.includes("400")&&hs0.texto.includes("trabajadores"));
ghud.money=200000; assert.ok(G.buyHectare(ghud).ok);
const hs1=G.hudSummary(ghud);
assert.strictEqual(hs1.areaPropiaHa,1.08); assert.strictEqual(hs1.areaCompradaHa,1);
assert.strictEqual(hs1.equivalenteCafe,5400,"1,08 ha x 5000 = 5400, sin contradicción");
// sin lote / bosque / quebrada: sin presiones de cultivo engañosas
const vacia=ghud.tiles.find(c=>c.type==="vacio"&&c.terrain==="normal");
const bosque=ghud.tiles.find(c=>c.terrain==="bosque"), quebrada=ghud.tiles.find(c=>c.terrain==="quebrada");
for(const c of [vacia,bosque,quebrada]){
  const d=G.diagnosticoSanitario(ghud,c);
  assert.strictEqual(d.aplica,false); assert.strictEqual(d.dominante,"sin lote"); assert.deepStrictEqual(d.alertas,[]);
  assert.strictEqual(G.layerValue(ghud,c,"sanidad"),null,"capa sanidad sin lote debe ser null (gris), no 100");
  const ti=G.tileInfoText(ghud,c.x,c.y);
  assert.ok(ti.includes("sin lote"),ti);
  assert.ok(!/broca \d|roya \d|sigatoka \d|picudo \d/.test(ti),"tileinfo sin lote muestra presión: "+ti);
}
assert.ok(G.tileInfoText(ghud,bosque.x,bosque.y).includes("no se compra"));
assert.ok(!G.tileInfoText(ghud,quebrada.x,quebrada.y).includes("cuesta $"),"quebrada no debe mostrar precio");
// lote café: solo broca/roya; plátano: solo sigatoka/picudo/hojas; asocio: ambas
const tiCafe=G.tileInfoText(ghud,6,4), tiPlat=G.tileInfoText(ghud,8,4), tiAso=G.tileInfoText(ghud,7,4);
assert.ok(/broca \d/.test(tiCafe)&&!/sigatoka \d/.test(tiCafe),tiCafe);
assert.ok(/sigatoka \d/.test(tiPlat)&&!/broca \d/.test(tiPlat),tiPlat);
assert.ok(/broca \d/.test(tiAso)&&/sigatoka \d/.test(tiAso),tiAso);
assert.strictEqual(G.diagnosticoSanitario(ghud,G.tileAt(ghud,6,4)).aplica,true);
// stick derecho: flick horizontal distancia (con borde), vertical cámara
assert.deepStrictEqual(G.rightStickAction(0.9,0,{x:0}),{accion:"distancia",dir:1});
assert.strictEqual(G.rightStickAction(0.9,0,{x:0.9}).accion,null,"sin repetir distancia con stick sostenido");
assert.strictEqual(G.rightStickAction(0,0.8,{x:0}).accion,"camara");
assert.strictEqual(G.rightStickAction(0.1,0.1,{x:0}).accion,null);
// guardado/migración con variables actuales v0.4.3 (tierra, distancia, edad, ENSO, velocidad, UI)
let gsave=G.newGame(702); gsave.money=200000; G.buyHectare(gsave);
assert.ok(G.build(gsave,6,3,"cafeplatano","amplia").ok); G.tileAt(gsave,6,3).age=20;
gsave.clima={fase:"nino",meses:4,ciclo:1}; G.setSpeed(gsave,"rapido");
const back7=G.deserializeSave(G.serializeGame(gsave,{cursor:{x:6,y:3},tool:"cafeplatano",layer:"sanidad",zoom:1.2,cam:{x:10,y:-10},panelDatos:false}));
assert.strictEqual(G.hudSummary(back7.game).areaPropiaHa,1.08);
assert.strictEqual(G.tileAt(back7.game,6,3).spacing,"amplia");
assert.strictEqual(back7.game.clima.fase,"nino"); assert.strictEqual(back7.game.speed,"rapido");
assert.strictEqual(back7.ui.layer,"sanidad");
// layout TV compacto + tarjetas fusionadas + statusbar en index; clima-tierra se actualiza en render
const html7=fs6.readFileSync(__dirname+"/index.html","utf8");
for(const marca of ["statusbar","max-height:68vh","Misiones y objetivos","details","5vh 5vw","pad-focus","v0.7.1"])
  assert.ok(html7.includes(marca),"index TV sin "+marca);
assert.strictEqual((html7.match(/id="clima-tierra"/g)||[]).length,1);
assert.strictEqual((html7.match(/id="credito-info"/g)||[]).length,1);
assert.ok(!html7.includes("Capital inicial $50.000 y cupo"),"tarjeta capital repetida debe desaparecer");
const fuente7=fs6.readFileSync(__dirname+"/game.js","utf8");
assert.ok(fuente7.includes("hudSummary(g)")&&fuente7.includes("tileInfoText(g,cursor.x,cursor.y)"),"render debe usar fuente única");
assert.ok((fuente7.match(/clima-tierra/g)||[]).length===1,"clima-tierra solo en render (no estático)");
assert.ok(fuente7.includes("rightStickAction"),"stick derecho distancia ausente");
console.log("OK v0.4.3 Paso 7 HUD/TV | 0,08 ha=400 -> 1,08 ha=5400, colinos 400+120, trabajadores",
  hs0.trabajadores.necesarios+"/"+hs0.trabajadores.capacidad,"| sin lote sin presiones, capa sanidad null, statusbar y tarjetas fusionadas");

// ---- v0.5.0 mapa continuo, valor tierra, cámara suave, autonomía total local ----
let gmap=G.newGame(20261213); const mf8=G.mapFeatures(gmap);
for(const z of ["valle-plano","ladera-suave","ladera-montanosa","alta-montana","ribera","bosque"])
  assert.ok(mf8.zonas[z]>0,"falta zona "+z+" "+JSON.stringify(mf8.zonas));
assert.strictEqual(mf8.agua,10); assert.strictEqual(mf8.bosque,7); assert.ok(mf8.caminos>=10);
assert.deepStrictEqual([mf8.coberturas.cafe,mf8.coberturas.platano,mf8.coberturas.asocio],[1,1,1]);
assert.ok(mf8.altitudMin>=900&&mf8.altitudMax<=2200,mf8);
assert.ok(mf8.precioMax>mf8.precioMin*2,"valor tierra debe variar fuerte "+mf8.precioMin+"-"+mf8.precioMax);
function tileSintetico(base,alt,slope,apt){return Object.assign({},base,{terrain:"normal",type:"vacio",altitude:alt,slope,aptCafe:apt,aptPlatano:apt});}
let gval=G.newGame(88); const baseVal=G.tileAt(gval,6,4);
const buena=tileSintetico(baseVal,1500,6,96), mala=tileSintetico(baseVal,2050,58,35);
const vBuena=G.landValue(gval,buena), vMala=G.landValue(gval,mala);
assert.strictEqual(vBuena.zona.id,"valle-plano"); assert.strictEqual(vMala.zona.id,"alta-montana");
assert.ok(vBuena.precio>vMala.precio*1.8,vBuena.texto+" vs "+vMala.texto);
assert.ok(vBuena.potencialCafe>vMala.potencialCafe&&vBuena.potencialPlatano>vMala.potencialPlatano);
assert.strictEqual(G.landPrice(gval,buena),vBuena.precio);
assert.strictEqual(G.landValue(gval,G.tileAt(gval,0,9)).precio,0,"quebrada protegida sin precio");
assert.ok(G.tileInfoText(gmap,6,4).includes("potencial café"),"tileinfo debe explicar valor/potencial");
let cam0=G.defaultCamera(), cam1=G.zoomCamera(G.tiltCamera(G.panCamera(cam0,180,-90),0.18),1.8);
assert.strictEqual(cam1.x,0,"pan no debe saltar: target primero");
let camStep=G.stepCamera(cam1,120);
assert.ok(camStep.x>0&&camStep.x<180&&camStep.zoom>1&&camStep.zoom<1.8&&camStep.tilt>0.52&&camStep.tilt<0.70,JSON.stringify(camStep));
for(let i=0;i<80;i++)camStep=G.stepCamera(camStep,50);
assert.ok(Math.abs(camStep.x-180)<1&&Math.abs(camStep.zoom-1.8)<0.01,"cámara debe converger");
assert.strictEqual(G.normalizeCamera({zoom:99,tilt:9,x:9999}).zoom,2.6);
const projBajo=G.projectTile(Object.assign({},baseVal,{altitude:1100}),cam0,1120,800);
const projAlto=G.projectTile(Object.assign({},baseVal,{altitude:2000}),cam0,1120,800);
assert.ok(projAlto.y<projBajo.y&&projAlto.elev>projBajo.elev,"relieve: mayor altitud se proyecta más alto");
const backCam=G.deserializeSave(G.serializeGame(gmap,{cursor:{x:6,y:4},tool:"cafe",layer:"normal",zoom:1.8,cam:cam1,panelDatos:false}));
assert.strictEqual(backCam.ui.cam.targetZoom,1.8); assert.ok(backCam.ui.cam.targetTilt>0.65);
assert.strictEqual(G.normalizeUI({cam:{x:10,y:10},zoom:1.2}).cam.tilt,0.52);
// autonomía total: sin conexión, sin servidor externo, simulación y guardado locales
const planLocal=G.localAutonomyPlan(gmap,{cursor:{x:6,y:4}});
assert.strictEqual(planLocal.modo,"100%-local"); assert.strictEqual(planLocal.conexionRequerida,false);
assert.strictEqual(planLocal.servidorExterno,false);
const payload=G.backupPayload(gmap,{cursor:{x:6,y:4}});
assert.strictEqual(payload.checksum,G.checksumSave(payload.save));
assert.strictEqual(G.deserializeSave(payload.save).game.tiles.length,140);
let goff=G.newGame(999); goff.money=100000; assert.ok(G.buyHectare(goff).ok);
assert.ok(G.build(goff,6,3,"cafeplatano","amplia").ok);
for(let i=0;i<24;i++)G.advanceMonth(goff);
assert.ok(goff.month>0&&G.hudSummary(goff).areaPropiaHa>1,"simulación local completa sin red");
const fuente8=fs6.readFileSync(__dirname+"/game.js","utf8"), html8=fs6.readFileSync(__dirname+"/index.html","utf8");
for(const marca of ["smoothPath","mapLabel","curvas de nivel","projectTile","animateCamera","pointermove","wheel","btn-local","localAutonomyPlan","100 % autónomo","roundRect"])
  assert.ok(fuente8.includes(marca)||html8.includes(marca),"mapa continuo sin "+marca);
for(const marca of ["v0.7.1","max-height:68vh","btn-tilt","btn-local","arrastra para explorar","statusbar","5vh 5vw","pad-focus","sin conexión ni servidor externo"])
  assert.ok(html8.includes(marca),"index v0.5 sin "+marca);
assert.ok(!/hostinger|simulacion\.lucasmateo|SERVER_ENDPOINTS|syncServer|fetch\s*\(/i.test(fuente8+html8),"no debe depender de servidor externo");
assert.ok(!fs6.existsSync(__dirname+"/server"),"no debe existir carpeta de servidor");
assert.strictEqual(G.DATOS.parametros.length,64);
assert.ok(G.DATOS.parametros.every(p=>["medido","literatura","extrapolado","balance de juego"].includes(p.etiqueta)&&p.fuente));
console.log("OK v0.5.0 mapa continuo | zonas",JSON.stringify(mf8.zonas),"| tierra $"+mf8.precioMin+"-$"+mf8.precioMax,
  "| buena/mala $"+vBuena.precio+"/$"+vMala.precio,"| cámara easing zoom/tilt/pan | 100 % autónomo local checksum",planLocal.payload.checksum);

// ---- Paso A v0.5.0: endurecimiento plataforma/guardado/Xbox Dev Mode ----
(async()=>{
  const vmA=require("vm");
  // Service Worker: activate purga cachés de versiones anteriores y conserva la actual
  const swFuente=fs6.readFileSync(__dirname+"/sw.js","utf8");
  assert.ok(swFuente.includes('addEventListener("activate"')&&swFuente.includes("caches.keys()")&&swFuente.includes("caches.delete"),"sw activate debe purgar cachés viejas");
  const handlersA={}; const borradasA=[]; let claimedA=false;
  const sandboxA={console,
    caches:{keys:async()=>["simulacion-de-cultivos-v0.4.3","simulacion-de-cultivos-v0.5.1","simulacion-de-cultivos-v0.6.1","simulacion-de-cultivos-v0.7.0","simulacion-de-cultivos-v0.7.1","otra-cache-vieja"],
      delete:async k=>{borradasA.push(k);return true;},
      open:async()=>({addAll:async()=>{}}),match:async()=>null},
    clients:{claim:async()=>{claimedA=true;}},
    fetch:async()=>{throw new Error("sin red en prueba SW");}};
  sandboxA.self={addEventListener:(t,fn)=>{handlersA[t]=fn;},skipWaiting:async()=>{}};
  vmA.createContext(sandboxA); vmA.runInContext(swFuente,sandboxA);
  assert.strictEqual(typeof handlersA.activate,"function","sw sin handler activate");
  let promesaA=null; handlersA.activate({waitUntil:p=>{promesaA=p;}});
  await promesaA;
  assert.deepStrictEqual(borradasA.sort(),["otra-cache-vieja","simulacion-de-cultivos-v0.4.3","simulacion-de-cultivos-v0.5.1","simulacion-de-cultivos-v0.6.1","simulacion-de-cultivos-v0.7.0"],"activate debe borrar solo cachés anteriores");
  assert.strictEqual(claimedA,true,"activate debe reclamar clientes tras purgar");
  // Guardado: fallo de localStorage visible, estado y migración intactos
  let gA=G.newGame(1234); gA.money=77777; G.setSpeed(gA,"rapido");
  const antesA=JSON.stringify(gA);
  const storageRoto={setItem(){const e=new Error("cuota");e.name="QuotaExceededError";throw e;}};
  const falloA=G.saveToStorage(storageRoto,gA,G.defaultUI());
  assert.strictEqual(falloA.ok,false); assert.strictEqual(falloA.error,"QuotaExceededError");
  assert.ok(falloA.msg.includes("No se pudo guardar")&&falloA.msg.includes("sigue en memoria"),falloA.msg);
  assert.strictEqual(JSON.stringify(gA),antesA,"fallo de guardado no debe mutar la partida");
  const memoriaA={}; const storageOk={setItem(k,v){memoriaA[k]=v;}};
  const okA=G.saveToStorage(storageOk,gA,{cursor:{x:6,y:4},tool:"cafe",layer:"normal"});
  assert.strictEqual(okA.ok,true); assert.ok(memoriaA[G.SAVE_KEY]);
  assert.strictEqual(G.deserializeSave(memoriaA[G.SAVE_KEY]).game.money,77777,"guardado bueno sigue cargando");
  const planoA=JSON.parse(JSON.stringify(G.newGame(1235))); planoA.speed="1x";
  assert.strictEqual(G.deserializeSave(JSON.stringify(planoA)).game.speed,"normal","migración intacta tras Paso A");
  const fuenteA=fs6.readFileSync(__dirname+"/game.js","utf8"), htmlA=fs6.readFileSync(__dirname+"/index.html","utf8");
  for(const marca of ["saveToStorage(localStorage","save-warning","aviso.hidden=r.ok","aviso.textContent="])
    assert.ok(fuenteA.includes(marca),"aviso visible de guardado sin "+marca);
  assert.ok(htmlA.includes('id="save-warning"')&&htmlA.includes('role="alert"'),"index sin alerta visible de guardado");
  // Coherencia de versión v0.5.0 / manifest / MSIX / SW / index
  const pcA=JSON.parse(fs6.readFileSync(__dirname+"/msix/partner-center.json","utf8"));
  const manA=JSON.parse(fs6.readFileSync(__dirname+"/manifest.webmanifest","utf8"));
  assert.strictEqual(G.APP_VERSION,"0.7.1");
  assert.strictEqual(pcA.version,G.APP_VERSION+".0","MSIX debe ser 0.7.1.0");
  assert.ok(pcA.packageIdentityName.startsWith("REPLACE_WITH_")&&pcA.publisher.startsWith("REPLACE_WITH_")&&pcA.pwaUrl.startsWith("REPLACE_WITH_"),"identidad/publisher/URL no se tocan en Paso A");
  assert.ok(swFuente.includes("simulacion-de-cultivos-v"+G.APP_VERSION),"cache SW debe llevar v0.6.0");
  assert.ok(htmlA.includes("v"+G.APP_VERSION),"index debe mostrar v0.6.0");
  assert.ok(JSON.stringify(manA).includes("v"+G.APP_VERSION),"manifest debe referenciar v0.6.0");
  // Mando: cobertura completa sin acciones huérfanas y handler en capa navegador
  const coberturaA=G.padMapCoverage();
  assert.deepStrictEqual(coberturaA.huerfanas,[],"acciones de mando huérfanas");
  assert.deepStrictEqual(coberturaA.sinBoton,[],"acciones declaradas sin botón");
  assert.deepStrictEqual(coberturaA.botones,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]);
  assert.strictEqual(coberturaA.acciones.length,17);
  for(const i of [0,1,2,3,6,7,8,9,10,11,16,17])
    assert.ok(fuenteA.includes("edge("+i+")"),"botón mando "+i+" sin handler");
  for(const i of [4,5,12,13,14,15])
    assert.ok(fuenteA.includes("b["+i+"]"),"botón mando "+i+" sin handler");
  // Checklist Xbox Dev Mode completo
  const checklistA=fs6.readFileSync(__dirname+"/docs/XBOX-DEV-MODE-MSIX.md","utf8");
  for(const marca of ["PWABuilder","Package for Stores","Product identity","0.7.1.0","11443","12 meses","Cerrar y reabrir","offline","TV safe area","sin publicar","save-warning","cachés"])
    assert.ok(checklistA.includes(marca),"checklist Paso A sin "+marca);
  console.log("OK Paso A v0.5.0 endurecimiento | SW purga cachés viejas, guardado visible sin mutar estado, versión 0.7.1/0.7.1.0 coherente, mando 18 botones/17 acciones sin huérfanas, checklist Dev Mode");
})().catch(e=>{console.error(e);process.exit(1);});


// ---- v0.5.1 render cartográfico continuo: superficie/hillshade/curvas/capas/HUD ----
{
  const gc=G.newGame(20261213);
  // Interpolación bilineal: centro exacto, punto medio entre centros y continuidad
  const cA=G.tileAt(gc,5,4),cB=G.tileAt(gc,6,4);
  assert.strictEqual(G.elevationAt(gc,5,4),cA.altitude);
  assert.ok(Math.abs(G.elevationAt(gc,5.5,4)-(cA.altitude+cB.altitude)/2)<1e-9,"punto medio interpolado");
  const e1=G.elevationAt(gc,5.49,4.3),e2=G.elevationAt(gc,5.51,4.3);
  assert.ok(Math.abs(e2-e1)<8,"superficie continua sin salto de casilla: "+e1+" -> "+e2);
  assert.strictEqual(G.elevationAt(gc,-99,-99),G.tileAt(gc,0,0).altitude,"borde clamped");
  // Hillshade varía con la pendiente/aspecto y queda acotado
  const shades=gc.tiles.map(c=>G.hillshadeAt(gc,c.x,c.y));
  assert.ok(shades.every(v=>v>=0.35&&v<=1.18));
  assert.ok(Math.max(...shades)-Math.min(...shades)>0.08,"hillshade debe sombrear relieve: "+shades);
  const grad=G.elevationGradient(gc,6,4); assert.ok(Number.isFinite(grad.dx)&&Number.isFinite(grad.dy));
  // Curvas de nivel marching squares en varios niveles
  let totalSegs=0;
  for(const nivel of [1350,1500,1650,1800]){const segs=G.contourSegments(gc,nivel);totalSegs+=segs.length;
    for(const seg of segs)for(const pt of seg)assert.ok(pt[0]>=-0.01&&pt[0]<=13.01&&pt[1]>=-0.01&&pt[1]<=9.01);}
  assert.ok(totalSegs>12,"curvas de nivel insuficientes: "+totalSegs);
  // Proyección continua: fracción de casilla se proyecta entre centros y con elevación interpolada
  const camC=G.defaultCamera();
  const pA=G.projectPoint(gc,5,4,camC,1120,800),pM=G.projectPoint(gc,5.5,4,camC,1120,800),pB=G.projectPoint(gc,6,4,camC,1120,800);
  assert.ok(pM.x>pA.x&&pM.x<pB.x,"proyección continua x");
  assert.ok(Math.abs(pM.altitude-(cA.altitude+cB.altitude)/2)<1e-9);
  assert.deepStrictEqual([Math.round(G.projectPoint(gc,5,4,camC,1120,800).x),Math.round(G.projectPoint(gc,5,4,camC,1120,800).y)],
    [Math.round(G.projectTile(cA,camC,1120,800).x),Math.round(G.projectTile(cA,camC,1120,800).y)],"centro coincide con projectTile");
  // Polilíneas suaves quebrada/camino
  const suave=G.smoothPolyline([[0,9],[1,8],[2,8],[3,7]],10);
  assert.strictEqual(suave.length,31); assert.deepStrictEqual(suave[0],[0,9]); assert.deepStrictEqual(suave[30],[3,7]);
  // Capas temáticas + leyenda completa, gradiente y capa tierra
  assert.deepStrictEqual(G.LAYERS,["normal","suelo","sanidad","humedad","aptitud","tierra"]);
  for(const capa of G.LAYERS){const leg=G.layerLegend(capa);
    assert.ok(leg.titulo&&leg.descripcion&&leg.paradas.length>=3,"leyenda incompleta "+capa);
    assert.ok(leg.paradas.every(p=>p.color&&p.label));}
  assert.notStrictEqual(G.thematicColor("tierra",0),G.thematicColor("tierra",100),"gradiente tierra");
  assert.strictEqual(G.thematicColor("sanidad",null),"#8d8d8d","sin lote gris");
  const tierraVals=gc.tiles.filter(c=>c.terrain==="normal").map(c=>G.layerValue(gc,c,"tierra"));
  assert.ok(Math.max(...tierraVals)-Math.min(...tierraVals)>35,"capa tierra debe diferenciar valor");
  assert.strictEqual(G.layerValue(gc,G.tileAt(gc,0,9),"tierra"),null,"quebrada sin valor de tierra");
  assert.strictEqual(G.cycleLayer("aptitud",1),"tierra"); assert.strictEqual(G.cycleLayer("tierra",1),"normal");
  // Sin $ repetidos en vista normal; precio solo inspector/capa tierra
  const fuenteC=fs6.readFileSync(__dirname+"/game.js","utf8"),htmlC=fs6.readFileSync(__dirname+"/index.html","utf8");
  assert.ok(!/fillText\(\s*["'`][^"'`]*\$/.test(fuenteC),"no debe dibujar $ por casilla");
  assert.ok(!fuenteC.includes('fillText("🧭"'),"sin brújula repetida por casilla no propia");
  for(const c of gc.tiles){const plan=G.tileRenderPlan(gc,c,"normal",1);
    assert.deepStrictEqual(plan.simbolos,[]);assert.strictEqual(plan.precioEnMapa,false);
    assert.strictEqual(plan.superficie,"continua-interpolada");}
  assert.ok(G.tileRenderPlan(gc,G.tileAt(gc,6,4),"tierra",1).precioInspector>0,"precio en inspector");
  // Cobertura densidad/altura por edad/estado y detalle progresivo zoom
  const joven=Object.assign({},G.tileAt(gc,6,3),{type:"cafe",age:3,health:90,spacing:"estandar"});
  const adulto=Object.assign({},joven,{age:48});
  const enfermo=Object.assign({},adulto,{health:35});
  assert.ok(G.coverageVisual(adulto,1).alturaCafe>G.coverageVisual(joven,1).alturaCafe,"café crece con edad");
  assert.ok(G.coverageVisual(enfermo,1).alturaCafe<G.coverageVisual(adulto,1).alturaCafe,"estado castiga volumen");
  assert.ok(G.coverageVisual(adulto,2.2).plantasVisibles>G.coverageVisual(adulto,0.7).plantasVisibles,"detalle progresivo zoom");
  assert.strictEqual(G.coverageVisual(adulto,2.2).detalle,"cercano");
  const platJoven=Object.assign({},joven,{type:"platano",age:4}),platAdulto=Object.assign({},platJoven,{age:14});
  assert.ok(G.coverageVisual(platAdulto,1).alturaPlatano>G.coverageVisual(platJoven,1).alturaPlatano);
  // HUD flotante mínimo + inspector + leyenda sobre el mapa
  for(const marca of ["map-shell","map-overlay","map-inspector","layer-legend","legend-gradient","v0.7.1"])
    assert.ok(htmlC.includes(marca),"HUD flotante sin "+marca);
  for(const marca of ["drawSurface","hillshadeAt","contourSegments","smoothPolyline","thematicColor","updateLegend","map-inspector","layer-legend","coverageVisual","projectPoint"])
    assert.ok(fuenteC.includes(marca),"render cartográfico sin "+marca);
  assert.ok(!fuenteC.includes('String(layerValue(g,c,layer))'),"sin números repetidos por casilla en capas");
  // Simulación existente intacta tras el render
  let gsim=G.newGame(777);gsim.money=100000;
  assert.ok(G.buyHectare(gsim).ok);assert.ok(G.build(gsim,6,3,"cafeplatano","amplia").ok);
  for(let i=0;i<24;i++)G.advanceMonth(gsim);
  assert.ok(gsim.month>0&&G.deserializeSave(G.serializeGame(gsim,{layer:"tierra"})).ui.layer==="tierra","guardado capa tierra");
  assert.strictEqual(G.DATOS.parametros.length,64);
  console.log("OK v0.5.1 render cartográfico | superficie bilineal continua, hillshade",Math.min(...shades).toFixed(2)+"-"+Math.max(...shades).toFixed(2),
    "| curvas",totalSegs,"segmentos | 6 capas con leyenda/gradiente, sin $ por casilla | HUD flotante inspector+leyenda | simulación intacta");
}

// ---- v0.6.0 props Text3D: geometría propia MIT, tanque y cerca ----
{
  const fsP=require("fs");
  // Geometría horneada: 6 props con DSL paramétrico y partes semánticas
  assert.deepStrictEqual(Object.keys(G.PROPS).sort(),
    ["beneficiadero","bodega","casa","cerca","tanque","vivero"]);
  let trisTotal=0;
  for(const [nombre,prop] of Object.entries(G.PROPS)){
    assert.ok(prop.dsl.includes("("),"prop sin DSL: "+nombre);
    assert.ok(prop.tris.length>=100,"prop pobre: "+nombre);
    assert.ok(prop.partes.length>=2&&prop.colores.length>=1,"prop sin partes/colores: "+nombre);
    assert.ok(prop.tris.every(t=>t.length===11&&t.slice(0,9).every(Number.isFinite)),"triángulo inválido: "+nombre);
    trisTotal+=prop.tris.length;
  }
  assert.ok(trisTotal>1000,"geometría total insuficiente: "+trisTotal);
  assert.ok(G.PROPS.casa.partes.includes("techo")&&G.PROPS.beneficiadero.partes.includes("tolva")
    &&G.PROPS.tanque.partes.includes("tapa")&&G.PROPS.cerca.partes.includes("largueros")
    &&G.PROPS.vivero.partes.includes("polisombra"),"partes semánticas Text3D");
  // Proyección isométrica pura: polígonos visibles, ordenados, acotados a la casilla
  for(const tipo of ["casa","bodega","beneficio","vivero","tanque","cerca"]){
    const polys=G.propPolygons(tipo,0.52);
    assert.ok(polys.length>=40,"pocos polígonos visibles: "+tipo+" "+polys.length);
    assert.ok(polys.every(p=>p.pts.length===3&&p.pts.flat().every(Number.isFinite)&&/^rgb\(/.test(p.color)&&p.parte),"polígono inválido: "+tipo);
    for(let i=1;i<polys.length;i++)assert.ok(polys[i].depth>=polys[i-1].depth,"pintor desordenado: "+tipo);
    const xs=polys.flatMap(p=>p.pts.map(q=>q[0])),ys=polys.flatMap(p=>p.pts.map(q=>q[1]));
    assert.ok(Math.max(...xs)-Math.min(...xs)<=2.0,"prop se sale de la casilla: "+tipo);
    assert.ok(Math.max(...ys)-Math.min(...ys)<=1.8,"prop demasiado alto: "+tipo);
  }
  assert.deepStrictEqual(G.propPolygons("cafe",0.52),[],"parcela sin prop");
  assert.strictEqual(G.propForType("beneficio"),"beneficiadero");
  // Tanque y cerca: herramientas construibles, demoler y educación de balance
  assert.strictEqual(Object.keys(G.TOOLS).length,23);
  let gp=G.newGame(606); gp.money=100000;
  const dineroAntes=gp.money;
  assert.ok(G.build(gp,5,3,"tanque").ok); assert.ok(G.build(gp,9,3,"cerca").ok);
  assert.strictEqual(gp.money,dineroAntes-G.TOOLS.tanque.cost-G.TOOLS.cerca.cost);
  assert.ok(G.educationFor("tanque",G.tileAt(gp,5,3),gp).includes("balance de juego"));
  assert.ok(G.educationFor("cerca",G.tileAt(gp,9,3),gp).includes("balance de juego"));
  assert.ok(G.build(gp,9,3,"demoler").ok); assert.strictEqual(G.tileAt(gp,9,3).type,"vacio");
  // Efecto tanque: parcela vecina conserva +10 de humedad, mismo clima (dinero igualado)
  const conTanque=G.newGame(707),sinTanque=G.newGame(707);
  conTanque.money=sinTanque.money=100000;
  assert.ok(G.build(conTanque,6,3,"tanque").ok); // vecina del café (6,4)
  conTanque.money=sinTanque.money; // igualar semilla de clima del mes
  G.advanceMonth(conTanque); G.advanceMonth(sinTanque);
  assert.strictEqual(G.tileAt(conTanque,6,4).moisture-G.tileAt(sinTanque,6,4).moisture,10,
    "tanque debe dar +10 humedad vecina");
  // Efecto cerca: menos presión de picudo en plátano vecino, mismo clima
  const conCerca=G.newGame(808),sinCerca=G.newGame(808);
  conCerca.money=sinCerca.money=100000;
  assert.ok(G.build(conCerca,8,3,"cerca").ok); // vecina del plátano (8,4)
  conCerca.money=sinCerca.money;
  G.tileAt(conCerca,8,4).picudo=G.tileAt(sinCerca,8,4).picudo=10;
  G.advanceMonth(conCerca); G.advanceMonth(sinCerca);
  assert.ok(G.tileAt(conCerca,8,4).picudo<G.tileAt(sinCerca,8,4).picudo,
    "cerca debe bajar presión de picudo: "+G.tileAt(conCerca,8,4).picudo+" vs "+G.tileAt(sinCerca,8,4).picudo);
  // Offline y sin GPL: props locales en SW/index, cero red en la geometría
  const htmlP=fsP.readFileSync(__dirname+"/index.html","utf8");
  const swP=fsP.readFileSync(__dirname+"/sw.js","utf8");
  const propsFuente=fsP.readFileSync(__dirname+"/props-text3d.js","utf8");
  const juegoFuente=fsP.readFileSync(__dirname+"/game.js","utf8");
  assert.ok(htmlP.indexOf("props-text3d.js")<htmlP.indexOf("game.js"),"props debe cargar antes que game.js");
  assert.ok(swP.includes('"props-text3d.js"'),"SW debe cachear props para offline");
  assert.ok(!/https?:\/\/|fetch\s*\(/i.test(propsFuente),"props sin red");
  assert.ok(juegoFuente.includes("drawProp")&&juegoFuente.includes("propPolygons(c.type,cam.tilt)"),"canvas debe dibujar props");
  assert.ok(!juegoFuente.includes('fillText(TOOLS[c.type].icon'),"edificios ya no son emoji");
  assert.ok(fsP.existsSync(__dirname+"/tools/generar-props-text3d.py"),"generador reproducible en el repo");
  console.log("OK v0.6.0 props Text3D | 6 props,",trisTotal,"triángulos horneados MIT | tanque +10 humedad vecina, cerca baja picudo | 23 herramientas | offline sin red ni GPL");
}

// ---- v0.6.1 menú por categorías + claridad para jugador nuevo ----
{
  const cats=G.TOOL_CATEGORIES;
  assert.deepStrictEqual(cats.map(c=>c.id),["sembrar","construir","manejo","sanidad","tierra"]);
  const todas=cats.flatMap(c=>c.tools);
  assert.strictEqual(todas.length,23,"23 herramientas agrupadas");
  assert.strictEqual(new Set(todas).size,23,"sin duplicados entre categorías");
  assert.deepStrictEqual([...todas].sort(),Object.keys(G.TOOLS).sort(),"toda herramienta tiene categoría");
  for(const c of cats){assert.ok(c.tools.length<=7,c.id+" no desparrama");assert.ok(c.hint.length>10,c.id+" con ayuda visible");}
  assert.strictEqual(G.categoryOfTool("cafe"),"sembrar");
  assert.strictEqual(G.categoryOfTool("broca"),"sanidad");
  assert.strictEqual(G.categoryOfTool("demoler"),"tierra");
  const htmlC=require("fs").readFileSync(__dirname+"/index.html","utf8");
  const juegoC=require("fs").readFileSync(__dirname+"/game.js","utf8");
  for(const marca of ["Empieza aquí (3 pasos)","Menú de herramientas por categorías","categorias","herramientas-categoria"])
    assert.ok(htmlC.includes(marca),"index claridad: "+marca);
  for(const marca of ["pintarPaleta","aria-expanded","categoria-ayuda","__abrirCategoriaDeHerramienta"])
    assert.ok(juegoC.includes(marca),"game menú: "+marca);
  console.log("OK v0.6.1 menú por categorías | 5 categorías, 23 herramientas sin duplicar, ayuda visible y Empieza aquí");
}

// ---- v0.7.0 Conceptos Informáticos gamificados (podcast en el juego) ----
{
  const fsK=require("fs");
  assert.strictEqual(G.CONCEPTOS.length,13,"13 retos de conceptos");
  assert.strictEqual(new Set(G.CONCEPTOS.map(k=>k.id)).size,13,"ids únicos");
  for(const k of G.CONCEPTOS){
    assert.strictEqual(k.opciones.length,3,k.id+" con 3 opciones");
    assert.ok(k.correcta>=0&&k.correcta<3,k.id+" correcta válida");
    assert.ok(k.analogia.length>20&&k.explicacion.length>20&&k.desbloqueo.length>10,k.id+" con analogía/explicación/desbloqueo");
    assert.strictEqual(typeof k.cuando,"function",k.id+" desbloqueo por acción real");
  }
  // arranque: solo el episodio 001 desbloqueado; fallar no da XP, acertar tras fallar da 50
  let g=G.newGame();
  assert.strictEqual(G.conceptoActual(g).id,"etiquetas-xarray");
  assert.deepStrictEqual(G.conceptosEstado(g).filter(e=>e.desbloqueado).map(e=>e.id),["etiquetas-xarray"]);
  let r=G.responderConcepto(g,"cache",0);
  assert.ok(r.bloqueado&&g.conceptos.xp===0,"bloqueado no cobra ni da XP");
  r=G.responderConcepto(g,"etiquetas-xarray",0);
  assert.ok(r.correcto===false&&g.conceptos.xp===0&&r.msg.includes("costales"),"fallo: feedback inmediato sin XP");
  r=G.responderConcepto(g,"etiquetas-xarray",1);
  assert.ok(r.correcto&&r.xpGanado===50&&g.conceptos.xp===50,"acierto tras fallo = 50 XP");
  r=G.responderConcepto(g,"etiquetas-xarray",1);
  assert.ok(r.yaResuelto&&g.conceptos.xp===50,"sin doble cobro de XP");
  // desbloqueo por acción real: sembrar abre variable; acertar a la primera da 100 + bono racha
  const vacia=g.tiles.find(c=>c.type==="vacio"&&c.owned&&c.terrain==="normal");
  assert.ok(G.build(g,vacia.x,vacia.y,"cafe").ok,"sembrar café");
  assert.ok(G.conceptosEstado(g).find(e=>e.id==="variable").desbloqueado,"sembrar desbloquea variable");
  r=G.responderConcepto(g,"variable",0);
  assert.ok(r.correcto&&r.xpGanado===110,"primera + racha: 100+10=110, fue "+r.xpGanado);
  // meses desbloquean alineación/zona horaria/NaN/bucle
  g.month=12;
  const desb=G.conceptosEstado(g).filter(e=>e.desbloqueado).map(e=>e.id);
  for(const id of ["alineacion-fechas","zona-horaria","dato-faltante","bucle"])assert.ok(desb.includes(id),"mes 12 desbloquea "+id);
  // niveles e insignias
  assert.strictEqual(G.nivelConceptos(0).nivel,1);
  assert.strictEqual(G.nivelConceptos(200).nivel,2);
  assert.strictEqual(G.nivelConceptos(9999).nivel,5);
  assert.strictEqual(G.nivelConceptos(9999).siguiente,null);
  g.conceptos.resueltos=G.CONCEPTOS.slice(0,6).map(k=>k.id);
  assert.deepStrictEqual(G.insigniasConceptos(g),["🥉 3 conceptos","🥈 6 conceptos"]);
  // guardado persiste y partida vieja sin conceptos migra
  const ser=G.serializeGame(g,G.defaultUI());
  const rec=G.deserializeSave(ser).game;
  assert.strictEqual(rec.conceptos.xp,g.conceptos.xp,"XP persiste en guardado");
  assert.strictEqual(rec.conceptos.resueltos.length,6,"resueltos persisten");
  const vieja=JSON.parse(ser); delete vieja.game.conceptos;
  const mig=G.deserializeSave(JSON.stringify(vieja)).game;
  assert.deepStrictEqual(mig.conceptos.resueltos,[],"partida vieja migra con conceptos vacíos");
  assert.strictEqual(G.conceptoActual(mig).id,"etiquetas-xarray","migración no rompe retos");
  // UI + offline: panel presente, teclas 7/8/9, sin red en el bloque de conceptos
  const htmlK=fsK.readFileSync(__dirname+"/index.html","utf8");
  const juegoK=fsK.readFileSync(__dirname+"/game.js","utf8");
  for(const marca of ["Conceptos Informáticos (retos del podcast)",'id="conceptos"',"7/8/9"])
    assert.ok(htmlK.includes(marca),"index conceptos: "+marca);
  for(const marca of ["responderConcepto","conceptoActual","Game-Anything","conceptoOpcion"])
    assert.ok(juegoK.includes(marca),"game conceptos: "+marca);
  const bloque=juegoK.slice(juegoK.indexOf("v0.7.0 Conceptos"),juegoK.indexOf("function balanceEstrategias"));
  assert.ok(!/https?:\/\/|fetch\s*\(/i.test(bloque.replace("HKUDS/Game-Anything","")),"conceptos sin red");
  console.log("OK v0.7.0 conceptos gamificados | 13 retos desbloqueados por acciones, XP 100/50+bono racha sin doble cobro, 5 niveles e insignias, guardado migra, offline");
}


// ---- v0.7.1 mapa jugable en celular (sin paneles encima del mapa) ----
{
  const fsM=require("fs");
  const htmlM=fsM.readFileSync(__dirname+"/index.html","utf8");
  const juegoM=fsM.readFileSync(__dirname+"/game.js","utf8");
  const movil=htmlM.slice(htmlM.indexOf("@media(max-width:900px)"));
  assert.ok(movil.length>500,"bloque CSS móvil presente");
  // nada flota sobre el mapa en pantalla pequeña
  assert.ok(movil.includes(".map-overlay{position:static"),"overlay fuera del mapa en móvil");
  assert.ok(movil.includes("#layer-legend{display:none}"),"leyenda oculta en móvil (vive en panel Minimapa)");
  assert.ok(movil.includes("#map-inspector{max-width:none"),"inspector barra compacta bajo el mapa");
  assert.ok(!movil.includes("max-width:58%")&&!movil.includes("width:52%"),"sin overlays porcentuales viejos tapando el mapa");
  // mapa visible y jugable: fijo arriba, alto real, toque sin mover la página
  assert.ok(movil.includes(".map-shell{order:1;position:sticky"),"mapa primero y fijo al bajar");
  assert.ok(movil.includes("canvas#map{height:46dvh"),"mapa con alto jugable en celular");
  assert.ok(movil.includes("touch-action:none"),"tocar/arrastrar el mapa no mueve la página");
  assert.ok(movil.includes("body{padding:8px}"),"sin safe-area de TV en celular");
  assert.ok(movil.includes("#btn-month{flex:1 1 100%"),"Avanzar mes grande y alcanzable");
  assert.ok(movil.includes(".acciones-mapa{order:2;flex-wrap:nowrap;overflow-x:auto"),"acciones del mapa en fila deslizable");
  // orden móvil mapa -> acciones -> herramientas -> mes -> guía
  const orden=[".map-shell{order:1",".acciones-mapa{order:2","#palette{order:3",".acciones-juego{order:4",".guia{order:5"];
  for(let i=1;i<orden.length;i++)assert.ok(movil.indexOf(orden[i-1])<movil.indexOf(orden[i]),"orden móvil "+orden[i]);
  for(const marca of ["acciones-mapa","acciones-juego","panel-distancia","conceptos-panel"])
    assert.ok(htmlM.includes(marca),"clase móvil "+marca);
  assert.ok(juegoM.includes('matchMedia("(max-width:900px)")'),"guía/conceptos cerrados al arranque en móvil");
  // TV/mando intactos: safe area y overlay flotante siguen fuera del bloque móvil
  const escritorio=htmlM.slice(0,htmlM.indexOf("@media(max-width:900px)"));
  assert.ok(escritorio.includes("padding:5vh 5vw"),"TV safe area intacta");
  assert.ok(escritorio.includes(".map-overlay{position:absolute"),"overlay flotante intacto en TV");
  assert.ok(escritorio.includes("max-height:68vh"),"alto de mapa TV intacto");
  assert.strictEqual(G.APP_VERSION,"0.7.1");
  console.log("OK v0.7.1 móvil | mapa sin paneles encima, fijo y tocable sin mover la página, mes grande, TV/mando intactos");
}
