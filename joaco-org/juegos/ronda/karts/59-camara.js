/* ───────── cámara de carrera, vuelos de presentación y dibujo de los karts ───────── */
const angulo=()=>innerWidth<innerHeight?1:0;
const CAMK={ya:0,y:0,sac:0,fov:62,atras:0,modo:'kart',t:0,p:V3(),l:V3(),cub:{x:0,z:0,i:0,s:0,sr:0,vuelta:0},
  pega(k){this.ya=k.ya;this.y=k.y;this.corte=1},
  sigue(k,T,dt,at=0){const port=angulo(),vel=Math.hypot(k.vx,k.vz),vd=vel>3&&k.v>0?Math.atan2(k.vx,k.vz):k.ya,q=k.golpe>0?this.ya:k.ya+wrapA(vd-k.ya)*(k.der?.62:.35);if(this.corte)this.ya=q;this.ya+=wrapA(q-this.ya)*Math.min(1,dt*(k.vuela?3.4:6.8));
    const D=(port?5.3:4.35)+(k.vuela?2.4:0)+(k.tur>0?.25:0),H=(port?2.35:1.82)+(k.vuela?.7:0),yk=k.y;this.y=this.corte?yk:this.y+(yk-this.y)*Math.min(1,dt*(k.suelo||k.vuela?9:3.5));
    const a=this.ya+(at?Math.PI:0),sx=Math.sin(a),cz=Math.cos(a);let x=k.x-sx*D,z=k.z-cz*D;const c=this.cub;if(this.corte||dist2(c.x,c.z,x,z)>9)c.i=k.i;c.x=x;c.z=z;const u=ubica(T,c),li=-u.l+.12,ld=u.r-.12;let e=0;if(c.d<li)e=c.d-li;else if(c.d>ld)e=c.d-ld;if(!k.vuela&&!T.v[c.i]){x-=-u.tz*e;z-=u.tx*e}
    let y=this.y+H;const g=T.v[c.i]?-99:groundY(c.era||k.era,x,z,this.y+1.2,.6);y=Math.max(y,g+.75);if(!k.suelo&&!k.vuela)y=Math.max(y,k.y+.9);
    this.sac=Math.max(0,this.sac-dt*2.8);const s=this.sac*.12;cam.position.set(x+RN(s),y+RN(s),z);const h=port?.95:.92,f=at?-2:2.4;cam.lookAt(k.x+sx*f,this.y+(k.vuela?-.2:h)+(k.y-this.y)*.35,k.z+cz*f);if(k.vuela)cam.rotateZ(-k.gir*.10);
    const F=(port?82:62)+(k.tur>0?11:0)+clamp(k.v/24,0,1.2)*5;this.fov+=(F-this.fov)*(this.corte?1:Math.min(1,dt*4.5));this.pon(this.fov);this.corte=0},
  pon(f){if(Math.abs(cam.fov-f)>.04){cam.fov=f;cam.updateProjectionMatrix()}},
  /* planos de presentación: barridos por el circuito a la altura de un balcón */
  presenta(T,t,dur){const n=3,q=Math.min(n-1,Math.floor(t/dur*n)),u=t/dur*n-q,base=[T.sal+T.N*.34,T.sal+T.N*.70,T.sal-13][q];let s=(base+u*(q===2?9:17))%T.N;let i=Math.floor(s+T.N)%T.N;while(T.v[i])i=(i+1)%T.N;const f=s-Math.floor(s),j=(i+1)%T.N,al=[4.6,5.4,3.4][q]-(q===2?u*1.0:0),d=[-.55,.55,0][q];const x=lerp(T.x[i],T.x[j],f)-T.tz[i]*(d<0?T.l[i]*d:T.r[i]*d),z=lerp(T.z[i],T.z[j],f)+T.tx[i]*(d<0?T.l[i]*d:T.r[i]*d),y=lerp(T.y[i],T.y[j],f)+al,m=(i+11)%T.N;const yy=this.corteP!==q?y:this.py+(y-this.py)*.1;this.corteP=q;this.py=yy;this.era=T.e[i];cam.position.set(x,yy,z);const L=V3(T.x[m],T.y[m]+1.6,T.z[m]);if(this.lp&&this.lq===q)L.lerpVectors(this.lp,L,.08);this.lp=L;this.lq=q;cam.lookAt(L);this.pon(angulo()?74:56)},
  /* tras la meta gira alrededor de quien juega */
  meta(k,T,t){const a=k.ya+Math.PI*.86+Math.sin(t*.35)*.55,R=angulo()?5.2:4.2;let x=k.x-Math.sin(a)*R,z=k.z-Math.cos(a)*R;const c=this.cub;c.i=k.i;c.x=x;c.z=z;const u=ubica(T,c);const e=c.d<-u.l+.2?c.d+u.l-.2:c.d>u.r-.2?c.d-u.r+.2:0;if(!T.v[k.i]){x+=u.tz*e;z-=u.tx*e}cam.position.set(x,Math.max(k.y+1.25,groundY(k.era,x,z,k.y+1,.5)+.6),z);cam.lookAt(k.x,k.y+.75,k.z);this.pon(angulo()?66:52);this.era=k.era},
  /* en el menú: carrera de fondo vista desde la calle y desde los karts */
  demo(T,dt){this.t-=dt;if(this.t<=0||!this.dk){this.t=6.5;this.dm=((this.dm||0)+1)%3;this.dk=CAR.orden[(Math.random()*3)|0];this.corte=1;if(this.dm===2){let i=(this.dk.i+26)%T.N;while(T.v[i])i=(i+1)%T.N;const s=T.rad[i]<60?-Math.sign(T.kg[i]):1,w=s<0?T.l[i]:T.r[i],p=enT(T,i,s*(w-.5));this.fx=[p[0],sueloT(T,i,s*(w-.5),0)[1]+1.5,p[1],T.e[i]]}}
    const k=this.dk;if(this.dm===2){cam.position.set(this.fx[0],this.fx[1],this.fx[2]);const b=k.i>0?k:k;cam.lookAt(b.x,b.y+.6,b.z);this.pon(clamp(1500/Math.max(12,dist2(b.x,b.z,this.fx[0],this.fx[2])*1.1+14),24,58));this.era=this.fx[3];if(this.t<4&&dist2(b.x,b.z,this.fx[0],this.fx[2])>70)this.t=0}else{this.sigue(k,T,dt,this.dm===1?1:0);this.era=k.era}}};
