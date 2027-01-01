/* ───────── amigos: hasta ocho en la misma ciudad, a pie, al volante o de pasajeros ───────── */
/* Cada cual mueve lo suyo y lo cuenta diez veces por segundo; lo de los demás se ve con un pelín de retraso, para que vaya suave. El tráfico, los paseantes
   y los encargos son de cada uno. En los mensajes, t, i, q, v y h son de la sala: no se pueden usar para otra cosa. p.a, para cada persona de la sala: sn últimas posiciones recibidas · m modo (0 a pie, 1 con vehículo, 2 en un caballo
   suelto, 3 de pasajero) · co su vehículo · k cuál de los de la calle es (−1, prestado) · v [a quién acompaña, asiento] · U los municipales que le siguen */
const HEX=/^#[0-9a-f]{6}$/i;
/* sitio para quien acompaña: [x, y, z, postura] */
const _detras=(x,y,z)=>[[x,y,z,6],[-x,y,z,6]],ASIENTOS={utilitario:[[-.33,.57,-.12,6],..._detras(.33,.60,-.96)],furgo:[[-.42,.80,.84,6]],campo:[[-.38,.82,-.05,6],..._detras(.36,.86,-.98)],moto:[[0,.94,-.62,3]],taxi:[[-.36,.58,-.06,6],..._detras(.36,.60,-.95)],municipal:[[-.36,.58,-.06,6],..._detras(.36,.60,-.95)],
 carro:[[-.44,1.12,-.30,6],[.28,1.0,-1.45,6],[-.28,1.0,-1.45,6]],carreta:[[-.44,1.16,.05,6],..._detras(.32,1.02,-.95)],caballo:[[0,.76,-.50,3]]};
