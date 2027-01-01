/* ───────── conducir: física sin trazado, choques, subir y bajar, aparcamientos, cambio de siglo y cámara ───────── */
const COC=[]; // lo que se puede coger, en las dos épocas
const RUEDAN=[COC]; // todas las listas de cosas con ruedas: lo que se coge, el tráfico, los municipales y los amigos
let YO=null;  // lo que llevas ahora
function nuevoCoche(o){const c=Object.assign({tipo:0,era:1,x:0,y:0,z:0,ya:0,pi:0,ro:0,bal:0,cab:0,vx:0,vy:0,vz:0,v:0,w:0,gir:0,suelo:true,rod:0,sq:0,sqv:0,abo:0,aboT:0,luz:0,mojado:false,quieto:0,sirena:0,ph:Math.random()*6,bien:null,bienT:0},o);if(!c.col)c.col=VEH[c.tipo].col;
  // en el siglo XV, el caballo que tira o que se monta
  const C=[['#8a4f2c','#2a1a12'],['#e9e4da','#cfc8ba'],['#3a2a22','#1a1210'],['#a86a3a','#e9d9b8'],['#6e6a68','#3a3634']];c.h={x:c.x,z:c.z,hx:c.x,hz:c.z,y:c.y,ya:c.ya,era:-9,ph:0,g:0,c:C[nuevoCoche.n++%5],sd:c.ph,sad:'#7a1f34',rid:false};if(!o.sinH)HORSE.list.push(c.h);return c}
nuevoCoche.n=0;
/* ───── suelo y límites ───── */
/* distancia al borde del Tajo, suavizada entre celdas de sdAt */
function sdB(x,z){const t=TER;let u=(x-t.x0)/t.st,v=(z-t.z0)/t.st;u=clamp(u,0,t.nx-1.001);v=clamp(v,0,t.nz-1.001);const i=u|0,j=v|0,o=j*t.nx+i,s=t.sd;u-=i;v-=j;return lerp(lerp(s[o],s[o+1],u),lerp(s[o+t.nx],s[o+t.nx+1],u),v)}
/* saca un círculo de los muros, del vacío y de las cuestas que ninguna rueda sube: junto al Tajo, siempre hacia dentro */
const _lb=[0,0];let _dentro=1;
function libra(c,x,z,y,T){const e=c.era,q=pushOut(e,x,z,y,T.rc,T.al*.8,T.paso);x=q[0];z=q[1];x=clamp(x,TER.x0+16,TER.x0+(TER.nx-1)*TER.st-16);z=clamp(z,TER.z0+16,TER.z0+(TER.nz-1)*TER.st-16);
  for(let k=0;k<8;k++){const g=groundY(e,x,z,y+.35,T.paso),so=_gs,hondo=y-g>1.3;if(so&&!hondo)break;const s=sdB(x,z),tajo=_dentro&&Math.abs(s)<10;nrmAt(x,z,_n,.9);if(!hondo&&_n[1]>.80||hondo&&!c.suelo&&!(tajo&&s<.7))break;
    let ux,uz;if(tajo){ux=sdB(x+1.5,z)-sdB(x-1.5,z);uz=sdB(x,z+1.5)-sdB(x,z-1.5)}else if(hondo){ux=c.x-x;uz=c.z-z}else{const a=hAt(x,z)<y-.1?-1:1;ux=_n[0]*a;uz=_n[2]*a}const m=Math.hypot(ux,uz);if(m<1e-5)break;x+=ux/m*.17;z+=uz/m*.17}
  _lb[0]=x;_lb[1]=z;return _lb}
/* choca con muros: corrige sitio, rumbo y velocidad; devuelve la fuerza del golpe */
function muros(c,T){const sf=Math.sin(c.ya),cf=Math.cos(c.ya),fx=c.x+sf*T.zf,fz=c.z+cf*T.zf,rx=c.x+sf*T.zr,rz=c.z+cf*T.zr,s0=Math.sin(-c.pi);_dentro=sdB(c.x,c.z)>-3;let q=libra(c,fx,fz,c.y+s0*T.zf,T);const ax=q[0],az=q[1];q=libra(c,rx,rz,c.y+s0*T.zr,T);const bx=q[0],bz=q[1];let im=0;
  const D=[[ax-fx,az-fz],[bx-rx,bz-rz]];if(!D.some(d=>d[0]||d[1]))return 0;const ya=c.ya+clamp(wrapA(Math.atan2(ax-bx,az-bz)-c.ya),-.12,.12),s=Math.sin(ya),k=Math.cos(ya);c.ya=ya;c.x=(ax-s*T.zf+bx-s*T.zr)/2;c.z=(az-k*T.zf+bz-k*T.zr)/2;
  for(const[dx,dz]of D){const l=Math.hypot(dx,dz);if(l<1e-4)continue;const nx=dx/l,nz=dz/l,vn=c.vx*nx+c.vz*nz;if(vn<0){im=Math.max(im,-vn);const f=1-Math.min(.20,-vn*.018);c.vx=(c.vx-nx*vn*1.14)*f;c.vz=(c.vz-nz*vn*1.14)*f;c.gx=-nx;c.gz=-nz}}return im}
