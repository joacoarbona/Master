/* ───────── objetos de los farolillos ───────── */
/* peso por puesto: [quien va primero, en medio, último] */
const OBJ={naranja:{n:'Naranja',d:'Rueda calle abajo y tumba al primero que pille.',w:[26,22,6]},naranjas:{n:'Tres naranjas',d:'Tres tiros seguidos.',w:[2,14,10],m:3,de:'naranja'},aceite:{n:'Aceite',d:'Deja un charco detrás de ti.',w:[34,12,2]},guindilla:{n:'Guindilla',d:'Un acelerón de los que pican.',w:[8,20,18]},guindillas:{n:'Tres guindillas',d:'Tres acelerones cuando quieras.',w:[0,7,22],m:3,de:'guindilla'},
 escudo:{n:'Escudo nazarí',d:'Siete segundos sin que nada te toque.',w:[20,8,5]},vencejo:{n:'Vencejo',d:'Vuela solo hasta quien va justo delante.',w:[0,14,8]},levante:{n:'Levante',d:'Ráfaga de polvo para todos los que van delante.',w:[0,5,9]},toro:{n:'Toro bravo',d:'Cinco segundos al galope, y que se aparten.',w:[0,0,12]},astrolabio:{n:'Astrolabio',d:'Salta unos metros en el tiempo y sales más adelante.',w:[0,3,10]}};
const PRO=[]; // naranjas y vencejos en marcha, y charcos
let proId=1;
function sorteo(k,n){const f=n<2?.5:(k.pos-1)/(n-1),w=Object.entries(OBJ).map(([id,o])=>[id,f<.5?lerp(o.w[0],o.w[1],f*2):lerp(o.w[1],o.w[2],f*2-1)]);let s=0;for(const q of w)s+=q[1];let r=Math.random()*s;for(const q of w){r-=q[1];if(r<=0)return q[0]}return'naranja'}
function cogeObjeto(k){if(k.obj||k.objT>0||k.rem)return;k.objT=1.15;k.objS=CAR.modo==='crono'?null:sorteo(k,CAR.K.length)}
function daObjeto(k,id){const o=OBJ[id];k.obj=o.de||id;k.objN=o.m||1;k.objT=0;EV('objeto',k,id)}
function usaObjeto(k,atras){if(!k.obj||k.golpe>0||k.fuera)return false;const id=k.obj;if(--k.objN<=0)k.obj=null;aplica(k,id,atras);EV('usa',k,id,atras);return true}
function aplica(k,id,atras){const T=CIRC;
  if(id==='naranja')PRO.push({id:proId++,t:'naranja',de:k.id,i:k.i,s:k.s+(atras?-1.6:1.8),d:k.d,dd:atras?0:clamp(wrapA(Math.atan2(T.tx[k.i],T.tz[k.i])-k.ya)*9,-5,5),v:atras?-9:Math.max(27,k.v+9),y:k.y+.3,vida:7,quien:k,gr:.35});
  else if(id==='aceite')PRO.push({id:proId++,t:'aceite',de:k.id,s:k.s-1.7,d:k.d,dd:0,v:0,y:k.y,vida:30,quien:k,gr:.6});
  else if(id==='vencejo'){let o=null;for(const q of CAR.K)if(q!==k&&!q.fin&&q.prog>k.prog&&(!o||q.prog<o.prog))o=q;PRO.push({id:proId++,t:'vencejo',de:k.id,s:k.s+1.6,d:k.d,dd:0,v:33,y:k.y+1,vida:o?9:3,quien:k,a:o,gr:.3})}
  else if(id==='guindilla')turbo(k,1.35,.36,5);
  else if(id==='escudo')k.esc=7;
  else if(id==='levante'){for(const q of CAR.K)if(q!==k&&q.prog>k.prog&&!q.rem&&!(q.esc>0||q.toro>0)){q.nube=3.4;if(q.hum)EV('nube',q)}}
  else if(id==='toro'){k.toro=5;k.der=0;k.golpe=0}
  else if(id==='astrolabio')salta(k,55)}
