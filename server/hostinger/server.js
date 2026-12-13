"use strict";
/* Simulación de Cultivos — soporte Hostinger. Autor: Lucas Mateo Tabares Franco. MIT.
   Solo biblioteca estándar de Node. Lecturas públicas; respaldo exige SYNC_TOKEN
   configurado en el servidor (nunca en el cliente ni en el repositorio). */
const http=require("http"),fs=require("fs"),path=require("path"),crypto=require("crypto");
const PORT=Number(process.env.PORT||8793), HOST=process.env.HOST||"127.0.0.1";
const DATA_DIR=process.env.DATA_DIR||path.join(__dirname,"data");
const SYNC_TOKEN=process.env.SYNC_TOKEN||"";
function send(res,code,obj){const body=JSON.stringify(obj);res.writeHead(code,{"content-type":"application/json; charset=utf-8",
  "cache-control":"no-store","access-control-allow-origin":"*","access-control-allow-headers":"content-type,x-sync-token",
  "access-control-allow-methods":"GET,POST,OPTIONS"});res.end(body);}
function checksumTexto(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return ("00000000"+(h>>>0).toString(16)).slice(-8);}
function checksumSave(save){try{const d=JSON.parse(save);delete d.savedAt;return checksumTexto(JSON.stringify(d));}catch(e){return checksumTexto(save);}}
function tile(z,x,y){
  const ridge=Math.pow(Math.abs(x-6.5)/6.5,2)*420+Math.pow(Math.abs(y-4.5)/4.5,2)*260;
  const altitude=Math.round(900+x*30+(10-y)*20+ridge*0.75);
  const slope=Math.max(2,Math.min(62,Math.round(4+Math.abs(x-6.5)*3.2+Math.abs(y-4.5)*2.6+ridge/38)));
  const zona=altitude>=1900||slope>=48?"alta-montana":slope>=32?"ladera-montanosa":slope>=18?"ladera-suave":"valle-plano";
  return{z,x,y,altitude,slope,zona,cafeOptimo:altitude>=1200&&altitude<=1800,platanoOptimo:altitude<=1600};
}
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  if(req.method==="OPTIONS")return send(res,204,{});
  if(u.pathname==="/api/salud")return send(res,200,{ok:true,servicio:"simulacion-de-cultivos",version:"0.5.0",
    respaldoConfigurado:!!SYNC_TOKEN,fallback:"local-offline"});
  if(u.pathname==="/api/mapa")return send(res,200,{ok:true,ancho:14,alto:10,zonas:["valle-plano","ladera-suave",
    "ladera-montanosa","alta-montana","ribera","bosque"],tiles:"/api/tiles/{z}/{x}/{y}"});
  const m=u.pathname.match(/^\/api\/tiles\/(\d+)\/(\d+)\/(\d+)$/);
  if(m)return send(res,200,{ok:true,tile:tile(+m[1],+m[2],+m[3])});
  if(u.pathname==="/api/datos")return send(res,200,{ok:true,version:"0.5.0",parametros:64,
    etiquetas:["medido","literatura","extrapolado","balance de juego"],fuente:"datos-libros.json del repositorio"});
  if(u.pathname==="/api/sesion"&&req.method==="POST")
    return send(res,200,{ok:true,sesion:crypto.randomBytes(12).toString("hex"),modo:"anonima-sin-credenciales"});
  if(u.pathname==="/api/respaldo"&&req.method==="POST"){
    if(!SYNC_TOKEN)return send(res,503,{ok:false,error:"respaldo no configurado; seguir local-offline"});
    if(req.headers["x-sync-token"]!==SYNC_TOKEN)return send(res,401,{ok:false,error:"token de sincronización inválido"});
    let body="";req.on("data",c=>{body+=c;if(body.length>300000)req.destroy();});
    req.on("end",()=>{try{const data=JSON.parse(body);
      if(!data.save||data.checksum!==checksumSave(data.save))return send(res,400,{ok:false,error:"checksum inválido"});
      fs.mkdirSync(DATA_DIR,{recursive:true});
      const name="respaldo-"+data.checksum+".json";
      fs.writeFileSync(path.join(DATA_DIR,name),JSON.stringify({savedAt:new Date().toISOString(),checksum:data.checksum,save:data.save}));
      return send(res,200,{ok:true,checksum:data.checksum,bytes:data.save.length});
    }catch(e){return send(res,400,{ok:false,error:"JSON inválido"});}});
    return;
  }
  return send(res,404,{ok:false,error:"ruta no encontrada"});
});
if(require.main===module)server.listen(PORT,HOST,()=>console.log("simulacion-de-cultivos escuchando en "+HOST+":"+PORT));
module.exports={server,tile,checksumTexto,checksumSave};