const asientos=c=>ASIENTOS[c.era===2?VEH[c.tipo].past:VEH[c.tipo].id];
/* el vehículo en el que vas, lo lleves tú o un amigo */
const enQue=()=>PL.mode==='coche'?YO:PL.mode==='copi'?AMI.coche():null;
const HOLAS=['¡Hola!','¡Ven!','¡Vamos!','¡Espera!','¡Muy bien!'];
const AMI={t:0,C:[],va:null,as:0,DEM:140,N0:0,ult:'',uT:0,hT:0,hq:-1,mio:null,r2:v=>Math.round(v*100)/100,
  ficha:()=>({n:limpia(AJ.nombre,14)||AVS[AJ.av].n,a:AJ.av}),
  /* si cambias de nombre o de personaje */
  cambia(){if(SALA.dentro())SALA.cambia(this.ficha());else SALA.ficha=this.ficha()},
  av:p=>clamp(p.f.a|0,0,AVS.length-1),
  /* ¿alguien de la sala juega con ese personaje? Entonces no pide encargos */
  hay(i){for(const p of SALA.G.values())if(p.f.n&&this.av(p)===i)return true;return false},
  nombre(id){const p=SALA.G.get(id);return id===SALA.id?this.ficha().n:p?p.f.n:'Alguien'},
  en(){return[...SALA.G.values()].filter(p=>p.a&&p.a.on)},
  nota(t,s=''){if(Game.on&&!UI.modal)UI.toast(t,s,2600)},
  ini(){SALA.juego='libre';SALA.ficha=this.ficha();this.N0=COC.length;for(const c of COC)c.o0={era:c.era,x:c.x,y:c.y,z:c.z,ya:c.ya,col:c.col};const E=SALA.en;E.cambio=()=>UI.salaCambia();E.nota=t=>UI.modal?UI.dilo(t):this.nota('Aviso',t);E.voz=()=>UI.salaCambia(1);E.viene=p=>{this.nota(p.f.n+' ha llegado');ENC.cambia();if(SALA.mando()){setTimeout(()=>this.reparte(),600);JUE.pone()}};E.va=p=>{this.fuera(p);this.nota((p.f.n||'Alguien')+' se ha ido');ENC.cambia();JUE.va(p.id)};
    E.e=(p,o)=>this.llega(p,o);E.cos=(p,o)=>{if(Array.isArray(o.L))this.coloca(o.L)};E.ho=(p,o)=>{const a=p.a;if(!a)return;a.di=[HOLAS[clamp(o.n|0,0,HOLAS.length-1)],performance.now()+2600];a.wave=1.2;AU.sfx('ring')};E.pi=p=>{const a=p.a;if(a&&a.on&&a.co&&a.e===PL.era)AVI('pito',a.co)}},
  /* ─── lo tuyo ─── */
  manda(dt){this.t-=dt;if(this.t>0||!Game.on)return;const n=SALA.G.size;this.t=n>4?.125:.1;if(!n)return;const p=PL,c=YO,r=this.r2,rid=p.mode==='ride',q=c&&!rid?c:p,f=(p.on?1:0)|(p.wave>0?2:0)|(UI.modal?8:0)|(c&&!rid?(c.luz&1?4:0)|(c.sirena>0?16:0):0),o={t:'e',s:[this.va?3:c?1:rid?2:0,p.era,r(q.x),r(q.y),r(q.z),r(q.ya),r(UI.modal?0:p.vx),r(UI.modal?0:p.vz),r(c&&!rid?c.gir:p.g),f]};
    if(this.va)o.w=[this.va,this.as];else if(c){const k=COC.indexOf(c);o.c=[k<this.N0?k:-1,c.tipo,c.col[0],c.col[1]]}else if(rid)o.c=[SUEL.indexOf(p.horse)];if(MUN.e&&p.era===1){const L=MUN.U.filter(u=>u.sg);if(L.length)o.u=L.map(u=>[r(u.x),r(u.y),r(u.z),r(u.ya),r(u.v)])}
    // parado, basta con dar señales de vida; quien manda en la sala marca también la hora
    const k=JSON.stringify(o),T=performance.now();if(k===this.ult&&T-this.uT<460)return;this.ult=k;this.uT=T;if(SALA.mando())o.H=r(DIA.h);SALA.di(o)},
  /* a quien llega se le cuenta qué vehículos no están donde siempre; él empieza con todos en su sitio */
  cuenta(c){const r=this.r2;return[COC.indexOf(c),c.era,r(c.x),r(c.y),r(c.z),r(c.ya),c.col[0],c.col[1]]},
  reparte(){const L=COC.slice(0,this.N0).filter(c=>c.mv&&!c.due&&c!==YO).map(c=>this.cuenta(c));if(L.length)SALA.di({t:'cos',L})},
  alSitio(){for(const c of COC.slice(0,this.N0))if(c.mv&&c!==YO&&!c.due){this.pon(c,c.o0);c.col=c.o0.col;c.mv=0}},
  /* has empujado uno aparcado y ya está quieto */
  movido(c){c.mv=1;if(SALA.dentro()&&COC.indexOf(c)<this.N0)SALA.di({t:'cos',L:[this.cuenta(c)]})},
  coloca(L){for(const q of L.slice(0,60)){const c=COC[q[0]|0];if(!c||(q[0]|0)>=this.N0||c===YO||c.due||!q.slice(1,6).every(Number.isFinite))continue;this.pon(c,{era:q[1]===2?2:1,x:q[2],y:q[3],z:q[4],ya:q[5]});if(HEX.test(q[6])&&HEX.test(q[7]))c.col=[q[6],q[7]]}},
  pon(c,o){const T=VEH[c.tipo];Object.assign(c,{vx:0,vy:0,vz:0,v:0,w:0,gir:0,ro:0,suelo:true,mv:1,sirena:0,luz:0},o);const K=cara(c);c.pi=-Math.atan2(_piso(c,K,K.ej[0],0)-_piso(c,K,K.ej[1],0),K.ej[0]-K.ej[1])},
  /* ─── lo de los demás ─── */
  llega(p,o){const s=o.s;if(!Array.isArray(s)||s.length<10||!s.every(Number.isFinite))return;const a=p.a||(p.a={id:p.id,sn:[],on:false,x:0,y:0,z:0,ya:0,vx:0,vz:0,e:0,m:-1,g:0,ph:0,f:0,wave:0,k:-1,co:null,hh:null,v:null,dog:null,U:[],nu:[]}),t=o.h+p.des,S=a.sn,u=S[S.length-1];if(u&&t<=u.t)return;
    const q={t,m:clamp(s[0]|0,0,3),e:s[1]===2?2:1,x:clamp(s[2],TER.x0+8,TER.x0+(TER.nx-1)*TER.st-8),y:clamp(s[3],-60,260),z:clamp(s[4],TER.z0+8,TER.z0+(TER.nz-1)*TER.st-8),ya:s[5],vx:clamp(s[6],-40,40),vz:clamp(s[7],-40,40),g:clamp(s[8],-2,2),f:s[9]|0,c:null,v:null},c=Array.isArray(o.c)?o.c:[];
    if(q.m===1)q.c=[Number.isInteger(c[0])?c[0]:-1,clamp(c[1]|0,0,VEH.length-1),HEX.test(c[2])?c[2]:'#d9d6cf',HEX.test(c[3])?c[3]:'#2a2c31'];else if(q.m===2)q.c=[Number.isInteger(c[0])?c[0]:-1];else if(q.m===3){if(!Array.isArray(o.w))return;q.v=[String(o.w[0]),clamp(o.w[1]|0,0,2)]}
    a.nu=Array.isArray(o.u)?o.u.slice(0,3).filter(w=>Array.isArray(w)&&w.length===5&&w.every(Number.isFinite)):[];if(Number.isFinite(o.H)&&p.id===SALA.jefe()&&AJ.dia==='auto'){const d=((o.H-DIA.h+36)%24)-12;if(Math.abs(d)>.25)DIA.pon(o.H)}
    // otro siglo, otro modo o un salto grande: sin transición
    if(u&&(u.e!==q.e||u.m!==q.m||dist2(u.x,u.z,q.x,q.z)>20))S.length=0;S.push(q);if(S.length>16)S.shift()},
  mueve(p,a,dt){const S=a.sn,t=performance.now()-this.DEM;while(S.length>2&&S[1].t<=t)S.shift();const A=S[0],B=S[1]||A,f=B===A?0:clamp((t-A.t)/(B.t-A.t),0,1),ex=t>B.t?Math.min(.35,(t-B.t)/1000):0,x=lerp(A.x,B.x,f)+B.vx*ex,y=lerp(A.y,B.y,f),z=lerp(A.z,B.z,f)+B.vz*ex,ya=A.ya+wrapA(B.ya-A.ya)*f,salto=!a.on||a.e!==B.e||a.m!==B.m||dist2(a.x,a.z,x,z)>9,q=salto?1:Math.min(1,dt*16);
    if(a.on&&a.e!==B.e&&dist2(a.x,a.z,PL.x,PL.z)<80)estallido(a.x,a.y+1,a.z,['#ffcf1a','#ffe9b0','#ffffff'],18,4,.16,2);
    a.x+=(x-a.x)*q;a.y+=(y-a.y)*q;a.z+=(z-a.z)*q;a.ya+=wrapA(ya-a.ya)*q;a.vx=B.vx;a.vz=B.vz;a.f=B.f;a.v=B.v;a.on=true;a.e=B.e;a.m=B.m;if(a.wave>0)a.wave-=dt;else if(B.f&2)a.wave=.2;const v=Math.hypot(B.vx,B.vz);
    if(B.m===1)this.vehi(a,B,dt);else this.sinCoche(a);if(B.m===2)this.monta(a,B,dt,v);else this.sinCaballo(a);
    if(B.m===0){a.g+=((v<.25?0:v<3?v/3:1+clamp((v-3)/5,0,1))-a.g)*Math.min(1,dt*9);a.ph+=v*dt*lerp(2.5,1.75,clamp(v/9,0,1))}this.siguen(a,dt)},
  vehi(a,B,dt){const[k,ti,c0,c1]=B.c;let c=a.co;if(!c||c.tipo!==ti){this.sinCoche(a);c=a.co=nuevoCoche({tipo:ti,era:B.e,due:a.id,ami:1})}c.era=B.e;if(c.col[0]!==c0||c.col[1]!==c1)c.col=[c0,c1];if(a.k!==k)this.toma(a,k);
    const T=cara(c),v=B.vx*Math.sin(a.ya)+B.vz*Math.cos(a.ya),mo=T.pose===3;c.x=a.x;c.y=a.y;c.z=a.z;c.ya=a.ya;c.vx=B.vx;c.vz=B.vz;c.v=v;c.rod+=v*dt;c.gir+=(clamp(B.g,-1,1)-c.gir)*Math.min(1,dt*8);c.luz=(B.f&4?1:0)|(B.f&16?2:0);c.sirena=B.f&16?1:0;c.suelo=!!(B.f&1);const u=Math.min(1,dt*12);c.pi+=(clamp(-Math.atan2(_piso(c,T,T.ej[0],0)-_piso(c,T,T.ej[1],0),T.ej[0]-T.ej[1]),-.5,.5)-c.pi)*u;c.ro+=((mo?c.gir*.46*Math.min(1,Math.abs(v)/11):0)-c.ro)*u;
    if(c.aboT>0){c.aboT-=dt;if(c.aboT<=0)AVI('plof',c)}else if(c.abo>0)c.abo=Math.max(0,c.abo-dt*4);this.C.push(c)},
  /* el vehículo de la calle que coge alguien desaparece de su sitio hasta que lo deja */
  toma(a,k){this.suelta(a);const c=COC[k];if(!c||k<0||k>=this.N0||c.due)return;
    // los dos a la vez en el mismo: se queda quien va antes por orden
    if(c===YO){if(a.id<SALA.id){baja();this.nota('Ese ya lo lleva '+this.nombre(a.id))}else return}a.k=k;c.due=a.id;c.era=0;c.vx=c.vz=0},
  suelta(a){const c=COC[a.k],q=a.co;a.k=-1;if(!c)return;c.due=null;if(q){this.pon(c,{era:q.era,x:q.x,y:q.y,z:q.z,ya:q.ya});c.col=q.col}else c.era=1},
  sinCoche(a){this.suelta(a);if(a.co){TRA.suelta(a.co);a.co=null}},
  monta(a,B,dt,v){let h=a.hh;if(!h){h=SUEL[B.c[0]];if(!h||h===PL.horse||h.due){h=Object.assign({},SUEL[0],{temp:1});HORSE.list.push(h)}h.due=a.id;a.hh=h}a.ph+=v*dt*1.05;Object.assign(h,{x:a.x,y:a.y,z:a.z,ya:a.ya,era:a.e,rid:a.e===PL.era,ph:a.ph,g:clamp(B.g,0,2)*1.05})},
  sinCaballo(a){const h=a.hh;if(!h)return;a.hh=null;h.due=null;h.rid=false;h.g=0;if(h.temp){const i=HORSE.list.indexOf(h);if(i>=0)HORSE.list.splice(i,1)}},
  /* los municipales que persiguen a un amigo */
  siguen(a,dt){const N=a.nu;while(a.U.length>N.length)a.U.pop();N.forEach((n,i)=>{let c=a.U[i];if(!c)c=a.U[i]=nuevoCoche({tipo:5,era:1,sinH:1,due:a.id,ajeno:1,x:n[0],y:n[1],z:n[2],ya:n[3]});const s=Math.sin(n[3]),k=Math.cos(n[3]),q=dist2(c.x,c.z,n[0],n[2])>12?1:Math.min(1,dt*7);c.x+=(n[0]-c.x)*q+s*n[4]*dt*.7;c.z+=(n[2]-c.z)*q+k*n[4]*dt*.7;c.y+=(n[1]-c.y)*q;c.ya+=wrapA(n[3]-c.ya)*q;c.v=n[4];c.vx=s*n[4];c.vz=k*n[4];c.rod+=n[4]*dt;c.luz=2;this.C.push(c)})},
  fuera(p){const a=p.a;if(!a)return;if(this.va===p.id)this.baja();this.sinCoche(a);this.sinCaballo(a);if(a.on&&a.e===PL.era)estallido(a.x,a.y+1,a.z,['#ffffff','#7fc4ff'],14,3,.14,2);p.a=null},
  vacia(){for(const p of SALA.G.values())this.fuera(p);this.C.length=0},
  /* cada fotograma, también en pausa: los demás no esperan */
  paso(dt){this.C.length=0;if(!SALA.dentro()){if(this.va)this.baja();return}this.manda(dt);for(const p of SALA.G.values())if(p.a&&p.a.sn.length)this.mueve(p,p.a,dt);if(this.mio&&performance.now()>this.mio[1])this.mio=null},
  /* ─── de pasajero ─── */
  /* ¿va alguien delante, a tu lado? Entonces Tabú se asoma detrás */
  lleno(){return this.en().some(p=>p.a.m===3&&p.a.v&&p.a.v[0]===SALA.id&&p.a.v[1]===0)},
  coche(){const p=SALA.G.get(this.va),a=p&&p.a;return a&&a.on&&a.m===1?a.co:null},
  libre(c){const n=asientos(c).length,o=new Set;for(const p of this.en())if(p.a.m===3&&p.a.v&&p.a.v[0]===c.due)o.add(p.a.v[1]);for(let i=0;i<n;i++)if(!o.has(i))return i;return-1},
  mano(p,m){if(p.mode!=='pie'||!p.on)return null;let b=null;for(const c of this.C){if(!c.ami||c.era!==p.era||Math.abs(c.y-p.y)>2||Math.abs(c.v)>3)continue;const[l,f]=enCoche(c,p.x,p.z),T=cara(c),d=Math.hypot(Math.max(0,Math.abs(l)-T.an),Math.max(0,Math.abs(f)-T.L/2));if(d<m&&this.libre(c)>=0){m=d;b=c}}return b&&{lab:'Subir con '+this.nombre(b.due),f:()=>this.sube(b),d:m}},
  sube(c){const p=PL,i=this.libre(c);if(i<0)return;this.va=c.due;this.as=i;p.mode='copi';p.hide=true;p.horse=null;p.busy=.25;p.vx=p.vz=0;CAM.yaw=c.ya;CAM.man=0;CAM.px=1e6;AVI('puerta',c);UI.toast('Vas con '+this.nombre(c.due),'Mira el paisaje. Para bajar, '+(IN.pad?'□.':IN.touch?'la puerta.':'E.'),3200);UI.estado()},
  baja(){const p=PL,c=this.coche();this.va=null;if(p.mode!=='copi')return;p.mode='pie';p.hide=false;p.vx=p.vy=p.vz=0;p.on=true;p.busy=.15;const q=c?alLado(c):null;if(q){p.x=q[0];p.z=q[1];p.y=q[2]}else{const s=freeSpot(p.era,p.x,p.z,p.y,20);if(s){p.x=s[0];p.z=s[1]}p.y=groundY(p.era,p.x,p.z,p.y+1,1)}p.air0=p.y;p.g=0;if(c)AVI('puerta',c);UI.estado()},
  copiloto(dt){const p=PL,c=this.coche();readInput();IN.jp=0;if(p.busy>0){p.busy-=dt;IN.act=IN.time=0}if(!c){this.baja();return}
    // si quien conduce cambia de siglo, vas detrás
    if(c.era!==p.era){p.era=c.era;SIGLO.cruza(c.era,c.x,c.y+1,c.z)}
    // si dos han elegido el mismo asiento, se mueve quien va después por orden
    for(const q of this.en())if(q.a.m===3&&q.a.v&&q.a.v[0]===this.va&&q.a.v[1]===this.as&&q.id<SALA.id){const i=this.libre(c);if(i<0){this.baja();return}this.as=i}
    if(IN.time){IN.time=0;AU.sfx('no');UI.toast('El siglo lo elige quien conduce','',2400)}p.x=c.x;p.y=c.y;p.z=c.z;p.ya=c.ya;p.vx=c.vx;p.vz=c.vz;p.on=true;p.air0=c.y;if(IN.act){IN.act=0;if(Math.abs(c.v)<4)this.baja();else{AU.sfx('no');UI.toast('Espera a que pare','',1800)}}},
  /* ─── saludar ─── */
  saluda(){const T=performance.now();this.hq=T-this.hT<2800?(this.hq+1)%HOLAS.length:0;this.hT=T;if(PL.mode==='pie')PL.wave=1.2;this.mio=[HOLAS[this.hq],T+2400];AU.sfx('ok');SALA.di({t:'ho',n:this.hq})},
  /* ir al lado de alguien */
  ve(id){const p=SALA.G.get(id),a=p&&p.a;if(!a||!a.on)return;UI.cierra();velo(()=>{if(this.va)this.baja();if(YO)baja();if(PL.mode==='ride')apea();const e=a.e;if(PL.era!==e){PL.era=e;SIGLO.pon(e)}const s=freeSpot(e,a.x-Math.sin(a.ya)*3.4+Math.cos(a.ya)*2,a.z-Math.cos(a.ya)*3.4-Math.sin(a.ya)*2,a.y,16)||[a.x,a.z];placeSafe(s[0],s[1],groundY(e,s[0],s[1],a.y+1,1)+.05);PL.ya=CAM.yaw=Math.atan2(a.x-s[0],a.z-s[1])})},
  /* ─── dibujo ─── */
  mete(M,f){const i=M.m.count;if(i>=M.n)return;f(i);M.m.count++;M.m.instanceMatrix.needsUpdate=true;M.po.needsUpdate=M.c1.needsUpdate=M.c2.needsUpdate=true},
  ropa(p,e){const A=AVS[p?this.av(p):PL.av],w=e===2?A.past:A.now;return[PM[w[0]],A.s||1,w[1],A]},
  /* a la grupa: quien va detrás del jinete */
  jinete(id,p,x,y,z,ya,ph,g,f=0){const[M,s,col]=this.ropa(p,PL.era),h=y+.68+.92*(1-s)+Math.abs(Math.sin(ph))*.05*Math.min(g,1)+Math.max(g-1,0)*Math.sin(ph+.6)*.09;this.mete(M,i=>put(M,i,x-Math.sin(ya)*f,h+(f?.06:0),z-Math.cos(ya)*f,ya,s,ph,0,3,0,col))},
  /* quienes van dentro del vehículo c, que lleva id; B es la matriz de la carrocería. Sin B, a caballo */
  dentro(id,c,B,T){const G=this.en(),L=[];if(id!==SALA.id)L.push([SALA.G.get(id),-1]);for(const p of G)if(p.a.m===3&&p.a.v&&p.a.v[0]===id)L.push([p,p.a.v[1]]);if(this.va===id)L.push([null,this.as]);const A=asientos(c);let perro=id===SALA.id&&!!AVS[PL.av].tabu;
    for(const[p,k]of L){if(p===undefined)continue;const q=k<0?[...T.as,T.pose]:A[Math.min(k,A.length-1)],[M,s,col,av]=this.ropa(p,c.era);this.mete(M,i=>sienta(M,i,B,q,s,q[3],c.gir,col));if(av.tabu&&!perro){perro=true;TABU.sube(B,T,c,true,L.some(o=>o[1]===0))}}},
  caballo(id,x,y,z,ya,ph,g){for(const p of this.en())if(p.a.m===3&&p.a.v&&p.a.v[0]===id)this.jinete(p.id,p,x,y,z,ya,ph,g,.50);if(this.va===id)this.jinete(SALA.id,null,x,y,z,ya,ph,g,.50)},
  pinta(dt){if(!SALA.dentro())return;const E=PL.era;for(const p of SALA.G.values()){const a=p.a;if(!a||!a.on||a.e!==E||dist2(a.x,a.z,cam.position.x,cam.position.z)>170)continue;const[M,s,col,A]=this.ropa(p,E);
      if(a.m===0){this.mete(M,i=>put(M,i,a.x,a.y,a.z,a.ya,s,a.ph/s,a.g,a.wave>0?1:0,0,col));if(A.tabu)this.perro(a,dt)}else if(a.m===2){this.jinete(p.id,p,a.x,a.y,a.z,a.ya,a.ph,a.hh?a.hh.g:0);this.caballo(p.id,a.x,a.y,a.z,a.ya,a.ph,a.hh?a.hh.g:0)}
      else if(a.m===1&&a.co&&caballo(a.co)){const h=a.co.h;this.jinete(p.id,p,a.x,a.y,a.z,a.ya,h.ph,h.g);this.caballo(p.id,a.x,a.y,a.z,a.ya,h.ph,h.g)}}
    if(PL.mode==='ride')this.caballo(SALA.id,PL.x,PL.y,PL.z,PL.ya,PL.ph,PL.g)},
  /* el Tabú de los demás: corre al lado y se sienta */
  perro(a,dt){const v=Math.hypot(a.vx,a.vz),X=a.x+Math.cos(a.ya)*.85-Math.sin(a.ya)*.1,Z=a.z-Math.sin(a.ya)*.85-Math.cos(a.ya)*.1,g=a.dog&&a.dog.e===a.e?a.dog:a.dog={e:a.e,x:X,y:a.y,z:Z,ya:a.ya,ph:0,g:0,s:0,q:0},dx=X-g.x,dz=Z-g.z,d=Math.hypot(dx,dz),mv=d>14?d:d<.18?0:Math.min(d,Math.min(13,d*3.2+v*.7)*dt),r=mv/Math.max(dt,.001);if(d>1e-4){g.x+=dx/d*mv;g.z+=dz/d*mv}if(dt>0){g.y+=(groundY(a.e,g.x,g.z,Math.max(g.y,a.y)+.4,.6)-g.y)*Math.min(1,dt*16);g.ya+=wrapA((r>.5?Math.atan2(dx,dz):a.ya)-g.ya)*Math.min(1,dt*8);g.ph+=Math.min(mv,1)*(r>4?4.6:7.5);g.g+=((r<.25?0:r<3.2?r/3.2:1+clamp((r-3.2)/3,0,1))-g.g)*Math.min(1,dt*9);g.q=r<.3?g.q+dt:0;g.s+=((g.q>1.1?1:0)-g.s)*Math.min(1,dt*5)}
    if(BIC.perro){_bq.setFromEuler(_be.set(0,g.ya,0));_b2.compose(_bp.set(g.x,g.y+.004,g.z),_bq,_bs.set(1,1,1));BIC.perro.pon(_b2,g.ph,g.g,g.s,.8,0,0,0)}},
  /* nombres sobre las cabezas, y lo que dicen */
  nombres(){const C=$('nombres'),L=[],T=performance.now(),dice=p=>(HABLA.hab.has(p.id)?icoVoz('oir',1):'')+p.f.n,si=Game.on&&!UI.modal&&FOTO.k<.3;if(si&&SALA.dentro()){for(const p of this.en()){const a=p.a;if(a.e!==PL.era||SIGLO.on||a.m===3)continue;const van=this.en().filter(q=>q.a.m===3&&q.a.v&&q.a.v[0]===p.id).map(dice);let di=a.di&&a.di[1]>T?a.di[0]:'';L.push([a.x,a.y+(a.m===0?2.15*(AVS[this.av(p)].s||1)+.1:a.m===1&&!caballo(a.co||{era:1,tipo:0})?cara(a.co).al+.75:3.1),a.z,[dice(p),...van].join(', '),di,JUE.it===p.id&&JUE.j==='pilla',(a.f&8)>0])}
      if(this.mio)L.push([PL.x,PL.y+(PL.mode==='pie'?2.25*(AVS[PL.av].s||1):enQue()?cara(enQue()).al+.8:3.1),PL.z,'',this.mio[0]])}
    while(C.children.length<L.length)C.append(document.createElement('div'));const R=[];for(let i=0;i<C.children.length;i++){const e=C.children[i],q=L[i];if(!q){if(!e.hidden)e.hidden=true;continue}_dv.set(q[0],q[1],q[2]);const d=_dv.distanceTo(cam.position);_dv.project(cam);if(_dv.z>1||d>130){e.hidden=true;continue}e.hidden=false;const t=(q[4]?`<b>${q[4]}</b>`:'')+(q[3]?`<span class="${q[5]?'pi':''}">${q[3]}${q[6]?' · en pausa':''}</span>`:'');if(e._t!==t)e.innerHTML=e._t=t;e.style.opacity=clamp(1.6-d/80,.35,1);R.push([d,(_dv.x+1)/2*innerWidth,(1-_dv.y)/2*innerHeight,q[3].replace(/<svg.*?svg>/g,'···').length*4.2+(q[6]?36:0)+(q[4]?30:14),(q[3]?31:0)+(q[4]?38:0),e])}
    // si dos nombres se pisan, el de quien está más lejos sube
    R.sort((a,b)=>a[0]-b[0]);R.forEach((r,i)=>{for(let k=0;k<8;k++){const o=R.slice(0,i).find(o=>Math.abs(o[1]-r[1])<o[3]+r[3]&&o[2]-o[4]<r[2]&&r[2]-r[4]<o[2]);if(!o)break;r[2]=o[2]-o[4]}r[5].style.transform=`translate(-50%,-100%) translate(${r[1].toFixed(1)}px,${r[2].toFixed(1)}px)`})},
  /* en el plano redondo: punto con su inicial; de otro siglo, apagado */
  color:p=>AVS[AMI.av(p)].now[1][0],
  punto(g,x,y,s,p,ap=1){g.globalAlpha=ap;g.beginPath();g.arc(x,y,s,0,7);g.fillStyle=JUE.j==='pilla'&&JUE.it===p.id?'#ffcf1a':this.color(p);g.fill();g.lineWidth=s*.24;g.strokeStyle='#fff';g.stroke();g.fillStyle=JUE.j==='pilla'&&JUE.it===p.id?'#15181d':'#fff';g.font=`700 ${Math.round(s*1.35)}px 'Barlow Condensed','Arial Narrow',sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText((p.f.n||'?')[0].toUpperCase(),x,y+s*.08);g.globalAlpha=1},
  plano(g,w,z){const p=PL,ro=CAM.yaw+Math.PI,co=Math.cos(ro),si=Math.sin(ro),u=w*.42;for(const q of this.en()){const a=q.a;if(a.m===3)continue;const dx=(a.x-p.x)*z,dy=(a.z-p.z)*z,l=Math.hypot(dx,dy),f=l>u?u/l:1;g.setTransform(1,0,0,1,0,0);this.punto(g,w/2+(dx*co-dy*si)*f,w/2+(dx*si+dy*co)*f,(l>u?6.2:7.4)*w/118,q,a.e===p.era?1:.45)}}};
RUEDAN.push(AMI.C);
