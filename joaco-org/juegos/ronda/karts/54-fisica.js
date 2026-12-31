/* ───────── conducción: derrape con carga, saltos, rebufo, muros y choques ───────── */
const RITMOS=[{id:'paseo',n:'Paseo',d:'Para aprender las curvas',v:17,bot:.90},{id:'feria',n:'Feria',d:'El ritmo de siempre',v:20.5,bot:.955},{id:'rayo',n:'Relámpago',d:'Muy deprisa y sin perdonar',v:24,bot:1}];
const RK=.60; // medio ancho del kart
function nuevoKart(o){return Object.assign({id:0,nom:'',pil:0,tipo:0,col:0,hum:false,rem:false,bot:null,x:0,y:0,z:0,ya:0,pi:0,ro:0,vx:0,vy:0,vz:0,v:0,w:0,era:1,suelo:true,vuela:0,i:0,s:0,sr:0,d:0,vuelta:0,prog:0,gir:0,der:0,car:0,nivel:0,brinco:0,tur:0,turF:0,turTipo:0,aire:0,truco:0,reb:0,mon:0,obj:null,objN:0,objT:0,esc:0,toro:0,golpe:0,golpeG:1,inv:0,nube:0,rod:0,sq:0,sqv:0,roce:0,fin:0,pos:1,marcas:[],gAnt:0,subida:0,ph:Math.random()*6,luz:0,quieto:0,contra:0},o)}
/* pone cada kart en su sitio del trazado: muestra i, avance s y distancia al centro d (+ a la derecha) */
const _U={t:0,l:0,r:0,tx:0,tz:0,cx:0,cz:0};
function ubica(T,k){const N=T.N;let i=k.i,a=0,L=1;const pr=j=>{const n=(j+1)%N,ux=T.x[n]-T.x[j],uz=T.z[n]-T.z[j];L=Math.hypot(ux,uz)||1;return((k.x-T.x[j])*ux+(k.z-T.z[j])*uz)/L};
  for(let q=0;q<60;q++){a=pr(i);if(a>L){const n=(i+1)%N,b=pr(n);if(b>=0||q>58){i=n;continue}a=pr(i);break}if(a<0){const n=(i+N-1)%N,b=pr(n);if(b<=L){i=n;continue}a=pr(i);break}break}
  a=pr(i);const t=clamp(a/L,0,1),j=(i+1)%N;let tx=lerp(T.tx[i],T.tx[j],t),tz=lerp(T.tz[i],T.tz[j],t);const m=Math.hypot(tx,tz)||1;tx/=m;tz/=m;const cx=lerp(T.x[i],T.x[j],t),cz=lerp(T.z[i],T.z[j],t);k.i=i;k.d=(k.x-cx)*-tz+(k.z-cz)*tx;k.s=(i+t)*PASO;const o=k.sr;k.sr=((i+t-T.sal)*PASO+T.L)%T.L;if(o-k.sr>T.L*.6)k.vuelta++;else if(k.sr-o>T.L*.6)k.vuelta--;k.prog=k.vuelta*T.L+k.sr;k.era=T.e[t>.5?j:i];
  _U.t=t;_U.l=lerp(T.l[i],T.l[j],t);_U.r=lerp(T.r[i],T.r[j],t);_U.tx=tx;_U.tz=tz;_U.cx=cx;_U.cz=cz;return _U}