const _piso=(c,T,l,x)=>{const s=Math.sin(c.ya),k=Math.cos(c.ya);return groundY(c.era,c.x+s*l+k*x,c.z+k*l-s*x,c.y+.30-Math.sin(c.pi)*l,T.paso)};
/* avisos para sonido, chispas y pantalla: golpe, cae, plof, chapuzón… */
let AVI=()=>{};
/* m = {g volante −1..1 (+ derecha), a acelera 0..1, f frena o marcha atrás 0..1, h freno de mano} */
function conduce(c,dt,m){const T=cara(c),g=clamp(m.g,-1,1);c.gir+=(g-c.gir)*Math.min(1,dt*(Math.abs(g)<.05?10:7.5));let sf=Math.sin(c.ya),cf=Math.cos(c.ya),vf=c.vx*sf+c.vz*cf,av=Math.abs(vf);const vm=T.v*(c.mojado?.32:1),mo=T.pose===3;
  // giro
  let w=-c.gir*Math.min(av/T.rad,T.gi*(1-.45*sst(.40,1.05,av/T.v)))*(vf<0?-1:1);if(m.h&&av>4)w*=1.5;if(!c.suelo)w*=.2;c.w+=(w-c.w)*Math.min(1,dt*10);c.ya+=c.w*dt;
  // velocidad: hacia delante y de lado
  sf=Math.sin(c.ya);cf=Math.cos(c.ya);vf=c.vx*sf+c.vz*cf;let vl=-c.vx*cf+c.vz*sf;const v0=vf;
  if(c.suelo){vf+=4.6*Math.sin(c.pi)*dt;av=Math.abs(vf);
    if(m.f>.05&&vf>.5)vf-=Math.min(vf,(16*m.f+2)*dt);else if(m.f>.05&&m.a<.05)vf=Math.max(vf-5.4*m.f*dt,Math.min(vf,-T.v*.32));
    else if(m.a>.05){const t=vm*Math.min(1,.25+m.a*.8);if(vf<0)vf=Math.min(T.a*dt,vf+15*dt);else if(vf<t)vf=Math.min(t,vf+T.a*(1-Math.pow(clamp(vf/vm,0,1),2)*.78)*dt);else vf-=(vf-t)*1.4*dt}
    else vf-=vf*.40*dt+Math.sign(vf)*Math.min(av,1.5*dt);
    if(m.h)vf-=Math.sign(vf)*Math.min(Math.abs(vf),7.5*dt);
    const q=vl*vl,nl=vl*Math.exp(-(m.h?1.7:mo?10:9)*dt);if(!m.h)vf=Math.sign(vf||1)*Math.sqrt(vf*vf+(q-nl*nl)*.85);vl=nl}
  c.vx=sf*vf-cf*vl;c.vz=cf*vf+sf*vl;c.v=vf;c.der=Math.abs(vl);
  // avanza a trozos, para no atravesar nada
  const n=Math.max(1,Math.ceil(Math.hypot(c.vx,c.vz)*dt/.28));let im=0;for(let i=0;i<n;i++){c.x+=c.vx*dt/n;c.z+=c.vz*dt/n;im=Math.max(im,muros(c,T))}if(im>2.4)golpea(c,im);
  // altura e inclinación, con cuatro apoyos
  // una rueda en el aire al borde del vacío no tira del coche
  const[a,b]=T.ej,an=T.an-.12,hc=_piso(c,T,0,0),fir=hc>c.y-1.3,ap=(l,x)=>{const h=_piso(c,T,l,x);return fir&&h<hc-1.3?hc-.12:h},hf=ap(a,0),hr=ap(b,0),hi=ap(0,an),hd=ap(0,-an),gy=Math.max(lerp(hr,hf,-b/(a-b)),(hi+hd)/2-.10);
  if(c.suelo){const dy=gy-c.y;c.vy+=(clamp(dy/dt,-9,9)-c.vy)*Math.min(1,dt*16);if(dy<-.50||c.vy>3.2&&dy<-.06){c.suelo=false;c.vy=clamp(c.vy,0,7)}else c.y+=dy*Math.min(1,dt*(dy>0?24:18))}
  else{c.vy-=22*dt;c.y+=c.vy*dt;if(c.y<=gy){const f=-c.vy;c.y=gy;c.suelo=true;c.vy=0;c.sqv-=Math.min(3.2,f*.36);if(f>4)AVI('cae',c,f)}}
  const pend=c.suelo?-Math.atan2(hf-hr,a-b):c.pi*.98,lad=c.suelo?Math.atan2(hi-hd,2*an):0,q=Math.min(1,Math.abs(vf)/11);c.pi+=(clamp(pend,-.6,.6)-c.pi)*Math.min(1,dt*13);c.ro+=(clamp(lad,-.45,.45)+(mo?c.gir*.46*q:0)-c.ro)*Math.min(1,dt*(mo?8:12));
  c.bal+=((mo?0:-c.gir*.050*q)-c.bal)*Math.min(1,dt*6);c.cab+=(clamp(-(vf-v0)/dt*.0042,-.035,.05)-c.cab)*Math.min(1,dt*7);c.sqv+=(-c.sq*150-c.sqv*12)*dt;c.sq=clamp(c.sq+c.sqv*dt,-.20,.24);c.rod+=vf*dt;c.luz=(m.f>.05&&vf>.3||m.h?1:0)|(c.sirena>0?2:0);
  // las abolladuras saltan solas
  if(c.sirena>0)c.sirena-=dt;if(c.aboT>0){c.aboT-=dt;if(c.aboT<=0){AVI('plof',c);c.sqv+=2.4}}else if(c.abo>0)c.abo=Math.max(0,c.abo-dt*4);
  // agua
  const r=rdAt(c.x,c.z);c.mojado=false;if(r<7&&!_gs&&c.suelo){const h=waterAt(c.x,c.z)-c.y;if(h>.25){c.mojado=true;if(!c.agua)AVI('agua',c)}}c.agua=c.mojado;
  // último sitio bueno
  c.bienT-=dt;if(c.bienT<0&&c.suelo&&!c.mojado&&Math.abs(vf)>1&&Math.abs(pend)<.3){c.bienT=1;c.bien=[c.x,c.y,c.z,c.ya,c.era]}return im}
