// monta los juegos de Ronda, cada uno en un solo fichero: node juegos/ronda/montar.mjs [ronda|karts|libre]  (o npm run ronda)
//   sin juego     → todos, en public/<carpeta>/index.html
//   cada página lleva su edición (huella del contenido y día), y la misma en edicion.json, para el botón «Buscar actualizaciones»; si no cambia nada, se queda la que había
//   --artefacto X → el juego indicado, sin la cabecera de la web, para guardarlo como artefacto de Claude en el fichero X
// src/ tiene la ciudad y el paseo; sala/, las partidas con amigos; comun/, lo que comparten los juegos de coches; karts/ y libre/, lo propio de cada uno
import fs from 'fs';import path from 'path';import {createHash} from 'crypto';import {fileURLToPath} from 'url';
const D=path.dirname(fileURLToPath(import.meta.url)),lee=f=>fs.readFileSync(path.join(D,f),'utf8'),arg=process.argv.slice(2),ia=arg.indexOf('--artefacto');
const destino=ia>=0?arg.splice(ia,2)[1]:null;
const DE_PASEO=/^(17|18|19|20|22|23|24|25|90)-/; // textos, cuaderno, misiones, interiores y bucle del paseo: solo en su juego (el libre sí usa los nombres de lugares de 17 y los interiores)
const JUEGOS={ronda:{dirs:['src'],html:'src/index.html',web:'ronda'},karts:{dirs:['src','sala','comun','karts'],html:'karts/index.html',web:'ronda-karts',sin:DE_PASEO},libre:{dirs:['src','sala','comun','libre'],html:'libre/index.html',web:'ronda-libre',sin:/^(18|19|20|90)-/}};
const pon=s=>()=>s.replace(/<\/script/g,'<\\/script');
function monta(n,salida){const J=JUEGOS[n],quita=destino?'web':'artefacto';
  const F=J.dirs.flatMap(d=>fs.readdirSync(path.join(D,d)).filter(f=>/^\d\d-.*\.js$/.test(f)&&f!=='00-data.js'&&!(d==='src'&&J.sin&&J.sin.test(f))).map(f=>[f,d])).sort((a,b)=>a[0]<b[0]?-1:1);
  const cod=F.map(([f,d])=>`/* ==== ${d}/${f} ==== */\n`+lee(d+'/'+f)).join('\n');
  const html=lee(J.html).replace(new RegExp(`<!-- ${quita} -->[\\s\\S]*?<!-- /${quita} -->\\n?`,'g'),'').replace(/<!-- \/?(web|artefacto) -->\n?/g,'');
  let out=html.replace('/*__FONTS__*/',()=>lee('src/fuentes.css')).replace('/*__THREE__*/',pon(lee('vendor/three.iife.js'))).replace('/*__DATA__*/',()=>lee('src/00-data.js')).replace('/*__CODE__*/',pon(cod));
  new Function(cod); // si algún fichero tiene un error de sintaxis, para aquí
  if(!destino){const f=path.join(path.dirname(salida),'edicion.json'),id=createHash('sha256').update(out).digest('hex').slice(0,10),de=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{},ed={id,dia:de.id===id?de.dia:new Date().toISOString().slice(0,16)+'Z',web:J.web};
    out=out.replace('/*__EDICION__*/null',()=>JSON.stringify(ed));fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,JSON.stringify(ed)+'\n')}
  fs.mkdirSync(path.dirname(salida),{recursive:true});fs.writeFileSync(salida,out);console.log(path.relative(process.cwd(),salida),Math.round(out.length/1024)+' KB')}
const cuales=arg.length?arg:Object.keys(JUEGOS).filter(n=>fs.existsSync(path.join(D,JUEGOS[n].html)));
if(destino)monta(cuales[0]||'ronda',destino);else for(const n of cuales)monta(n,path.join(D,'../../public',JUEGOS[n].web,'index.html'));
