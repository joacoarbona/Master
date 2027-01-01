/* ───────── salas con código: hasta ocho personas en la misma partida ───────── */
/* Cada cual publica en un canal de dos servidores públicos de mensajería (EMQX y HiveMQ) a la vez. Todo va cifrado
   (AES-GCM) con una clave que sale del código de la sala, así que los servidores solo reparten datos ilegibles y el
   nombre del canal no descubre el código. No se guarda nada en ningún sitio. */
const SQ=new URLSearchParams(location.search),SV=1;
const SERV=(SQ.get('servidor')||'wss://broker.emqx.io:8084/mqtt,wss://broker.hivemq.com:8884/mqtt').split(',').filter(Boolean);
const ALFA='ABCDEFGHJKMNPQRSTUVWXYZ23456789',TE=new TextEncoder,TD=new TextDecoder;
const hexa=u=>{let s='';for(const b of u)s+=b.toString(16).padStart(2,'0');return s};
const alea=n=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return a};
const limpia=(s,n=16)=>String(s??'').replace(/[\u0000-\u001f<>&"']/g,'').trim().slice(0,n);
const codSala=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6),bonito=c=>c.slice(0,3)+' '+c.slice(3);
async function claveDe(cod,juego){const b=await crypto.subtle.importKey('raw',TE.encode(cod),'PBKDF2',false,['deriveBits']),k=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:TE.encode('ronda-'+juego+'-sala-1'),iterations:100000,hash:'SHA-256'},b,256));return{key:await crypto.subtle.importKey('raw',k.slice(0,16),{name:'AES-GCM'},false,['encrypt','decrypt']),canal:'ronda/'+juego+'/'+hexa(k.slice(16,26))}}
async function cierra(key,o){const iv=alea(12),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,TE.encode(JSON.stringify(o)))),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);return r}
async function abre(key,b){if(!key||b.length<29)return null;try{return JSON.parse(TD.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},key,b.subarray(12))))}catch(_){return null}}
/* cliente mínimo de MQTT 3.1.1 sobre WebSocket: publicar, suscribirse, latido, aviso de caída y reconexión */
const mqT=s=>{const b=typeof s==='string'?TE.encode(s):s,o=new Uint8Array(2+b.length);o[0]=b.length>>8&255;o[1]=b.length&255;o.set(b,2);return o};
function mqP(tipo,P){let L=0;for(const p of P)L+=p.length;const lb=[];let n=L;do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;lb.push(d)}while(n>0);const o=new Uint8Array(1+lb.length+L);o[0]=tipo;o.set(lb,1);let k=1+lb.length;for(const p of P){o.set(p,k);k+=p.length}return o}
class Cable{constructor(url,adios,llega,estado){Object.assign(this,{url,adios,llega,estado,subs:[],vivo:false,buf:null,n:0,fin:false,pid:1,yo:'rk'+hexa(alea(8))});this.abre()}
  abre(){if(this.fin)return;let w;try{w=new WebSocket(this.url,['mqtt'])}catch(_){this.otra();return}this.w=w;w.binaryType='arraybuffer';this.buf=null;w.onopen=()=>{try{w.send(mqP(0x10,[new Uint8Array([0,4,77,81,84,84,4,2|4,0,30]),mqT(this.yo),mqT(this.adios.canal),mqT(this.adios.dato)]))}catch(_){}};w.onmessage=e=>{if(typeof e.data!=='string')this.come(new Uint8Array(e.data))};w.onerror=()=>{};
    w.onclose=()=>{if(this.w!==w)return;clearInterval(this.lat);clearTimeout(this.lim);const v=this.vivo;this.vivo=false;if(v)this.estado(false,this);this.otra()};clearTimeout(this.lim);this.lim=setTimeout(()=>{if(!this.vivo&&this.w===w)try{w.close()}catch(_){}},9000)}
  otra(){if(this.fin)return;clearTimeout(this.rt);this.rt=setTimeout(()=>this.abre(),Math.min(15000,900*Math.pow(1.7,this.n++)))}
  oye(l){if(!l.length||!this.w)return;this.pid=this.pid%65535+1;const P=[new Uint8Array([this.pid>>8,this.pid&255])];for(const t of l)P.push(mqT(t),new Uint8Array([0]));try{this.w.send(mqP(0x82,P))}catch(_){}}
  sub(t){if(!this.subs.includes(t))this.subs.push(t);if(this.vivo)this.oye([t])}
  pub(t,d){if(!this.vivo||!this.w||this.w.readyState!==1||this.w.bufferedAmount>60000)return false;try{this.w.send(mqP(0x30,[mqT(t),d]));return true}catch(_){return false}}
  come(c){let b=c;if(this.buf&&this.buf.length){b=new Uint8Array(this.buf.length+c.length);b.set(this.buf);b.set(c,this.buf.length)}let p=0;while(b.length-p>=2){let m=1,l=0,i=p+1,x=0,ok=true;do{if(i>=b.length){ok=false;break}x=b[i++];l+=(x&127)*m;m*=128}while(x&128);if(!ok||b.length-i<l)break;this.paq(b[p],b.subarray(i,i+l));p=i+l}this.buf=p<b.length?b.slice(p):null}
  paq(h,d){const t=h>>4;if(t===2){if(d.length>=2&&d[1]===0){this.vivo=true;this.n=0;clearTimeout(this.lim);this.oye(this.subs);clearInterval(this.lat);this.lat=setInterval(()=>{try{if(this.w&&this.w.readyState===1)this.w.send(new Uint8Array([0xC0,0]))}catch(_){}},12000);this.estado(true,this)}else try{this.w.close()}catch(_){}}
    else if(t===3&&d.length>2){const l=d[0]<<8|d[1];let o=2+l;if(h>>1&3)o+=2;this.llega(d.slice(o))}}
  cierra(){this.fin=true;clearTimeout(this.rt);clearTimeout(this.lim);clearInterval(this.lat);const w=this.w;this.w=null;this.vivo=false;try{if(w&&w.readyState===1)w.send(new Uint8Array([0xE0,0]));if(w)w.close()}catch(_){}}}