function golpea(c,f){c.abo=Math.min(1,c.abo+f*.075);c.aboT=2.8;c.sqv-=Math.min(1.6,f*.12);AVI('golpe',c,f)}
/* ───── choques entre vehículos ───── */
/* A se mueve con su física; B también, salvo que lo lleve un amigo (no se mueve) o que circule solo: entonces guarda el empujón y vuelve a su carril. Devuelve la fuerza del golpe */
function chocan(A,B){if(A.era!==B.era||Math.abs(A.y-B.y)>1.7)return 0;const Ta=cara(A),Tb=cara(B),d=dist2(A.x,A.z,B.x,B.z);if(d>Ta.L*.5+Tb.L*.5+1)return 0;let m=0,nx=0,nz=0,ka=0,kb=0;const sa=Math.sin(A.ya),ca=Math.cos(A.ya),sb=Math.sin(B.ya),cb=Math.cos(B.ya);
  for(const la of[Ta.zf,(Ta.zf+Ta.zr)/2,Ta.zr])for(const lb of[Tb.zf,(Tb.zf+Tb.zr)/2,Tb.zr]){const x=B.x+sb*lb-A.x-sa*la,z=B.z+cb*lb-A.z-ca*la,l=Math.hypot(x,z),p=Ta.rc+Tb.rc-.06-l;if(p>m&&l>1e-4){m=p;nx=x/l;nz=z/l;ka=la;kb=lb}}
  if(!m)return 0;const pa=Ta.p+1,pb=B.due?1e6:(Tb.p+1)*(B.tr?1.6:1),s=pa+pb;A.x-=nx*m*pb/s;A.z-=nz*m*pb/s;B.x+=nx*m*pa/s;B.z+=nz*m*pa/s;if(B.tr){B.ox+=nx*m*pa/s;B.oz+=nz*m*pa/s}
  const bx=B.tr?B.evx+sb*B.v:B.vx,bz=B.tr?B.evz+cb*B.v:B.vz,vr=(bx-A.vx)*nx+(bz-A.vz)*nz;if(vr>=0)return 0;const j=-vr*1.25/s;A.vx-=nx*j*pb;A.vz-=nz*j*pb;A.ya+=clamp((nx*ca-nz*sa)*-ka*j*.030,-.10,.10);if(B.tr){B.evx+=nx*j*pa;B.evz+=nz*j*pa;B.v*=.25;B.susto=1.5;B.eya=clamp(B.eya+(nx*cb-nz*sb)*kb*j*.05,-.5,.5)}else{B.vx+=nx*j*pa;B.vz+=nz*j*pa;B.ya+=clamp((nx*cb-nz*sb)*kb*j*.035,-.12,.12)}
  if(vr<-2){A.gx=nx;A.gz=nz;B.gx=-nx;B.gz=-nz;golpea(A,-vr);golpea(B,-vr*.9)}return-vr}
