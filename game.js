"use strict";
/* Simulación de Cultivos — simulador agronómico cafetero. Autor: Lucas Mateo Tabares Franco.
   Lógica pura testeable en Node + capa DOM/canvas/mando para Xbox PWA. */
const W = 14, H = 10;
const DATOS = (typeof DATOS_LIBROS!=="undefined")?DATOS_LIBROS:require("./datos.js");
const P = {}; DATOS.parametros.forEach(p=>P[p.id]=p.valor);
/* v0.2.0 data-driven: valores salen de datos-libros.json (libros de Lucas), no de la cabeza del programador. */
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
  broca:{name:"Control broca",cost:180,icon:"🪲",color:"#a33",desc:"Re-recolección y control: baja broca."},
  roya:{name:"Control roya",cost:180,icon:"🍂",color:"#c96a27",desc:"Manejo de roya: baja presión de roya."},
  demoler:{name:"Demoler",cost:0,icon:"🧹",color:"#888",desc:"Quita lo construido (sin reembolso)."}
};
const PARCEL = ["cafe","platano","cafeplatano"];
const MESES = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
const LLUVIA_BASE = [90,110,160,210,200,130,80,90,170,230,210,140]; // mm/mes aprox. zona cafetera
function rnd(seed){ let s=seed>>>0; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
function newGame(seed){
  const r = rnd(seed||20261213);
  const tiles=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)
    tiles.push({x,y,type:"vacio",soil:45+Math.round(r()*35),age:0,health:80,broca:1+Math.round(r()*6),roya:2+Math.round(r()*8),sigatoka:2+Math.round(r()*8),boost:0,fert:0});
  const g={money:25000,debt:0,month:0,year:1,price:Math.round(P.precio_carga_nov2025/1000),rain:120,workers:6,pop:6,
    cargasTotal:0,ingresosTotal:0,tiles,log:["Bienvenido, alcalde agrónomo. Construye caminos, casas y parcelas."],
    over:null,seed:seed||20261213,harvests:0};
  // arranque jugable: camino central + casa + bodega + 2 parcelas
  const put=(x,y,t,age)=>{const c=tileAt(g,x,y);c.type=t;c.age=age||12;};
  for(let x=2;x<12;x++)put(x,5,"camino");
  put(3,4,"casa");put(4,4,"bodega");put(6,4,"cafe",36);put(7,4,"cafeplatano",36);put(8,4,"platano",14); // arranque con cultivo adulto: café nuevo tarda 18 meses (datos)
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
function build(g,x,y,tool){
  if(g.over) return {ok:false,msg:"Partida terminada."};
  const c=tileAt(g,x,y), t=TOOLS[tool]; if(!t)return{ok:false,msg:"Herramienta inválida."};
  if(["humicos","fertilizar","broca","roya"].includes(tool)){
    if(!PARCEL.includes(c.type))return{ok:false,msg:"Aplica eso sobre una parcela (café/plátano/asocio)."};
    if(g.money<t.cost)return{ok:false,msg:"Sin presupuesto."};
    g.money-=t.cost;
    if(tool==="humicos"){c.soil=Math.min(100,c.soil+6);c.boost=Math.min(20,c.boost+5);} // efecto modesto: evidencia moderada en vivero, cero contra sigatoka (datos)
    if(tool==="fertilizar"){c.fert=3;c.soil=Math.max(0,c.soil-2);}
    if(tool==="broca")c.broca=Math.max(0,Math.min(c.broca,P.broca_umbral_accion/2));
    if(tool==="roya"){c.roya=Math.max(0,Math.min(c.roya,P.roya_umbral_accion/2));c.sigatoka=Math.max(0,(c.sigatoka||0)-4);} // deshoje/manejo cultural
    c.health=Math.min(100,c.health+6);
    return{ok:true,msg:t.name+" aplicado en ("+x+","+y+")."};
  }
  if(tool==="demoler"){ if(c.type==="vacio")return{ok:false,msg:"Ya está vacío."}; c.type="vacio";c.age=0;return{ok:true,msg:"Demolido."}; }
  if(c.type!=="vacio")return{ok:false,msg:"Casilla ocupada por "+c.type+"."};
  let cost=t.cost; if(PARCEL.includes(tool)&&count(g,"vivero")>0)cost=Math.round(cost*0.85);
  if(g.money<cost)return{ok:false,msg:"Sin presupuesto: cuesta $"+cost+". Pide crédito (botón Crédito)."};
  g.money-=cost; c.type=tool; c.age=0; if(PARCEL.includes(tool)){c.health=85;c.broca=2;c.roya=3;c.sigatoka=3;}
  g.pop=capacity(g);
  return{ok:true,msg:t.name+" construido en ("+x+","+y+") por $"+cost+"."};
}
function loan(g,amount){
  amount=amount||3000; if(g.debt+amount>20000)return{ok:false,msg:"Banco: cupo máximo $20.000 de deuda."};
  g.debt+=amount; g.money+=amount; return{ok:true,msg:"Crédito +$"+amount+" (interés 1.5%/mes)."};
}
function payDebt(g,amount){
  amount=Math.min(amount||1000,g.debt,g.money); if(amount<=0)return{ok:false,msg:"Nada que abonar."};
  g.debt-=amount; g.money-=amount; return{ok:true,msg:"Abonaste $"+amount+" a la deuda."};
}
function advanceMonth(g){
  if(g.over)return{ok:false,msg:"Partida terminada: "+g.over};
  const r=rnd(g.seed+g.year*100+g.month*7+Math.round(g.money));
  const mesIdx=g.month%12;
  g.rain=Math.max(10,Math.round(LLUVIA_BASE[mesIdx]*(0.6+r()*0.9)));
  g.price=Math.max(900,Math.round(g.price*(0.92+r()*0.18)));
  const cosechaCafe=[3,4,9,10].includes(mesIdx); // abr,may,oct,nov
  const secano=g.rain<80, exceso=g.rain>260;
  const cap=capacity(g), need=laborNeeded(g);
  const laborFactor=need===0?1:Math.min(1,cap/Math.max(1,need));
  const beneficio=count(g,"beneficio")>0, bodega=count(g,"bodega")>0, riegoN=count(g,"riego");
  let ingresos=0,cargas=0,gastos=0; const eventos=[];
  for(const c of g.tiles){
    if(c.type!=="vacio")c.age++;
    if(!PARCEL.includes(c.type))continue;
    // suelo y sanidad
    const sombraCerca=g.tiles.some(o=>o.type==="sombra"&&Math.abs(o.x-c.x)+Math.abs(o.y-c.y)<=1);
    if(c.type==="platano"||c.type==="cafeplatano"||sombraCerca)c.soil=Math.min(100,c.soil+0.6);
    else c.soil=Math.max(0,c.soil-0.35);
    const humedad=g.rain/200;
    c.roya=Math.max(0,Math.min(60,c.roya+(humedad>1?2.5:-1.5)-(sombraCerca?1:0)+(c.type==="cafe"?1:0)));
    c.broca=Math.max(0,Math.min(40,c.broca+(cosechaCafe?1.2:-0.6)));
    if(c.type!=="cafe")c.sigatoka=Math.max(0,Math.min(60,(c.sigatoka||3)+(humedad>1?2:-1)));
    c.health=Math.max(5,Math.min(100,Math.round(40+c.soil*0.4-c.roya*0.6-c.broca*1.2-(c.type!=="cafe"?(c.sigatoka||0)*0.3:0)+c.boost+(c.fert>0?8:0))));
    if(c.fert>0)c.fert--; if(c.boost>0)c.boost=Math.max(0,c.boost-2);
    const base=(c.soil/60)*(c.health/80)*laborFactor*(nearRoad(g,c)?1.1:0.85);
    // plátano: t/ha de los libros x 0,1 ha / 12 meses, precio balance $1,2/kg (dinero juego = miles COP)
    if(c.age>=9&&(c.type==="platano"||c.type==="cafeplatano")){
      const tHa=c.type==="platano"?P.platano_rendimiento_mono:4.7; // asocio 4,5-4,9 t/ha/ciclo La Catalina
      let ing=tHa*1000*P.parcela_ha/12*1.2*base*(secano&&riegoN===0?0.55:1); ingresos+=ing;
    }
    // café: cargas/ha/año de El Agrado x 0,1 ha, repartidas en 4 meses de cosecha; edad 18-36 rampa
    const edadFactor=c.age<P.cafe_edad_primera_cosecha?0:Math.min(1,0.35+0.65*(c.age-P.cafe_edad_primera_cosecha)/(P.cafe_edad_plena-P.cafe_edad_primera_cosecha));
    if(edadFactor>0&&cosechaCafe&&(c.type==="cafe"||c.type==="cafeplatano")){
      let cg=P.cafe_cargas_ha_ano*P.parcela_ha/4*edadFactor*base*(secano&&riegoN===0?0.6:1)*(exceso?0.85:1);
      if(c.type==="cafeplatano")cg*=(c.fert>0?0.75:0.72); // -25% fertilizado / -28% sin fertilizar, La Catalina
      if(!bodega)cg*=0.9;
      cargas+=cg;
      ingresos+=cg*g.price*(beneficio?1.2:1); // precio carga real escalado /1000
      gastos+=cg*P.factor_cereza_pergamino*P.carga_kg*(P.destajo_cereza/1000); // destajo $822/kg cereza escalado
    }
  }
  if(cargas>0){g.harvests++;g.cargasTotal+=cargas;}
  // gastos: mano de obra, mantenimiento, interés
  gastos+=need*38 + count(g,"camino")*4 + count(g,"beneficio")*120 + count(g,"bodega")*40 + count(g,"vivero")*50;
  const interes=Math.round(g.debt*0.015); gastos+=interes;
  ingresos=Math.round(ingresos); gastos=Math.round(gastos);
  g.money+=ingresos-gastos; g.ingresosTotal+=ingresos; g.pop=cap; g.workers=Math.min(cap,need);
  if(secano)eventos.push("Mes seco ("+g.rain+" mm): sin riego, el rendimiento cae.");
  if(exceso)eventos.push("Exceso de lluvia ("+g.rain+" mm): presión de roya.");
  if(cosechaCafe&&cargas>0)eventos.push("Cosecha de café: "+cargas.toFixed(1)+" cargas vendidas.");
  if(laborFactor<1)eventos.push("Falta mano de obra: construye casas ("+need+" jornales vs "+cap+" disponibles).");
  if(interes>0)eventos.push("Interés del crédito: $"+interes+".");
  const resumen=MESES[mesIdx]+" año "+g.year+": lluvia "+g.rain+" mm, precio café $"+g.price+
    ", ingresos $"+ingresos+", gastos $"+gastos+", caja $"+g.money+", deuda $"+g.debt+".";
  g.log.unshift(resumen); eventos.forEach(e=>g.log.unshift("• "+e));
  g.log=g.log.slice(0,30);
  g.month++; if(g.month%12===0)g.year++;
  // victoria / derrota
  const soilAvg=avgSoil(g);
  if(g.money<-2000||g.debt>=20000&&g.money<0){g.over="derrota: quiebra. La vereda quedó endeudada.";}
  else if(g.cargasTotal>=25&&g.money>=30000&&soilAvg>=55){g.over="victoria: vereda próspera, 25+ cargas, caja sana y suelo vivo.";}
  else if(g.year>6){g.over=(g.money>0&&g.cargasTotal>=30)?"victoria: fin del mandato con finca viable.":"derrota: fin del mandato sin cumplir metas.";}
  if(g.over)g.log.unshift("🏁 "+g.over);
  return{ok:true,msg:resumen,ingresos,gastos,cargas,eventos};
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
  module.exports={W,H,TOOLS,DATOS,P,newGame,build,advanceMonth,loan,payDebt,objectives,avgSoil,count,capacity,laborNeeded,tileAt};
}
/* ---------- capa navegador / Xbox ---------- */
if(typeof document!=="undefined"){
  let g; try{const s=localStorage.getItem("simulacion-de-cultivos")||localStorage.getItem("vereda-viva");g=s?JSON.parse(s):newGame();}catch(e){g=newGame();}
  let tool="cafe",cursor={x:6,y:3},playing=false,timer=null;
  const $=id=>document.getElementById(id);
  const canvas=$("map"),ctx=canvas.getContext("2d");
  function save(){try{localStorage.setItem("simulacion-de-cultivos",JSON.stringify(g));}catch(e){}}
  function draw(){
    const cw=canvas.width/W,ch=canvas.height/H;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const c of g.tiles){
      const x=c.x*cw,y=c.y*ch;
      ctx.fillStyle=c.type==="vacio"?("rgb("+(120+c.soil)+","+(150+c.soil/2)+",80)"):TOOLS[c.type].color;
      ctx.fillRect(x+1,y+1,cw-2,ch-2);
      ctx.strokeStyle="rgba(0,0,0,.18)";ctx.strokeRect(x+1,y+1,cw-2,ch-2);
      if(c.type!=="vacio"){ctx.font=Math.round(ch*0.52)+"px serif";ctx.textAlign="center";ctx.textBaseline="middle";
        ctx.fillText(TOOLS[c.type].icon,x+cw/2,y+ch/2);}
      if(PARCEL.includes(c.type)&&(c.broca>P.broca_umbral_accion||c.roya>P.roya_umbral_accion||(c.sigatoka||0)>15)){ctx.fillStyle="#ff5252";ctx.beginPath();ctx.arc(x+cw-9,y+9,6,0,7);ctx.fill();}
    }
    ctx.strokeStyle="#fff";ctx.lineWidth=4;ctx.strokeRect(cursor.x*cw+2,cursor.y*ch+2,cw-4,ch-4);
    ctx.strokeStyle="#111";ctx.lineWidth=1.5;ctx.strokeRect(cursor.x*cw+5,cursor.y*ch+5,cw-10,ch-10);
  }
  function render(msg){
    draw();
    $("hud").innerHTML=
      "<b>"+MESES[g.month%12]+" · Año "+g.year+"</b> &nbsp; 💰 $"+g.money+" &nbsp; 🏦 Deuda $"+g.debt+
      " &nbsp; ☕ Precio $"+g.price+" &nbsp; 🌧️ "+g.rain+" mm &nbsp; 👷 "+laborNeeded(g)+"/"+capacity(g)+
      " &nbsp; 🌍 Suelo "+avgSoil(g)+" &nbsp; 📦 "+g.cargasTotal.toFixed(1)+" cargas";
    $("objectives").innerHTML=objectives(g).map(o=>(o.done?"✅ ":"⬜ ")+o.label+" ("+o.now+"/"+o.goal+")").join("<br>");
    const c=tileAt(g,cursor.x,cursor.y);
    $("tileinfo").textContent="Cursor ("+cursor.x+","+cursor.y+"): "+c.type+" · suelo "+c.soil+" · salud "+c.health+" · broca "+(+c.broca).toFixed(1)+"% · roya "+(+c.roya).toFixed(1)+"% · sigatoka "+(+(c.sigatoka||0)).toFixed(1)+"%"+" · edad "+c.age+" meses";
    $("log").innerHTML=g.log.slice(0,8).map(l=>"<div>"+l+"</div>").join("");
    if(msg)$("msg").textContent=msg;
    document.querySelectorAll("[data-tool]").forEach(b=>{
      b.classList.toggle("sel",b.dataset.tool===tool);
      b.setAttribute("aria-pressed",b.dataset.tool===tool?"true":"false");
    });
    save();
  }
  function act(fn){const r=fn();render(r.msg);return r;}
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
  const panelDatos=$("datos-libros");
  if(panelDatos)panelDatos.innerHTML="<strong>📚 Datos de tus libros (v0.2.0)</strong><br>"+DATOS.parametros.map(p=>
    "• <b>"+p.id+"</b>: "+p.valor+" "+p.unidad+" <i>["+p.etiqueta+"]</i><br><small>"+p.fuente+" — "+p.uso_en_juego+"</small>").join("<br>");
  const btnDatos=$("btn-datos"); if(btnDatos)btnDatos.onclick=()=>{const d=$("panel-datos");d.hidden=!d.hidden;};
  $("btn-loan").onclick=()=>act(()=>loan(g));
  $("btn-pay").onclick=()=>act(()=>payDebt(g));
  $("btn-reset").onclick=()=>{g=newGame();render("Partida nueva.");};
  $("btn-play").onclick=()=>{playing=!playing;$("btn-play").textContent=playing?"⏸ Pausar":"▶ Auto";
    clearInterval(timer); if(playing)timer=setInterval(nextMonth,1600);};
  canvas.addEventListener("pointerdown",e=>{
    const r=canvas.getBoundingClientRect();
    cursor.x=Math.min(W-1,Math.floor((e.clientX-r.left)/r.width*W));
    cursor.y=Math.min(H-1,Math.floor((e.clientY-r.top)/r.height*H));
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
    else if(k==="q"||k==="e"){let i=keys.indexOf(tool);i=(i+(k==="e"?1:-1)+keys.length)%keys.length;tool=keys[i];}
    else return;
    render();
  });
  // mando Xbox: stick/cruceta mueve, A construye, B demoler, X mes, LB/RB herramienta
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
      if(edge(4)||edge(5)){let i=keys.indexOf(tool);i=(i+(edge(5)?1:-1)+keys.length)%keys.length;tool=keys[i];render(TOOLS[tool].name+": "+TOOLS[tool].desc);}
      padPrev=b;
    }
    requestAnimationFrame(pollPad);
  }
  window.__game={get state(){return g;},buildAt:(x,y,t)=>{cursor={x,y};tool=t;return buildHere();},
    advanceMonth:nextMonth,loan:()=>act(()=>loan(g)),render,tools:TOOLS};
  if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
  render("Elige herramienta y construye. Mando: cruceta mueve, A construye, X avanza mes, LB/RB cambia herramienta.");
  pollPad();
}