const alturaT=(T,s)=>{const q=s/PASO,i=Math.floor(q)%T.N;return lerp(T.y[i],T.y[(i+1)%T.N],q-Math.floor(q))};
function sueloKart(T,k,x,z,s,d){return groundY(k.era,x,z,k.y+.35,.42)+(T.ramp.length?alturaRampa(T,s,d):0)}
function turbo(k,t,f,tipo=1){if(t<=0)return;k.tur=Math.max(k.tur,t);k.turF=Math.max(f,k.tur>0?k.turF:0);k.turTipo=tipo;if(k.hum)EV('turbo',k,tipo)}
/* avisos de la carrera para sonido, chispas y red */
let EV=()=>{};
const velMax=k=>{const t=TIPOS[k.tipo];return CAR.ritmo.v*(1+(t.v-3)*.020)*(1+Math.min(k.mon,10)*.006)*(k.fac||1)};
/* c = {g: volante −1..1 (+ derecha), a: acelera, f: frena, h: botón de derrape pulsado, hp: recién pulsado} */
function pasoKart(k,T,dt,c){const t=TIPOS[k.tipo],toro=k.toro>0;let g=clamp(c.g,-1,1);
  for(const q of['tur','esc','toro','golpe','inv','nube'])if(k[q]>0)k[q]=Math.max(0,k[q]-dt);if(k.tur<=0)k.turF=0;
  if(k.golpe>0){g*=.15;k.der=0}
  k.gir+=(g-k.gir)*Math.min(1,dt*(Math.abs(g)<.05?11:8));
  // brinco y derrape
  if(c.hp&&k.suelo&&k.golpe<=0&&!k.vuela){k.vy=3.3;k.suelo=false;k.brinco=1;k.aire=0;EV('brinco',k)}else if(c.hp&&!k.suelo&&k.aire>.08&&k.enRampa>0&&!k.truco){k.truco=1;EV('truco',k)}
  let vf=k.vx*Math.sin(k.ya)+k.vz*Math.cos(k.ya);
  if(!k.der&&c.h&&k.suelo&&Math.abs(g)>.28&&vf>7.5&&k.golpe<=0&&!toro){k.der=Math.sign(g);k.car=0;k.nivel=0;EV('derrapa',k)}
  if(k.der){if(!c.h||vf<5.5||k.golpe>0){const n=k.golpe>0||vf<5.5?0:k.nivel;k.der=0;if(n)turbo(k,[0,.6,1.05,1.65][n],.30,n);k.car=0;k.nivel=0}else if(k.suelo){k.car+=dt*(.70+.62*Math.max(0,g*k.der))*(1+(t.g-3)*.06);const n=k.car>2.7?3:k.car>1.55?2:k.car>.7?1:0;if(n>k.nivel){k.nivel=n;EV('carga',k,n)}}}
  // giro
  const vm0=velMax(k),q=Math.abs(vf)/vm0,W=2.12*(1+(t.g-3)*.055)*sst(0,4.5,Math.abs(vf))*(1-.22*sst(.55,1.15,q))*(vf<-.5?-1:1);let w=-k.gir*W;if(k.der)w=-(k.der*1.02+k.gir*.86)*W*.98;if(k.vuela)w*=.72;else if(!k.suelo)w*=k.brinco?.9:.45;
  k.w+=(w-k.w)*Math.min(1,dt*10);k.ya+=k.w*dt;
  // velocidad: delante y de lado
  const sf=Math.sin(k.ya),cf=Math.cos(k.ya);vf=k.vx*sf+k.vz*cf;let vl=-k.vx*cf+k.vz*sf; // + a la derecha
  let vm=vm0,ac=10.5*(1+(t.a-3)*.13);if(k.tur>0){vm*=1+k.turF;ac=30}if(toro){vm=vm0*1.32;ac=30}if(k.der)vm*=.985;if(k.nube>0)vm*=.95;if(k.vuela)vm=Math.max(vm,vm0*1.06);
  if(k.golpe>0){vf-=vf*2.4*dt}
  else if(c.f&&!toro&&!k.vuela){vf-=(vf>0?24:8)*dt;if(vf<-5.5)vf=-5.5}
  else if(c.a||toro||k.tur>0||k.vuela){if(vf<vm)vf=Math.min(vm,vf+ac*(1-Math.pow(clamp(vf/vm,0,1),2)*.82)*dt);else vf-=(vf-vm)*1.7*dt}
  else vf-=vf*.55*dt+Math.sign(vf)*Math.min(Math.abs(vf),1.2*dt);
  const ag=!k.suelo&&!k.vuela?.6:k.der?3.3:k.golpe>0?2.5:9.5+(t.g-3)*.6,v0=vl*vl,nl=vl*Math.exp(-ag*dt);if(k.suelo&&k.golpe<=0)vf=Math.sign(vf||1)*Math.sqrt(vf*vf+(v0-nl*nl)*.90);vl=nl;
  k.vx=sf*vf-cf*vl;k.vz=cf*vf+sf*vl;k.v=vf;
  k.x+=k.vx*dt;k.z+=k.vz*dt;const u=ubica(T,k);
  // muros y vallas
  const dir=Math.atan2(u.tx,u.tz),li=-u.l+RK,ld=u.r-RK;k.roce=Math.max(0,k.roce-dt*4);let lado=0;if(k.d<li)lado=-1;else if(k.d>ld)lado=1;
  if(lado){const lim=li>ld?(li+ld)/2:lado<0?li:ld,e=k.d-lim;k.x-=-u.tz*e;k.z-=u.tx*e;k.d=lim;const nx=u.tz*lado,nz=-u.tx*lado,vn=k.vx*nx+k.vz*nz;// n mira hacia dentro
    if(vn<0){const im=-vn;k.vx-=nx*vn*1.12;k.vz-=nz*vn*1.12;const f=1-Math.min(.30,im*.022);k.vx*=f;k.vz*=f;if(im>5.5&&k.der){k.der=0;k.car=0;k.nivel=0}if(im>2.2&&k.roce<.3)EV('muro',k,im);k.roce=1}
    const a=wrapA(dir-k.ya);if(Math.abs(a)<1.9)k.ya+=a*Math.min(1,dt*2.6);k.ladoM=lado}
  k.contra=Math.abs(wrapA(dir-k.ya))>2&&Math.abs(vf)>2?k.contra+dt:0;
  // altura
  if(!k.vuela&&T.v[k.i]&&T.v[(k.i+1)%T.N]&&!k.suelo){k.vuela=1;k.alaT=0;k.der=0;EV('alas',k)}
  if(k.vuela){const ob=alturaT(T,k.s)+.9+Math.sin(UN.uT.value*1.7+k.id)*.12,oy=k.y;k.y+=(ob-k.y)*Math.min(1,dt*2.6);k.vy=(k.y-oy)/dt;k.alaT+=dt;k.suelo=false;k.aire+=dt;if(!T.v[k.i]){k.vuela=0;k.vy=Math.min(k.vy,-1.5);k.enRampa=1;k.truco=1}}
  else{const gy=sueloKart(T,k,k.x,k.z,k.s,k.d);if(k.suelo){const dy=gy-k.y;k.subida+=(clamp(dy/dt,-9,9)-k.subida)*Math.min(1,dt*18);if(dy<-.42||k.subida>3&&dy<-.05){k.suelo=false;k.vy=clamp(k.subida,0,7.5);k.enRampa=k.vy>2?1:0;k.aire=0;k.truco=0}else k.y+=dy*Math.min(1,dt*(dy>0?26:20))}
    if(!k.suelo){k.aire+=dt;k.vy-=22*dt;k.y+=k.vy*dt;if(k.y<=gy){const im=-k.vy;k.y=gy;k.suelo=true;k.subida=0;k.sqv=-Math.min(3.4,im*.42);if(k.truco){turbo(k,.8,.28,1)}if(im>4)EV('cae',k,im);k.vy=0;k.brinco=0;k.enRampa=0;k.truco=0;k.aire=0}
      if(k.y<alturaT(T,k.s)-9)rescata(k,T)}}
  // balanceo de la carrocería
  k.sqv+=(-k.sq*160-k.sqv*13)*dt;k.sq=clamp(k.sq+k.sqv*dt,-.22,.26);k.rod+=vf*dt;const pend=k.vuela?Math.atan2(-k.vy,Math.max(6,vf)):k.suelo?-Math.atan2(sueloKart(T,k,k.x+sf*.7,k.z+cf*.7,k.s+.7,k.d)-sueloKart(T,k,k.x-sf*.7,k.z-cf*.7,k.s-.7,k.d),1.4):clamp(-k.vy*.03,-.25,.3);k.pi+=(clamp(pend,-.6,.6)-k.pi)*Math.min(1,dt*(k.suelo?12:5));
  const ro=k.vuela?k.gir*.55:k.der?-k.der*.06:-k.gir*.05*q;k.ro+=(ro-k.ro)*Math.min(1,dt*7);
  if(k.golpe<=0&&!k.vuela&&Math.abs(vf)<1.1&&(c.a||k.bot))k.quieto+=dt;else k.quieto=0;if(k.quieto>2.4)rescata(k,T)}