/* punto → coordenadas propias del coche: a la izquierda y hacia delante */
const enCoche=(c,x,z)=>{const s=Math.sin(c.ya),k=Math.cos(c.ya),dx=x-c.x,dz=z-c.z;return[dx*k-dz*s,dx*s+dz*k-(cara(c).zf+cara(c).zr)/2]};
/* saca a una persona de dentro de la chapa */
function fueraDe(c,p,r){const T=cara(c);if(Math.abs(p.x-c.x)>T.L||Math.abs(p.z-c.z)>T.L||p.y>c.y+T.al*.8||p.y<c.y-1.8)return false;const[l,f]=enCoche(c,p.x,p.z),A=T.an+r,F=T.L/2+r;if(Math.abs(l)>=A||Math.abs(f)>=F)return false;const s=Math.sin(c.ya),k=Math.cos(c.ya);if(A-Math.abs(l)<F-Math.abs(f)){const e=(A-Math.abs(l))*(l<0?-1:1);p.x+=k*e;p.z-=s*e}else{const e=(F-Math.abs(f))*(f<0?-1:1);p.x+=s*e;p.z+=k*e}return true}
/* ───── sitio libre ───── */
/* ¿cabe aquí? Devuelve la altura del suelo o null */
function cabe(e,x,z,ya,T,y){const g0=groundY(e,x,z,y+.5,.8);if(g0<y-3.4||insideSolid(e,x,z,g0+.05))return null;const s=Math.sin(ya),k=Math.cos(ya);for(const l of[T.zf,T.zr]){const X=x+s*l,Z=z+k*l,g=groundY(e,X,Z,g0+.5,.7),so=_gs;if(Math.abs(g-g0)>1.1||insideSolid(e,X,Z,g+.05))return null;if(!so){nrmAt(X,Z,_n,.9);if(_n[1]<.82)return null}const q=pushOut(e,X,Z,g,T.rc,T.al*.8,T.paso);if(dist2(q[0],q[1],X,Z)>.06)return null}return g0}
/* la calle más cercana donde cabe, mirando lo más parecido a como ibas */
function calle(e,x,z,ya,T,R=90,libre){const L=[];for(const q of red(e).T){if(q.w<T.an*2+.7||q.su>.5)continue;for(let i=1;i<q.p.length;i++){const a=q.p[i-1],b=q.p[i],d=Math.sqrt(segD(x,z,a[0],a[1],b[0],b[1]));if(d<R)L.push([d,q,i,_st])}}L.sort((a,b)=>a[0]-b[0]);
  for(const[,q,i,t]of L.slice(0,60)){const a=q.p[i-1],b=q.p[i],l=dist2(...a,...b);for(const m of[0,2.5,-2.5,5,-5]){const u=clamp(t+m/l,0,1),X=lerp(a[0],b[0],u),Z=lerp(a[1],b[1],u);let w=Math.atan2(b[0]-a[0],b[1]-a[1]);if(Math.abs(wrapA(w-ya))>Math.PI/2)w+=Math.PI;const y=deckY(e,X,Z)??hAt(X,Z)+.3,g=cabe(e,X,Z,w,T,y+.4);if(g===null||libre&&!libre(X,Z))continue;return{x:X,z:Z,y:g,ya:w}}}return null}