/* G: gente en la sala por identificador, sin contarte; en.*: lo que cada juego hace con cada mensaje */
const SALA={cod:'',id:'',key:null,canal:'',cab:[],G:new Map,max:8,n:0,ep:0,t0:0,creador:0,ficha:{},en:{},err:'',alta:false,cola:Promise.resolve(),visto:new Map,ido:new Map,juego:'sala',prisa:0,voz:[0,1],// voz: si tienes puestos el micrófono y el altavoz

  vale:()=>!!(window.crypto&&crypto.subtle&&window.WebSocket&&window.isSecureContext!==false&&!window.SIN_SALAS),
  viva(){return this.cab.some(c=>c.vivo)},
  dentro(){return!!this.cod},
  avisa(q,...a){const f=this.en[q];if(f)f(...a)},
  crea(){let s='';for(const v of alea(6))s+=ALFA[v%ALFA.length];return this.entra(s,1)},
  async entra(cod,creador=0){cod=codSala(cod);this.err='';if(cod.length<6){this.err='El código tiene seis letras y números.';this.avisa('cambio');return false}if(!this.vale()){this.err=window.SIN_SALAS||'Este navegador no deja abrir salas aquí.';this.avisa('cambio');return false}if(navigator.onLine===false){this.err='No hay conexión. Las salas necesitan internet; el resto del juego, no.';this.avisa('cambio');return false}
    if(this.cod)this.sale(1);const ep=++this.ep;this.cod=cod;this.creador=creador;this.alta=true;this.t0=Date.now();this.avisa('cambio');let d;try{d=await claveDe(cod,this.juego)}catch(_){this.err='No se ha podido preparar la sala.';this.cod='';this.alta=false;this.avisa('cambio');return false}if(ep!==this.ep)return false;
    this.key=d.key;this.canal=d.canal;this.id=hexa(alea(5));this.n=0;this.visto.clear();this.G.clear();const fuera=await cierra(this.key,{t:'adios',i:this.id,q:0,v:SV});this.dadios=await cierra(this.key,{t:'adios',i:this.id,q:-1,v:SV});if(ep!==this.ep)return false;
    this.cab=SERV.map(u=>{const c=new Cable(u,{canal:this.canal,dato:fuera},b=>this.oye(ep,b),v=>{if(ep!==this.ep)return;if(v){this.err='';this.di({t:'hola',r:1})}this.avisa('cambio')});c.sub(this.canal);return c});
    this.alta=false;clearInterval(this.pul);this.pul=setInterval(()=>this.pulso(),1500);clearTimeout(this.tar);this.tar=setTimeout(()=>{if(ep===this.ep&&!this.viva()){this.err='No se puede conectar con la sala. Puede que la red en la que estás no lo permita.';this.avisa('cambio')}},12000);this.avisa('cambio');return true},
  sale(mudo){if(!this.cod)return;for(const c of this.cab)if(this.dadios)c.pub(this.canal,this.dadios);const v=this.cab;this.cab=[];setTimeout(()=>v.forEach(c=>c.cierra()),150);clearInterval(this.pul);clearTimeout(this.tar);this.ep++;this.cod='';this.key=null;this.G.clear();this.creador=0;this.avisa('fuera');if(!mudo){this.err='';this.avisa('cambio')}},
  /* envía a toda la sala */
  async di(o){if(!this.key)return;const ep=this.ep;o.i=this.id;o.q=++this.n;o.v=SV;o.h=Date.now();if(o.t==='hola')Object.assign(o,{f:this.ficha,t0:this.t0,cr:this.creador,vz:this.voz});this.ult=performance.now();const d=await cierra(this.key,o);if(ep!==this.ep)return;for(const c of this.cab)c.pub(this.canal,d)},
  cambia(f){Object.assign(this.ficha,f);if(this.cod)this.di({t:'hola'})},
  pulso(){const n=performance.now();let c=false;for(const[k,p]of this.G)if(n-p.ult>(this.prisa?8000:11000)){this.G.delete(k);this.ido.set(k,n);c=true;this.avisa('va',p)}if(n-(this.ult||0)>2600)this.di({t:'hola'});if(c)this.avisa('cambio')},
  oye(ep,b){this.cola=this.cola.then(async()=>{if(ep!==this.ep)return;const o=await abre(this.key,b);if(ep!==this.ep||!o||typeof o.i!=='string'||!/^[\da-f]{10}$/.test(o.i)||o.i===this.id||typeof o.t!=='string')return;
    // llega por dos caminos: el segundo ejemplar se tira
    let s=this.visto.get(o.i);if(!s)this.visto.set(o.i,s=new Set);if(s.has(o.q))return;s.add(o.q);if(s.size>500){const it=s.values();for(let k=0;k<200;k++)s.delete(it.next().value)}
    let p=this.G.get(o.i);if(o.t==='adios'){if(!p)return;const fuera=()=>{this.G.delete(o.i);this.avisa('va',p);this.avisa('cambio')};
      // q 0 lo manda el servidor cuando se corta un cable: puede seguir por el otro, así que se espera a ver si calla
      if(o.q===0){const u=p.ult;setTimeout(()=>{if(ep===this.ep&&this.G.get(o.i)===p&&p.ult===u)fuera()},this.prisa?1800:4500)}else fuera();return}
    if(o.v!==SV){if(!this.vers){this.vers=1;this.avisa('nota','Alguien de la sala tiene otra versión del juego. Recargad todos la página.')}return}
    if(!p){if(this.G.size>=this.max-1){this.avisa('llena');return}p={id:o.i,f:{},t0:o.t0||Date.now(),cr:0};this.G.set(o.i,p);if(o.t!=='hola')this.di({t:'hola',r:1});p.nuevo=1}
    p.ult=performance.now();const des=performance.now()-o.h;if(p.des===undefined||des<p.des)p.des=des;else p.des+=(des-p.des)*.002;
    if(o.t==='hola'){p.f=o.f||{};p.f.n=limpia(p.f.n,14)||'Invitado';p.t0=o.t0||p.t0;p.cr=o.cr?1:0;p.vz=Array.isArray(o.vz)?[o.vz[0]?1:0,o.vz[1]?1:0]:null;if(o.r)this.di({t:'hola'});if(p.nuevo){p.nuevo=0;this.avisa('viene',p)}this.avisa('cambio')}
    else try{const f=this.en[o.t];if(f)f(p,o)}catch(e){console.warn('sala',e)}}).catch(()=>{})},
  /* manda quien creó la sala; si se va, quien lleve más tiempo dentro */
  jefe(){let m={id:this.id,cr:this.creador,t0:this.t0};for(const p of this.G.values())if(p.cr>m.cr||p.cr===m.cr&&(p.t0<m.t0||p.t0===m.t0&&p.id<m.id))m=p;return m.id},
  mando(){return this.jefe()===this.id},
  enlace(){return location.origin+location.pathname+'?sala='+this.cod}};
if(typeof addEventListener==='function')addEventListener('pagehide',()=>{for(const c of SALA.cab)if(SALA.dadios)c.pub(SALA.canal,SALA.dadios)});
