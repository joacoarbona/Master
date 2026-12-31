// monta el juego en un solo fichero: node juegos/ronda/montar.mjs  (o npm run ronda)
//   sin nada      → public/ronda/index.html, la versión de joaco.org/ronda
//   --artefacto X → la misma, sin la cabecera de la web, para publicarla como artefacto de Claude en el fichero X
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const D=path.dirname(fileURLToPath(import.meta.url)),lee=f=>fs.readFileSync(path.join(D,f),'utf8'),i=process.argv.indexOf('--artefacto');
const salida=i>0?process.argv[i+1]:path.join(D,'../../public/ronda/index.html'),quita=i>0?'web':'artefacto';
const cod=fs.readdirSync(path.join(D,'src')).filter(f=>/^\d\d-.*\.js$/.test(f)&&f!=='00-data.js').sort().map(f=>`/* ==== ${f} ==== */\n`+lee('src/'+f)).join('\n');
const pon=s=>()=>s.replace(/<\/script/g,'<\\/script');
const html=lee('src/index.html').replace(new RegExp(`<!-- ${quita} -->[\\s\\S]*?<!-- /${quita} -->\\n?`),'').replace(/<!-- \/?(web|artefacto) -->\n?/g,'');
const out=html.replace('/*__FONTS__*/',()=>lee('src/fuentes.css')).replace('/*__THREE__*/',pon(lee('vendor/three.iife.js'))).replace('/*__DATA__*/',()=>lee('src/00-data.js')).replace('/*__CODE__*/',pon(cod));
new Function(cod); // si algún fichero tiene un error de sintaxis, para aquí
fs.writeFileSync(salida,out);console.log(path.relative(process.cwd(),salida),Math.round(out.length/1024)+' KB');