/* al cambiar de siglo: se queda donde está si es calle o campo; si es una casa o un patio, va a la calle más cercana */
const copa=(e,x,z,r)=>VEG.list.some(v=>v[0]<6&&(!v[6]||v[6]===e)&&Math.abs(v[1]-x)<r&&Math.abs(v[3]-z)<r);
function sitio(e,x,z,y,ya,T){const g=cabe(e,x,z,ya,T,y);
  // en campo abierto, fuera de las copas de los árboles
  if(g!==null&&e===2&&!inPoly(x,z,TER.edges[1])&&copa(e,x,z,4.2))for(let r=4;r<=32;r+=4)for(let i=0;i<10;i++){const a=ya+i/10*TAU,X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r;if(sdB(X,Z)*sdB(x,z)<=0||copa(e,X,Z,4.2))continue;const h=cabe(e,X,Z,ya,T,hAt(X,Z)+.4);if(h!==null)return{x:X,z:Z,y:h,ya}}
  if(g!==null){let d=1e9;for(const q of red(e).T)for(let i=1;i<q.p.length;i++)d=Math.min(d,segD(x,z,q.p[i-1][0],q.p[i-1][1],q.p[i][0],q.p[i][1]));if(d<64||e===2&&!inPoly(x,z,TER.edges[1])||sdB(x,z)<-14)return{x,z,y:g,ya}}return calle(e,x,z,ya,T,70)}
const hayCoche=(e,x,z,r,no)=>{for(const L of RUEDAN)for(const c of L)if(c!==no&&c.era===e&&dist2(c.x,c.z,x,z)<r)return true;return false};
/* ───── subir, bajar y viajar ───── */
const caballo=c=>c.era===2&&VEH[c.tipo].past==='caballo';
function sube(c){const p=PL;YO=c;c.baja=0;p.busy=.12;c.sqv-=1.1;p.x=c.x;p.z=c.z;p.y=c.y;p.ya=c.ya;if(caballo(c)){p.mode='ride';p.horse=c.h;c.h.rid=true;c.h.era=2;p.vx=p.vz=0;p.on=true;AU.sfx('neigh')}else{p.mode='coche';p.hide=true;AVI('puerta',c)}CAM.man=0;if(!AJ.vis.sube){AJ.vis.sube=1;guarda();UI.toast(caballo(c)?'Te lo prestan':'Te lo presto',(caballo(c)?'Es manso. ':'La llave está puesta. ')+(IN.pad?'R2 acelera, L2 frena y □ para bajar.':IN.touch?'El pedal grande acelera y el pequeño frena.':'W acelera, S frena y E para bajar.'),6500)}UI.estado()}
/* dónde poner los pies al bajar: por la puerta; si no hay sitio, por el otro lado o por detrás */
function alLado(c){const T=cara(c),s=Math.sin(c.ya),k=Math.cos(c.ya);for(const[l,f]of[[1,.1],[-1,.1],[1,-1],[-1,-1],[1,1],[-1,1],[0,-1.6],[0,1.6]]){const d=l?T.an+.55:0,z=l?f*T.L*.3:f*(T.L/2+.6)/1.6,X=c.x+k*l*d+s*z,Z=c.z-s*l*d+k*z,g=groundY(c.era,X,Z,c.y+.6,.6);if(Math.abs(g-c.y)<1&&!insideSolid(c.era,X,Z,g+.05)){const o=pushOut(c.era,X,Z,g,.36);if(dist2(o[0],o[1],X,Z)<.3)return[o[0],o[1],g]}}
  const f=freeSpot(c.era,c.x+k*2,c.z-s*2,c.y,20)||[c.x,c.z];return[f[0],f[1],groundY(c.era,f[0],f[1],c.y+1,1)]}