function salta(k,m){const T=CIRC;let q=Math.round(m/PASO);while(q>3&&(T.v[(k.i+q)%T.N]||T.v[(k.i+q+4)%T.N]||T.ramp.some(r=>Math.abs(r.i+1-(k.i+q)%T.N)<5)))q--;const i=(k.i+q)%T.N,v=Math.max(k.v,velMax(k));EV('salto',k);if(T.sal>k.i&&T.sal<=k.i+q||T.sal+T.N>k.i&&T.sal+T.N<=k.i+q){k.vuelta++;k.sr=0}k.i=i;k.x=T.x[i];k.z=T.z[i];k.y=T.y[i]+.2;k.ya=Math.atan2(T.tx[i],T.tz[i]);k.vx=T.tx[i]*v;k.vz=T.tz[i]*v;k.d=0;k.sr=((i-T.sal)*PASO+T.L)%T.L;k.era=T.e[i];k.inv=1;k.vuela=0;k.suelo=true;k.der=0;turbo(k,.5,.2,0)}
/* alguien recibe un golpe */
function golpea(k,por,que){if(k.esc>0||k.toro>0||k.inv>0||k.golpe>0||k.vuela||k.rem||k.fuera)return false;k.golpe=que==='aceite'?.85:1.15;k.golpeG=Math.random()<.5?1:-1;k.inv=k.golpe+1.4;k.der=0;k.car=0;k.nivel=0;k.tur=0;const p=Math.min(k.mon,que==='aceite'?1:3);k.mon-=p;EV('golpe',k,que,por,p);return true}
function pasoObjetos(dt){const T=CIRC;for(let n=PRO.length-1;n>=0;n--){const p=PRO[n];p.vida-=dt;if(p.vida<=0){PRO.splice(n,1);continue}
    p.s=(p.s+p.v*dt+T.L)%T.L;const q=p.s/PASO,i=Math.floor(q)%T.N,j=(i+1)%T.N,f=q-Math.floor(q);p.i=i;p.e=T.e[i];
    if(p.t==='naranja'){p.d+=p.dd*dt;const l=-lerp(T.l[i],T.l[j],f)+.3,r=lerp(T.r[i],T.r[j],f)-.3;if(p.d<l){p.d=l;p.dd=Math.abs(p.dd)*.9;EV('bote',p)}if(p.d>r){p.d=r;p.dd=-Math.abs(p.dd)*.9;EV('bote',p)}}
    if(p.t==='vencejo'&&p.a){const g=((p.a.s-p.s)%T.L+T.L)%T.L,m=Math.min(1,dt*(g<14?5:1.4));p.d+=(p.a.d-p.d)*m;if(g>T.L*.5&&g<T.L-3)p.vida=Math.min(p.vida,.2)}
    const cx=lerp(T.x[i],T.x[j],f),cz=lerp(T.z[i],T.z[j],f),tx=T.tx[i],tz=T.tz[i];p.x=cx-tz*p.d;p.z=cz+tx*p.d;p.ya=Math.atan2(tx,tz);const g=T.v[i]?T.y[i]:groundY(p.e,p.x,p.z,(p.y0??p.y)+.7,.6);p.y0=g;p.y=p.t==='vencejo'?p.y+((p.a?lerp(g+1.1,p.a.y+.5,.6):g+1.2)-p.y)*Math.min(1,dt*8):g;
    for(const k of CAR.K){if(k.fuera||k.era!==p.e||p.vida<=0||k===p.quien&&(p.t==='vencejo'||p.vida>(p.t==='aceite'?29.2:6.3)))continue;if(p.t==='vencejo'&&p.a&&k!==p.a&&k.id===p.de)continue;if((k.x-p.x)**2+(k.z-p.z)**2<(p.gr+.62)**2&&Math.abs(k.y-p.y)<1.5){if(k.rem){if(!p.red){p.vida=0}continue}const ok=golpea(k,p.quien,p.t);if(ok||k.esc>0||k.toro>0){p.vida=0;EV('fuera',p,k)}}}
    // los charcos paran naranjas y las naranjas entre sí
    if(p.t==='naranja'&&p.vida>0)for(const o of PRO)if(o!==p&&o.vida>0&&o.t==='naranja'&&o.e===p.e&&(o.x-p.x)**2+(o.z-p.z)**2<.5){o.vida=p.vida=0;EV('fuera',p)}}
  for(const k of CAR.K)if(k.objT>0&&!k.rem){k.objT-=dt;if(k.objT<=0&&k.objS){daObjeto(k,k.objS);k.objS=null}else if(k.objT<=0)k.objT=0}}