/* devuelve el kart al centro de la calle mirando hacia delante */
function rescata(k,T){const i=k.i;k.quieto=0;k.x=T.x[i];k.z=T.z[i];k.y=T.y[i]+.6;k.vx=T.tx[i]*6;k.vz=T.tz[i]*6;k.vy=0;k.ya=Math.atan2(T.tx[i],T.tz[i]);k.suelo=false;k.vuela=0;k.der=0;k.golpe=0;k.inv=1.5;k.enRampa=0;k.d=0;EV('rescate',k)}
/* choques entre karts, rebufo y premios del suelo */
function entreKarts(K,T,dt){for(let a=0;a<K.length;a++)for(let b=a+1;b<K.length;b++){const p=K[a],q=K[b];if(p.era!==q.era||Math.abs(p.y-q.y)>1.3||p.fuera||q.fuera)continue;const dx=q.x-p.x,dz=q.z-p.z,l=Math.hypot(dx,dz),R=1.18;if(l>=R||l<1e-4)continue;const nx=dx/l,nz=dz/l,mp=p.rem?1e3:(TIPOS[p.tipo].p+2)*(p.toro>0||p.esc>0?3:1),mq=q.rem?1e3:(TIPOS[q.tipo].p+2)*(q.toro>0||q.esc>0?3:1),e=R-l,s=mp+mq;p.x-=nx*e*mq/s;p.z-=nz*e*mq/s;q.x+=nx*e*mp/s;q.z+=nz*e*mp/s;
    const vr=(q.vx-p.vx)*nx+(q.vz-p.vz)*nz;if(vr<0){const j=-vr*1.45/s;p.vx-=nx*j*mq;p.vz-=nz*j*mq;q.vx+=nx*j*mp;q.vz+=nz*j*mp;if(vr<-2)EV('choque',p.hum?p:q,-vr)}
    if((p.toro>0||p.esc>0)&&!(q.toro>0||q.esc>0))golpea(q,p,'embestida');else if((q.toro>0||q.esc>0)&&!(p.toro>0||p.esc>0))golpea(p,q,'embestida')}
  for(const k of K){if(k.rem)continue;let ok=false;if(k.v>9&&!k.vuela)for(const o of K){if(o===k||o.era!==k.era)continue;const dx=o.x-k.x,dz=o.z-k.z,f=dx*Math.sin(k.ya)+dz*Math.cos(k.ya),l=Math.abs(-dx*Math.cos(k.ya)+dz*Math.sin(k.ya));if(f>1.6&&f<9.5&&l<.95&&o.v>8){ok=true;break}}
    k.reb=ok?k.reb+dt:Math.max(0,k.reb-dt*2);if(k.reb>1.15){k.reb=0;turbo(k,.8,.20,0);EV('rebufo',k)}
    if(k.era&&!k.fuera){for(const p of T.pads){if(p.e===k.era&&k.suelo&&k.s>=p.s-.6&&k.s<=p.s+4.4&&Math.abs(k.d-p.d)<1.35&&!(k.tur>.7&&k.turTipo===4)){turbo(k,.95,.34,4);EV('chapa',k)}}
      for(const m of T.mon)if(!(m.t>0)&&m.e===k.era){const q=Math.abs(m.i-k.i);if(q>3&&q<T.N-3)continue;if((m.p[0]-k.x)**2+(m.p[2]-k.z)**2<1.9&&Math.abs(m.p[1]+.6-k.y)<1.7){m.t=9;if(k.mon<10)k.mon++;EV('moneda',k,m)}}
      for(const m of T.caj)if(!(m.t>0)&&m.e===k.era){const q=Math.abs(m.i-k.i);if(q>3&&q<T.N-3)continue;if((m.p[0]-k.x)**2+(m.p[2]-k.z)**2<1.5&&Math.abs(m.p[1]+.6-k.y)<1.7){m.t=3;EV('farol',k,m);cogeObjeto(k)}}}}}