function baja(){const c=YO,p=PL;if(!c)return;const h=p.mode==='ride';if(h){c.x=p.x;c.y=p.y;c.z=p.z;c.ya=p.ya;c.h.rid=false}c.vx=c.vz=c.v=0;c.gir=0;c.luz=0;c.sirena=0;c.mv=1;YO=null;p.hide=false;p.mode='pie';p.horse=null;p.vx=p.vy=p.vz=0;p.on=true;const q=alLado(c);p.x=q[0];p.z=q[1];p.y=q[2];p.air0=p.y;p.ya=c.ya;p.g=0;p.busy=.12;c.sqv+=.9;if(!h)AVI('puerta',c);UI.estado()}
/* pasa a la otra época con lo que lleves */
function viaja(){const p=PL,to=3-p.era;if(SIGLO.on&&SIGLO.r<60||p.mode==='coche'&&!YO)return;const puente=Math.abs(p.x)<34&&Math.abs(p.z)<9&&p.y>90,no=(a,b)=>{AU.sfx('no');UI.toast(a,b)};
  if(YO){const c=YO,V=VEH[c.tipo],T=to===2?ANT[V.past]:V,rid=p.mode==='ride',x=rid?p.x:c.x,z=rid?p.z:c.z,y=rid?p.y:c.y,ya=rid?p.ya:c.ya;if(groundY(to,x,z,y,.7)<y-3.4){no(puente?'Aquí todavía no hay puente':'No hay suelo al otro lado',puente?'El Puente Nuevo se terminó en 1793. Ponte en tierra firme.':'Muévete un poco y vuelve a probar.');return}
    const q=sitio(to,x,z,y,ya,T);if(!q){no('No cabe','En el otro siglo esto es un edificio. Busca una calle o una plaza.');return}
    const v=Math.min(Math.hypot(rid?p.vx:c.vx,rid?p.vz:c.vz),T.v*.9)*(!rid&&c.v<0?0:1),s=Math.sin(q.ya),k=Math.cos(q.ya);SIGLO.cruza(to,x,y+1,z);CAM.yaw+=wrapA(q.ya-ya);p.era=c.era=to;Object.assign(c,{x:q.x,y:q.y,z:q.z,ya:q.ya,vx:s*v,vz:k*v,vy:0,v,w:0,pi:0,ro:0,bal:0,suelo:true,abo:0,aboT:0,luz:0,sirena:0});p.x=q.x;p.y=q.y;p.z=q.z;p.ya=q.ya;p.vx=c.vx;p.vz=c.vz;p.vy=0;p.on=true;p.air0=q.y;
    if(caballo(c)){p.mode='ride';p.horse=c.h;p.hide=false;c.h.rid=true;c.h.era=2;AU.sfx('neigh')}else{p.mode='coche';p.hide=true;p.horse=null;c.h.rid=false}
    const n='v'+c.tipo+to;if(!AJ.vis[n]){AJ.vis[n]=1;guarda();const f=/^(furgo|moto)$/.test(V.id)?'a':'o',e=to===2?ANT[V.past].es:'';if(to===2)UI.toast('Siglo XV',`${V.tu} es ahora ${e}.`);else UI.toast('Otra vez hoy',`${V.tu} vuelve a ser ${f==='a'?'la':'el'} de siempre.`)}}
  else{const g=groundY(to,p.x,p.z,p.y,.6);if(p.y-g>3.2){no(puente?'Aquí todavía no hay puente':'No hay suelo al otro lado',puente?'El Puente Nuevo se terminó en 1793. Ponte en tierra firme.':'En el otro siglo te quedarías en el aire. Muévete un poco.');return}
    let s=null;if(insideSolid(to,p.x,p.z,p.y+.05)){s=freeSpot(to,p.x,p.z,p.y,30);if(!s){no('No cabes','En el otro siglo esto es un edificio. Busca una calle o una plaza.');return}}
    SIGLO.cruza(to,p.x,p.y+1,p.z);p.era=to;p.wave=1.1;if(s){p.x=s[0];p.z=s[1];p.y=groundY(to,s[0],s[1],hAt(s[0],s[1])+2,1)}else p.y=Math.max(p.y,groundY(to,p.x,p.z,p.y,.6));if(p.horse)p.horse.era=to}
  UI.estado()}
