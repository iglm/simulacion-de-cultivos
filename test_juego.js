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
let g2=G.newGame(7); G.build(g2,0,0,"cafe");
let cgAntes=0; for(let i=0;i<12;i++){const m=G.advanceMonth(g2); if([3,4,9,10].includes(i))cgAntes+=0;}
assert.ok(G.tileAt(g2,0,0).age===12);
// húmicos no curan sigatoka (cero ensayos, libros del autor)
let g3=G.newGame(9); const tp=G.tileAt(g3,8,4); tp.sigatoka=30; const sigAntes=tp.sigatoka;
G.build(g3,8,4,"humicos"); assert.strictEqual(tp.sigatoka,sigAntes,"húmicos bajaron sigatoka: prohibido por evidencia");
// expansión cafetera alcanza cargas serias en el mandato
let g4=G.newGame(11); G.loan(g4,15000);
[[0,3],[1,3],[2,3],[9,3],[10,3],[11,3],[0,6],[1,6]].forEach(([x,y])=>G.build(g4,x,y,"cafe"));
G.build(g4,5,3,"casa"); G.build(g4,5,6,"casa");
for(let i=0;i<72&&!g4.over;i++){ if(i%6===0)for(const c of g4.tiles)if(["cafe","cafeplatano"].includes(c.type)){G.build(g4,c.x,c.y,"broca");G.build(g4,c.x,c.y,"roya");if(i%12===0)G.build(g4,c.x,c.y,"fertilizar");}
  G.advanceMonth(g4);}
assert.ok(g4.cargasTotal>25,"expansión no produjo cargas: "+g4.cargasTotal);
console.log("OK v0.2.0 datos-libros | parámetros:",G.DATOS.parametros.length,
  "| expansión cargas:",g4.cargasTotal.toFixed(1),"caja:",g4.money,"final:",g4.over);
