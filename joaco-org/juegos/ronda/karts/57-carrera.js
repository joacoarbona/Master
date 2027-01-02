/* ───────── la carrera: parrilla, semáforo, vueltas, clasificación y campeonato ───────── */
const PUNTOS=[15,12,10,8,6,4,2,1];
/* yo: el kart de quien juega (o el primero, si juegan varios en este aparato); mios: los de todos ellos, cada uno con su mando en cm */
const CAR={est:'menu',modo:'demo',ritmo:RITMOS[1],K:[],yo:null,mios:[],vueltas:3,t:0,reloj:0,luz:0,
  /* o = {cir, vueltas, ritmo, modo, K:[datos de cada kart]} */
  monta(o){const T=ponCircuito(o.cir);this.modo=o.modo;this.ritmo=RITMOS[o.ritmo??1];this.vueltas=o.vueltas||T.c.v;this.K=o.K.map((q,n)=>{const k=nuevoKart(q);k.id=q.id??n;this.pon(k,q.sitio??n,T);return k});this.yo=this.K.find(k=>k.hum)||null;this.mios=this.K.filter(k=>k.hum);PRO.length=0;this.t=0;this.reloj=0;this.luz=0;this.fin=0;this.est=o.est||'presenta';this.salida=null;this.aviso=0;for(const m of[...T.mon,...T.caj])m.t=0;this.clasifica();return T},
  pon(k,s,T){const g=parrilla(T,s);Object.assign(k,{x:g.x,y:g.y,z:g.z,ya:Math.atan2(g.tx,g.tz),i:g.i,vx:0,vy:0,vz:0,sr:0,vuelta:0});ubica(T,k);ubica(T,k);k.vuelta=-1;k.prog=k.sr-T.L;k.y=sueloKart(T,k,k.x,k.z,k.s,k.d)},
  clasifica(){const L=this.K.slice().sort((a,b)=>a.fin&&b.fin?a.fin-b.fin:a.fin?-1:b.fin?1:b.prog-a.prog);L.forEach((k,i)=>{if(k.pos!==i+1){const o=k.pos;k.pos=i+1;if(k.hum&&this.est==='corre')EV('puesto',k,o)}});this.orden=L},
  arranca(){this.est='corre';this.reloj=0;for(const k of this.K){k.tv=0;if(k.salida>0){turbo(k,k.salida===2?1.1:.6,.30,k.salida===2?2:1)}else if(k.salida<0){k.golpe=.9;k.golpeG=1}k.salida=0}EV('ya')},
  paso(dt,mando){const T=CIRC,K=this.K,suyo=k=>k.hum&&!k.fin?k.cm||(k===this.yo?mando:null):null;this.t+=dt;
    if(this.est==='cuenta'){const o=Math.ceil(this.luz);this.luz-=dt;const n=Math.ceil(this.luz);if(n!==o&&n>0&&n<=3)EV('luz',n);if(this.luz<=0)this.arranca();
      // quien acelera justo antes del verde sale lanzado
      if(this.modo!=='demo')for(const k of this.mios){const m=suyo(k);if(!m)continue;if(m.sal&&!k.salP)k.salT=this.luz;k.salP=m.sal;k.salida=!m.sal?0:k.salT<.75?2:k.salT<1.25?1:k.salT>2.6?-1:0;k.rod+=m.sal?dt*14:0}for(const k of K)if(k.bot&&k.salida===undefined)k.salida=Math.random()<k.bot.hab*.55?1:0;return}
    if(this.est==='presenta'||this.est==='pausa')return;this.reloj+=dt;goma(K,T);const n=dt>.021?2:1,h=dt/n;
    for(let q=0;q<n;q++){for(const k of K){if(k.rem){k.mueve&&k.mueve(h);continue}const m=suyo(k),c=m||piensa(k.bot?k:(k.auto=k.auto||Object.assign(k,{bot:nuevoBot(.8)})),T,h);pasoKart(k,T,h,c);if(m){m.hp=false;if(m.ob){usaObjeto(k,m.at);m.ob=0}}}entreKarts(K,T,h);pasoObjetos(h)}
    for(const k of K){if(k.rem)continue;const v=k.vuelta;if(v>(k.vm??-1)){k.vm=v;if(v>0){const tv=this.reloj-k.tv;k.marcas.push(tv);if(!k.mej||tv<k.mej)k.mej=tv;EV('vuelta',k,v,tv)}k.tv=this.reloj;if(v>=this.vueltas&&!k.fin&&this.modo!=='demo'){k.fin=this.reloj;EV('meta',k)}}}
    this.clasifica()},
  /* orden final con el tiempo que les falta a quienes no han llegado */
  estima(){const T=CIRC,m=velMax({tipo:0,mon:0,fac:.9});for(const k of this.K)if(!k.fin)k.est=this.reloj+Math.max(.4,(this.vueltas*T.L-k.prog)/m);return this.K.slice().sort((a,b)=>(a.fin||a.est)-(b.fin||b.est))},
  /* en solitario, los que faltan terminan la carrera de verdad, a cámara rápida */
  acaba(){const ev=EV;EV=()=>{};for(const k of this.mios)k.cm=null;for(let q=0;q<2400&&this.K.some(k=>!k.fin);q++)this.paso(1/30);EV=ev;for(const k of this.estima())if(!k.fin)k.fin=k.est;this.clasifica()}};
const reloj=t=>{t=Math.max(0,t);const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(2).replace('.',',')};