/* la grúa: a la calle más cercana */
function grua(){if(AMI.va)AMI.baja();const p=PL,c=YO;if(c&&p.mode==='coche'){const q=calle(c.era,c.x,c.z,c.ya,cara(c),400,(x,z)=>!hayCoche(c.era,x,z,6,c));if(!q)return false;Object.assign(c,{x:q.x,y:q.y+.4,z:q.z,ya:q.ya,vx:0,vy:0,vz:0,v:0,w:0,pi:0,ro:0,suelo:false,quieto:0,abo:0,aboT:0});CAM.yaw=c.ya;CAM.px=1e6}else{const T={an:.6,rc:.6,zf:.3,zr:-.3,al:1.8,paso:.55},q=calle(p.era,p.x,p.z,p.ya,T,400);if(!q)return false;placeSafe(q.x,q.z,q.y+.05);CAM.yaw=p.ya=q.ya;if(p.horse){p.horse.x=q.x;p.horse.z=q.z}}return true}
/* si acelera y no se mueve, o ha acabado donde no debe, se le echa una mano */
function atasco(c,dt,m){const m2=Math.hypot(c.x-(c.ax??1e9),c.z-(c.az??1e9));if(m2>1.1||!(m.a>.3||m.f>.3)){c.ax=c.x;c.az=c.z;c.quieto=0}else c.quieto+=dt;const hondo=c.mojado&&waterAt(c.x,c.z)-c.y>1.3||!c.suelo&&c.bien&&c.bien[4]===c.era&&c.y<c.bien[1]-6&&sdB(c.x,c.z)<0;if(c.quieto>4.2||hondo||c.y<-20){if(hondo&&c.bien&&c.bien[4]===c.era){const b=c.bien;Object.assign(c,{x:b[0],y:b[1]+.4,z:b[2],ya:b[3],vx:0,vz:0,vy:0,suelo:false,quieto:0})}else grua();c.quieto=0;UI.toast('Grúa al rescate','De vuelta a la calle.',2600);AVI('grua',c)}}
/* ───── aparcados con la llave puesta ───── */
/* la fila de salida, en batería delante de la plaza de España, y un puñado repartido por la ciudad: [X,Y del plano, tipo, época] */
const FILA={x:463.5,y:997.0,p:3.55,o:[4,0,3,1,2,5]};
const SUELTOS=[[236,985,3,1],[372,890,0,1],[425,625,1,1],[175,300,2,1],[232,110,3,1],[66,505,0,1],[120,752,4,1],[735,815,1,1],[646,648,3,1],[948,1108,4,1],[1004,1064,3,1],[690,1021,0,1],[1232,1150,2,1],[1262,1225,5,1],[520,470,0,1],[330,330,4,1],[846,880,3,1],[290,610,2,1],[560,790,5,1],
 [690,1020,0,2],[850,1036,3,2],[960,1108,1,2],[1002,1062,3,2],[1220,1100,4,2],[742,900,2,2],[800,925,3,2],[660,800,1,2],[480,880,3,2],[640,1009,3,2]];
/* sitio para dejar un vehículo arrimado a la acera, en la calle ancha más cercana */
function aparcado(e,x,z,T,W){let b=null,d=1e9;for(const q of red(e).T){if(q.w<W||q.su>.35)continue;for(let i=1;i<q.p.length;i++){const s=segD(x,z,q.p[i-1][0],q.p[i-1][1],q.p[i][0],q.p[i][1]);if(s<d&&dist2(...q.p[i-1],...q.p[i])>T.L){d=s;b=[q,i,clamp(_st,.2,.8)]}}}if(!b)return null;
  const[q,i,u]=b,A=q.p[i-1],B=q.p[i],ya=Math.atan2(B[0]-A[0],B[1]-A[1]),cx=lerp(A[0],B[0],u),cz=lerp(A[1],B[1],u),y=deckY(e,cx,cz)??hAt(cx,cz),h=[-1,1].map(s=>hueco(e,cx,cz,y,Math.cos(ya)*s,-Math.sin(ya)*s,6)[0]),s=h[0]>h[1]?-1:1,w=Math.max(0,Math.min(Math.max(...h)-T.an-.45,4.6)),X=cx+Math.cos(ya)*s*w,Z=cz-Math.sin(ya)*s*w,r=ya+(s>0?Math.PI:0),g=cabe(e,X,Z,r,T,y+.4);return g===null?null:{x:X,z:Z,y:g,ya:r}}
function aparca(){const F=FILA;F.o.forEach((t,i)=>{const x=F.x+i*F.p*1.12-OX,z=F.y+i*F.p*.125-OZ,T=VEH[t],c=nuevoCoche({tipo:t,era:1,ya:.11,fila:1,col:COLOR(t)});c.x=x;c.z=z+(2.3-T.L/2)*.5;c.y=groundY(1,c.x,c.z,hAt(c.x,c.z)+2,1);COC.push(c)});
  for(const[X,Y,t,e]of SUELTOS){const x=X-OX,z=Y-OZ,q=aparcado(e,x,z,e===2?ANT[VEH[t].past]:VEH[t],e===1?7.6:3.2),n=COC.length;if(q)COC.push(nuevoCoche({tipo:t,era:e,x:q.x,y:q.y,z:q.z,ya:q.ya,col:t===4||t===5?undefined:PINC[(n*3+t)%PINC.length]}))}
  for(const c of COC){const T=cara(c);c.pi=-Math.atan2(_piso(c,T,T.ej[0],0)-_piso(c,T,T.ej[1],0),T.ej[0]-T.ej[1])}}
