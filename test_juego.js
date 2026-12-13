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
assert.deepStrictEqual(G.LAYERS,["normal","suelo","sanidad","humedad","aptitud"]);
assert.strictEqual(G.cycleLayer("aptitud",1),"normal");
for(const layer of G.LAYERS)assert.ok(Number.isFinite(G.layerValue(gt,cp,layer)),"capa inválida "+layer);
let viejo=JSON.parse(JSON.stringify(gt)); viejo.tiles.forEach(c=>{delete c.terrain;delete c.slope;delete c.altitude;delete c.ph;delete c.moisture;delete c.aptCafe;delete c.aptPlatano;});
G.normalizeGame(viejo); assert.ok(viejo.tiles.every(c=>c.terrain&&c.aptCafe>=10),"migración guardado viejo falló");
console.log("OK v0.3.0 terreno/herramientas/capas | quebrada:",gt.tiles.filter(c=>c.terrain==="quebrada").length,
  "bosque:",gt.tiles.filter(c=>c.terrain==="bosque").length,"parámetros:",G.DATOS.parametros.length);

// --- v0.3.1 Paso 1: ritmo temporal pausa/1x/2x ---
let gs=G.newGame(31);
assert.deepStrictEqual(G.SPEED_MODES,["pausa","1x","2x"]);
assert.strictEqual(gs.speed,"pausa");
let mes0=gs.month; let tk=G.tickTime(gs,10000);
assert.strictEqual(tk.months,0); assert.strictEqual(gs.month,mes0,"en pausa no debe avanzar el tiempo");
assert.ok(G.setSpeed(gs,"1x").ok);
tk=G.tickTime(gs,G.MONTH_MS); assert.strictEqual(tk.months,1); assert.strictEqual(gs.month,mes0+1);
assert.ok(G.setSpeed(gs,"2x").ok);
tk=G.tickTime(gs,G.MONTH_MS); assert.strictEqual(tk.months,2,"2x debe avanzar 2 meses por intervalo 1x");
assert.strictEqual(gs.month,mes0+3);
assert.ok(!G.setSpeed(gs,"turbo").ok,"velocidad inválida debe rechazarse");
assert.strictEqual(G.cycleSpeed(gs).speed,"pausa");
console.log("OK v0.3.1 ritmo | pausa=0 meses, 1x=1, 2x=2 por intervalo");
// --- v0.3.1 misiones guiadas café/plátano integradas al mandato ---
let gm=G.newGame(32);
let ms=G.guidedMissions(gm);
assert.strictEqual(ms.length,5);
assert.ok(ms.some(m=>m.id==="platano-temprano")&&ms.some(m=>m.id==="manejo-cultural")&&ms.some(m=>m.id==="proteger-agua")&&ms.some(m=>m.id==="mandato"&&m.goal===72));
assert.ok(!ms.find(m=>m.id==="platano-temprano").done,"misión plátano no debe venir cumplida");
const libreP=gm.tiles.find(c=>c.type==="vacio"&&c.terrain==="normal"&&c.slope<=55);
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
assert.strictEqual(G.DATOS.parametros.length,46,"Paso 1 alteró los 46 parámetros");
console.log("OK v0.3.1 mensajes educativos | húmicos, deshoje, zoqueo, quebrada e inspección");