/* cambio de siglo al cruzar el arco: la otra ciudad se abre desde el kart como una onda */
const SIGLO={e:1,r:0,on:false,pon(e){this.on=false;this.e=e;eraNow(e);document.body.classList.toggle('ayer',e===2)},
  cruza(e,x,y,z){if(e===this.e)return;this.e=e;document.body.classList.toggle('ayer',e===2);AU.sfx('time');const f=$('flash');f.className='';void f.offsetWidth;f.className='on';if(QL.lv<2){eraNow(e);return}this.on=true;this.r=1;eraG[1].visible=eraG[2].visible=true;UN.uIn.value=e;UN.uC.value.set(x,y,z);UN.uRing.value=1;VEG.era=-1;UN.uR.value=1},
  paso(dt){if(!this.on)return;this.r+=dt*(60+this.r*4.2);UN.uR.value=this.r;UN.uRing.value=clamp(1.2-this.r/240,0,1);if(this.r>520){this.on=false;eraNow(this.e)}}};
/* todo lo que se mueve en la carrera, dibujado para la época que se está viendo */
function pintaKarts(dt,era){karIni();const yo=CAR.yo;for(const k of CAR.K){if(k.fuera||k.era!==era&&!SIGLO.on)continue;const g=k.golpe>0?(1-k.golpe/1.15)*TAU*2*k.golpeG:0;k.vd=(k.vd||0)+((k.der?-k.der*.34:0)-(k.vd||0))*Math.min(1,dt*9);const d=dist2(k.x,k.z,cam.position.x,cam.position.z);if(d>260)continue;const parp=k.inv>0&&k.golpe<=0&&k.inv<1.4&&UN.uT.value*12%1<.35;
    const o={x:k.x,y:k.y,z:k.z,ya:k.ya+k.vd+g,pi:k.pi,ro:k.ro,sq:k.sq,tipo:k.tipo,pil:k.pil,col:k.col,giro:k.gir+(k.der?-k.der*.4:0),rod:k.rod,era:k.era,luz:parp?.7:k.tur>0?.12:0,arco:0,pose:k.fin&&k.pos<=3||k.fiesta?7:6,ph:k.ph,toro:k.toro>0};karPinta(o);if(d<90)estela(k,dt,true)}
  karFin();pintaObjetos(era,CAMK.atras?null:yo)}