/* ───── cámara de coche: detrás, por donde haya aire ───── */
function camCoche(dt,c){const T=cara(c),port=innerWidth<innerHeight,av=Math.hypot(c.vx,c.vz);CAM.man-=dt;const q=av>3&&c.v>0?c.ya+wrapA(Math.atan2(c.vx,c.vz)-c.ya)*.45:c.ya;if(CAM.man<0){CAM.yaw+=wrapA(q-CAM.yaw)*Math.min(1,dt*(2.0+Math.min(av,14)*.22));CAM.pit+=((port?.27:.20)-CAM.pit)*Math.min(1,dt*1.8)}
  const D=T.ca[0]*CAM.z*(port?1.16:1)+av*.045,h=T.ca[1]*.62,cp=Math.cos(CAM.pit),dx=-Math.sin(CAM.yaw)*cp,dy=Math.sin(CAM.pit),dz=-Math.cos(CAM.yaw)*cp;if(Math.hypot(c.x-CAM.px,c.z-CAM.pz)>14){CAM.px=c.x;CAM.py=c.y+h;CAM.pz=c.z;CAM.d=D}const k=Math.min(1,dt*22);CAM.px+=(c.x-CAM.px)*k;CAM.pz+=(c.z-CAM.pz)*k;CAM.py+=(c.y+h-CAM.py)*Math.min(1,dt*9);
  const free=camRay(c.era,CAM.px,CAM.py,CAM.pz,dx,dy,dz,D+.3),t=Math.min(D,free);CAM.d+=(t-CAM.d)*Math.min(1,dt*(t<CAM.d?20:3.2));const d=Math.min(CAM.d,free),x=CAM.px+dx*d,z=CAM.pz+dz*d,y=Math.max(CAM.py+dy*d+(1-d/D)*.9,hAt(x,z)+.4),s=CAM.shake*.14;CAM.shake=Math.max(0,CAM.shake-dt*2.6);CAM.ly=undefined;
  cam.position.set(x+RN(s),y+RN(s),z);const f=1.6+av*.10;cam.lookAt(CAM.px+Math.sin(CAM.yaw)*f,CAM.py+(port?.15:.05),CAM.pz+Math.cos(CAM.yaw)*f);const F=(port?76:60)+clamp(av/22,0,1.1)*11;if(Math.abs(cam.fov-F)>.05){cam.fov+=(F-cam.fov)*Math.min(1,dt*3.5);cam.updateProjectionMatrix()}}
/* ───── mandos del coche: los de andar (15-play) más los pedales ───── */
const PIE={gas:0,fre:0,gt:0,m:{g:0,a:0,f:0,h:0}};
function leeCoche(dt){const K=IN.keys,m=PIE.m;readInput();const q=(K.d||K.ArrowRight?1:0)-(K.a||K.ArrowLeft?1:0);PIE.gt+=(q-PIE.gt)*Math.min(1,dt*(q?6.5:13));m.g=PIE.gt;m.a=K.w||K.ArrowUp?1:0;m.f=K.s||K.ArrowDown?1:0;m.h=K[' ']?1:0;
  // con un solo dedo: a los lados gira, adelante acelera y atrás frena
  if(IN.tx||IN.ty){m.g=Math.sign(IN.tx)*Math.pow(Math.abs(IN.tx),1.3);if(!PIE.gas&&!PIE.fre){if(IN.ty<-.30)m.a=clamp((-IN.ty-.30)/.35,.2,1);else if(IN.ty>.55)m.f=1}}if(PIE.gas)m.a=1;if(PIE.fre)m.f=1;
  let p=null;try{for(const g of navigator.getGamepads())if(g&&g.connected&&g.axes.length>=2&&g.buttons.length>=8){p=g;break}}catch(_){}
  if(p&&!UI.modal){const v=i=>p.buttons[i]?p.buttons[i].value:0,x=Math.abs(p.axes[0])<.13?0:(p.axes[0]-Math.sign(p.axes[0])*.13)/.87;if(x)m.g=Math.sign(x)*Math.pow(Math.abs(x),1.35);if(v(14)>.5)m.g=-1;if(v(15)>.5)m.g=1;m.a=Math.max(m.a,v(7)>.06?v(7):0,v(0));m.f=Math.max(m.f,v(6)>.06?v(6):0);if(v(5)>.5)m.h=1;if(v(4)>.5&&!PIE.l1)RAD.cambia();PIE.l1=v(4)>.5}
  IN.jp=0;return m}
