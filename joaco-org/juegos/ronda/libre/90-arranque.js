/* ───────── arranque y bucle del mundo abierto ───────── */
/* las calles por las que se circula quedan despejadas de farolas, bancos y árboles */
function despeja(){const H=new Map,C=8;for(const e of[1,2])for(const[,,p]of grafo(e).L)for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],m=5;for(let x=Math.floor((Math.min(a[0],b[0])-m)/C);x<=Math.floor((Math.max(a[0],b[0])+m)/C);x++)for(let z=Math.floor((Math.min(a[1],b[1])-m)/C);z<=Math.floor((Math.max(a[1],b[1])+m)/C);z++){const k=e+'|'+x+'|'+z;let l=H.get(k);if(!l)H.set(k,l=[]);l.push([a,b])}}
  const F=FILA,fila=(x,z,m)=>{const X=x+OX-F.x,Y=z+OZ-F.y;return X>-3-m&&X<F.p*5.6+3+m&&Y>-4-m&&Y<4+m};
  DESPEJA=(e,x,z,m=5)=>{const r=m>6?4.4:m>5?2.85:2.6;if(e<2&&fila(x,z,m>6?2:1))return true;for(const q of e?[e]:[1,2]){const l=H.get(q+'|'+Math.floor(x/C)+'|'+Math.floor(z/C));if(l)for(const[a,b]of l)if(segD(x,z,a[0],a[1],b[0],b[1])<r*r)return true}return false}}
/* mientras carga: las calles se van trazando en blanco sobre azul */
TRAZO.draw=f=>{const c=$('trazo'),d=Math.min(2,devicePixelRatio||1),w=c.clientWidth*d,h=c.clientHeight*d;if(!w)return;if(c.width!==w||c.height!==h){c.width=w;c.height=h}const g=c.getContext('2d'),s=Math.max(w/1500,h/1420);g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b4fa0';g.fillRect(0,0,w,h);g.setTransform(s,0,0,s,w/2-60*s,h/2+330*s);g.lineJoin=g.lineCap='round';const L=DATA.graphA,n=Math.floor(L.length*f),q=TER.river||DATA.height.river.map(p=>[p[0]-OX,p[1]-OZ]);g.strokeStyle='#5fa8e8';g.lineWidth=13;g.beginPath();pth(g,q.slice(0,Math.max(2,Math.floor(q.length*Math.min(1,f*1.5)))),0);g.stroke();
  for(const[a,b]of[['#fff',8.500],['#0b4fa0',1.200]]){g.strokeStyle=a;g.lineWidth=b;if(b<2)g.setLineDash([7,7]);g.beginPath();for(let i=0;i<n;i++)pth(g,L[(i*61)%L.length][2],0);g.stroke();g.setLineDash([])}if(f>.8){g.strokeStyle='#ffcf1a';g.lineWidth=11;g.beginPath();g.moveTo(-30,1);g.lineTo(24,-4);g.stroke()}};
/* lo que piden los controles del paseo (15-play) */
const Game={on:false,near:null,
  action(){if(this.near&&this.near.enc){this.near.f();return}if(YO){if(PL.mode==='ride')baja();else YO.baja=1;return}if(PL.mode==='ride'){apea();return}if(this.near){this.near.f();return}for(const L of RUEDAN)for(const c of L)if(L!==COC&&c.era===PL.era){const[l,f]=enCoche(c,PL.x,PL.z),T=cara(c);if(Math.abs(l)<T.an+1.6&&Math.abs(f)<T.L/2+1.4){AU.sfx('no');UI.toast('Este tiene dueño','Busca uno con la llave encima.',2800);return}}},
  timeJump(){viaja()},
  /* bocina; a pie, un silbido que trae al caballo más cercano */
  callHorse(){const p=PL;if(UI.modal||!this.on)return;if(p.mode==='coche'){const c=YO;ENC.pito();if(AVS[p.av].tabu&&Math.random()<.5)setTimeout(()=>RUI.guau(p,2),260);if(c.tipo===5&&c.era===1){c.sirena=c.sirena>0?0:9;if(c.sirena)AVI('pito',c)}else AVI('pito',c);return}if(p.mode!=='pie'||!p.on||insideSolid(p.era,p.x,p.z,p.y))return;let h=null,d=1e9;for(const q of SUEL){const e=dist2(q.x,q.z,p.x,p.z)+(q.era===p.era?0:4000);if(e<d){d=e;h=q}}const s=freeSpot(p.era,p.x+Math.sin(CAM.yaw)*4,p.z+Math.cos(CAM.yaw)*4,p.y,14);if(!h||!s)return;h.era=p.era;h.x=s[0];h.z=s[1];h.y=hAt(s[0],s[1]);h.ya=CAM.yaw+1.57;AU.sfx('neigh');UI.toast('Aquí tienes tu caballo','',2600)},
  fall(){PL.busy=1.2;velo(()=>{const s=PL.safe;if(YO)baja();if(PL.mode==='ride')apea();if(s[3]!==PL.era){PL.era=s[3];SIGLO.pon(PL.era)}placeSafe(s[0],s[2],s[1]+.05);UI.toast('Menudo susto','Vuelves donde pisabas firme.')})},landed(){}};
/* caballos sueltos, que no son de ningún carro */
let SUEL=[];
function monta(h){const p=PL;p.mode='ride';p.horse=h;h.rid=true;p.x=h.x;p.z=h.z;p.y=h.y;p.ya=h.ya;p.vx=p.vz=0;AU.sfx('neigh');UI.estado()}
function apea(){const p=PL,h=p.horse;p.mode='pie';p.horse=null;if(h){h.rid=false;h.era=p.era;h.x=p.x;h.z=p.z;h.y=p.y}const s=freeSpot(p.era,p.x+Math.cos(p.ya)*1.3,p.z-Math.sin(p.ya)*1.3,p.y,6);if(s){p.x=s[0];p.z=s[1]}UI.estado()}
/* qué hay a mano para subirse, a menos de 2,5 m */
function mira(){const p=PL;let b=null,m=2.5;if(p.mode==='pie'&&p.on){for(const c of COC){if(c.era!==p.era||Math.abs(c.y-p.y)>2)continue;const[l,f]=enCoche(c,p.x,p.z),T=cara(c),d=Math.hypot(Math.max(0,Math.abs(l)-T.an),Math.max(0,Math.abs(f)-T.L/2));if(d<m){m=d;b={lab:'Subir '+T.su,f:()=>sube(c)}}}for(const h of SUEL){if(h.era!==p.era||Math.abs(h.y-p.y)>2)continue;const d=dist2(h.x,h.z,p.x,p.z)-1;if(d<m){m=d;b={lab:'Subir a caballo',f:()=>monta(h)}}}}
  else if(YO&&p.mode==='coche'&&Math.abs(YO.v)<.5)b={lab:'Bajar',f:()=>baja()};Game.near=ENC.mano(p)||TALLER.mano(p)||b}
/* ───── lo que pasa en la calle: sonido, chispas y sacudidas ───── */
const vibra=(ms,f)=>{try{if(IN.touch&&navigator.vibrate)navigator.vibrate(ms);if(IN.pad)for(const g of navigator.getGamepads())if(g&&g.vibrationActuator){g.vibrationActuator.playEffect('dual-rumble',{duration:ms*1.6,strongMagnitude:f,weakMagnitude:f*.6});break}}catch(_){}};
AVI=(q,k,a)=>{if(Game.on)RUI.ev(q,k,a);if(q==='uy'&&k.sal&&k.sal.c===YO&&YO)MUN.susto();const yo=k===YO,c=dist2(k.x,k.z,cam.position.x,cam.position.z)<60;if(q==='golpe'){if(c){const T=cara(k),x=k.x+(k.gx||0)*T.rc*1.1,z=k.z+(k.gz||0)*T.rc*1.1;estallido(x,k.y+.55,z,['#ffd9a0','#ffcf1a'],Math.min(12,3+a|0),3.4,.10);if(a>5)for(let i=0;i<5;i++)CHI.echa(x,k.y+.9,z,RN(2),1.6+Math.random()*2,RN(2),'#fff3b0',.20,.8,2)}if(yo){CAM.shake=Math.min(1.6,a*.12);vibra(40+a*6,Math.min(1,a*.08));ENC.golpe(a)}}
  else if(q==='cae'&&c){for(let i=0;i<7;i++)CHI.echa(k.x+RN(1),k.y+.1,k.z+RN(1),RN(2.6),.8,RN(2.6),'#d6cbb8',.55,.55,1);if(yo)CAM.shake=Math.min(1,a*.08)}
  else if(q==='plof'&&c)estallido(k.x,k.y+1,k.z,['#ffffff','#ffcf1a','#7fc4ff'],9,3,.12,2);else if(q==='agua'&&c)estallido(k.x,k.y+.4,k.z,'#dff1ff',16,4.5,.20);else if(q==='uy'&&c)estallido(k.x,k.y+1.9,k.z,['#ffffff','#ffcf1a'],4,1.6,.09,2)};
/* polvo de las ruedas al derrapar o en tierra */
function polvo(c,dt){const v=Math.abs(c.v);if(!c.suelo||v<3)return;const T=cara(c),s=Math.sin(c.ya),k=Math.cos(c.ya),z=T.ej[1],tr=(l)=>[c.x+k*l+s*z,c.z-s*l+k*z];if(c.der>2.4&&Math.random()<dt*46){const p=tr(RN(T.an*.8));CHI.echa(p[0],c.y+.12,p[1],RN(.8),.7,RN(.8),c.era===2?'#cbb48c':'#dcd8d0',.55,.7,1)}else if(v>6&&Math.random()<dt*14){const g=groundAt(c.era,c.x,c.z);if(!_gs&&g[0]<.35&&g[1]<.35||c.era===2&&g[0]<.7){const p=tr(RN(T.an*.8));CHI.echa(p[0],c.y+.12,p[1],c.vx*.2+RN(.6),.9,c.vz*.2+RN(.6),'#cdb58a',.60,.8,1)}}}
/* ───── dibujo: todo lo que rueda, con su gente ───── */
const _dv=V3(),_fv=V3();
function pintaCalle(dt){cochesIni();const cp=cam.position,d=cam.getWorldDirection(_dv),W=UN.uT.value;TRA.vistos=0;
  for(const L of RUEDAN)for(const c of L){const yo=c===YO,V=VEH[c.tipo],past=c.era===2,h=c.h,dx=c.x-cp.x,dy=c.y+.8-cp.y,dz=c.z-cp.z,D=Math.hypot(dx,dy,dz),era=SIGLO.on?(dist2(c.x,c.z,UN.uC.value.x,UN.uC.value.z)<SIGLO.r?SIGLO.e:3-SIGLO.e):SIGLO.e,ve=c.era===era&&D<(QL.lv===1?110:170);
    if(past){if(V.past==='caballo'){if(!yo&&!c.tr){h.x=c.x;h.y=c.y;h.z=c.z;h.ya=c.ya;h.rid=false;h.era=ve?2:-9}else if(c.tr){h.x=c.x;h.y=c.y;h.z=c.z;h.ya=c.ya;h.ph=c.rod*1.15;h.g=clamp(Math.abs(c.v)/3.2,0,1.6);h.rid=ve;h.era=ve?2:-9}}
      else{const T=cara(c),s=Math.sin(c.ya),k=Math.cos(c.ya),v=Math.abs(c.v);h.x=c.x+s*T.cz;h.z=c.z+k*T.cz;h.ya=c.ya;h.y=ve&&D<90?groundY(2,h.x,h.z,c.y+.5,.7):c.y;h.ph=c.rod*1.05;h.g=v<.15?0:v<5?Math.min(1,.3+v*.16):1+clamp((v-5)/7,0,.8);h.rid=ve;h.era=ve?2:-9}}else if(h.era>0){h.era=-9;h.rid=false}
    if(!ve||D>14&&(dx*d.x+dy*d.y+dz*d.z)/D<.42)continue;TRA.vistos++;if(L===COC)c.luz=yo?c.luz&15:c.luz|16;
    if(V.past!=='caballo'||!past){const T=cara(c),abi=past||T.pose===3,B=pintaCoche(c,D<48);if(yo){if(PL.mode==='coche'){const a=AVS[PL.av],w=past?a.past:a.now,M=PM[w[0]];sienta(M,0,B,T.as,a.s||1,T.pose,c.gir,w[1]);M.m.count=1;M.m.instanceMatrix.needsUpdate=true;M.po.needsUpdate=M.c1.needsUpdate=M.c2.needsUpdate=true;TABU.sube(B,T,c);ENC.dentro(B,T,c)}}else if((c.tr||c.mu)&&(abi||D<48)){const N=NPC[c.era],q=c.tipo===5&&!past?AGENTE[c.quien&1]:N.arr[c.quien%N.arr.length],M=N.mesh[q.k],i=M.m.count;sienta(M,i,B,abi?T.as:[T.as[0],T.as[1]-.11,T.as[2]],1,T.pose,c.gir,q.col);if(i<M.n)M.m.count++}}
    else if(c.tr&&D<90){const N=NPC[2],q=N.arr[c.quien%N.arr.length],M=N.mesh[q.k],i=M.m.count;if(i<M.n){put(M,i,c.x,c.y+.68,c.z,c.ya,1,0,0,3,0,q.col);M.m.count++}}
    if(L===COC&&!yo&&D<62){const T=cara(c),e=1.15*Math.min(1,(62-D)/8);_ke.set(0,W*1.6+c.ph,0);_km2.compose(_kv.set(c.x,c.y+T.al+.62+Math.sin(W*2.2+c.ph)*.09,c.z),_kq2.setFromEuler(_ke),_ks.setScalar(e));_mete(CM.ll,_km2,0,0,0,0)}}
  cochesFin()}
/* ───── portada: la fila de vehículos y quien vaya a conducir ───── */
const PORT={t:0,yaw:0,pon(){const F=FILA;PL.era=1;PL.mode='pie';PL.hide=false;PL.on=true;PL.x=F.x+F.p*2.9-OX;PL.z=F.y+5.4-OZ;PL.y=groundY(1,PL.x,PL.z,hAt(PL.x,PL.z)+2,1);PL.ya=0;PL.g=0;PL.vx=PL.vz=0},
  /* deja hueco a la señal */
  encuadra(){const w=innerWidth,h=innerHeight,on=(!Game.on||UI.modal&&UI.p==='garaje')&&!$('menu').hidden,k=on?w+'x'+h:'';if(this.k===k)return;this.k=k;if(!on){cam.clearViewOffset();cam.updateProjectionMatrix();return}const r=$('menu').firstElementChild.getBoundingClientRect();if(w<h)cam.setViewOffset(w,h,0,(h-r.top)*.5,w,h);else cam.setViewOffset(w,h,-(r.right)*.46,0,w,h);cam.updateProjectionMatrix()},
  camara(dt){this.t+=dt;const F=FILA,port=innerWidth<innerHeight,a=Math.sin(this.t*.10)*.30+.10,R=port?17.5:14.5,x=F.x+F.p*2.9-OX,z=F.y+1.5-OZ;let y=hAt(x,z);cam.position.set(x+Math.sin(a)*R,y+2.7+Math.sin(this.t*.13)*.3,z+Math.cos(a)*R);cam.lookAt(x,y+1.0,z);const f=port?62:46;if(cam.fov!==f){cam.fov=f;cam.updateProjectionMatrix()}this.encuadra()}};
function entra(){if(Game.on)return UI.cierra();AU.unlock();aplica();Game.on=true;UI.cierra();PORT.encuadra();PL.ya=Math.PI;CAM.yaw=Math.PI;CAM.pit=.16;CAM.man=1.2;CAM.px=PL.x;CAM.py=PL.y+1.5;CAM.pz=PL.z;CAM.d=4.4;PL.safe=[PL.x,PL.y,PL.z,1];PL.wave=0;UI.estado();if(!AJ.vis.hola){AJ.vis.hola=1;guarda();UI.toast('Elige uno','Los que llevan una llave encima se pueden coger. Las flechas llevan al primer encargo.',7000)}if(!ENC.hechos())ENC.llevame(ENCARGOS[0])}
/* ───── un paso del mundo ───── */
function mundoPaso(dt){const p=PL,c=YO;TRA.avisa();
  if(p.mode==='coche'&&c){if(p.busy>0)p.busy-=dt;const m=leeCoche(dt);if(IN.time){IN.time=0;Game.timeJump()}if(IN.act){IN.act=0;if(p.busy<=0)Game.action()}if(YO!==c||p.mode!=='coche')return;if(c.baja){m.a=m.f=0;m.h=1;if(Math.abs(c.v)<1.5){baja();return}}
    const n=dt>.024?2:1;for(let i=0;i<n;i++)conduce(c,dt/n,m);atasco(c,dt,m);PIE.a=m.a;p.x=c.x;p.y=c.y;p.z=c.z;p.ya=c.ya;p.vx=c.vx;p.vz=c.vz;p.era=c.era;p.on=c.suelo;p.air0=c.y;polvo(c,dt)}
  else{ // a pie o a caballo; con el pedal pulsado al cambiar de siglo, el caballo sigue galopando
    const g=p.mode==='ride'&&(PIE.gas||PIE.fre)&&!IN.ty;if(g)IN.ty=PIE.gas?-1:1;stepPlayer(dt);if(g)IN.ty=0;PIE.a=0;if(YO&&p.mode==='ride'){YO.x=p.x;YO.y=p.y;YO.z=p.z;YO.ya=p.ya;YO.v=0;YO.era=p.era}
    if(p.mode==='pie'){for(const L of RUEDAN)for(const q of L)if(q.era===p.era)fueraDe(q,p,.34)}}
  // vehículos: el tuyo, los empujados y los que circulan
  for(const q of COC)if(q!==c&&(Math.abs(q.vx)+Math.abs(q.vz)>.04||!q.suelo||q.aboT>0||q.abo>0||Math.abs(q.sq)>.004||Math.abs(q.sqv)>.02)&&!caballo(q))conduce(q,dt,{g:0,a:0,f:0,h:1});
  TRA.paso(dt,p);MUN.paso(dt);if(UI.modal)return;if(YO){if(p.mode==='coche'){for(const L of RUEDAN)for(const q of L)if(q!==YO){const f=chocan(YO,q);if(f>3)MUN.choque(q,f)}}else for(const L of RUEDAN)for(const q of L)if(q!==YO&&q.era===p.era)fueraDe(q,p,.7)}else if(p.mode==='ride')for(const L of RUEDAN)for(const q of L)if(q.era===p.era)fueraDe(q,p,.7);
  for(const q of COC)if(q!==YO&&Math.abs(q.vx)+Math.abs(q.vz)>.3)for(const o of COC)if(o!==q&&o!==YO&&o.era===q.era&&dist2(o.x,o.z,q.x,q.z)<7)chocan(q,o);
  TABU.paso(dt);ENC.paso(dt);MON.paso(dt);TALLER.paso();mira()}
function tick(dt,ms=16,draw=true){QL.tick(ms);UN.uT.value+=dt;const pausa=Game.on&&UI.modal;let fx,fy,fz;
  if(!pausa){SIGLO.paso(dt);CHI.paso(dt);if(Game.on)DIA.paso(dt)}else readInput();
  if(Game.on){if(!pausa)mundoPaso(dt);if(pausa&&UI.p==='garaje')TALLER.camara(dt);else if(PL.mode==='coche'&&YO)camCoche(pausa?0:dt,YO);else CAM.update(pausa?1e-4:dt);if(FOTO.k>0)FOTO.camara();fx=PL.x;fy=PL.y;fz=PL.z}
  else{readInput();TRA.avisa();TRA.paso(dt,PL);TABU.paso(dt);PORT.camara(dt);fx=PL.x;fy=PL.y;fz=PL.z;sunOccStep(8)}
  const era=PL.era,q=pausa?0:dt;updateNPC(q,PL,era);drawPlayer(q);bichosIni();pintaCalle(q);if(PL.mode==='ride')TABU.grupa(PL);else TABU.pinta();SEN.ini2();ARCO.ini2();ENC.pinta(q);MUN.pinta();MON.pinta();DEST.paso(q);SEN.fin();ARCO.fin();bichosFin();updateHorses(q,PL,era);
  const cp=cam.position,L=QL.lv,ev=SIGLO.on?0:SIGLO.e;if(VEG.era!==ev||dist2(VEG.last.x,VEG.last.z,cp.x,cp.z)>(L===3?11:16)){VEG.last.set(1e9,0,0);updateVeg(cp,ev,false,QL.hi*.85,QL.far*.85)}FARO.paso();updateLamps(PL,era);updateLOD(cp,L===1?.4:L===2?.7:1.1);updateGrass(_fv.set(PL.x,PL.y,PL.z),era,Game.on&&L>1&&PL.mode!=='coche');
  for(const e of[1,2])for(const m of eraG[e].children)if(m.userData.m==='iron'||m.userData.m==='reja'){const s=m.geometry.boundingSphere;m.visible=dist2(s.center.x,s.center.z,cp.x,cp.z)-s.radius<(L===1?55:L===2?85:130)}
  const d=cam.getWorldDirection(_dv),e=QL.ext*(PL.mode==='coche'?.95:.85);sunFollow(_fv.set(fx+d.x*e*.5,fy,fz+d.z*e*.5),e,SKY.sun.shadow.mapSize.x);
  // al volante, la guitarra va más viva
  if(Game.on)AU.amb(dt,PL.mode==='coche'?Object.assign(AIRE,{era:PL.era,x:PL.x,y:PL.y,z:PL.z,mode:'ride',wa:PL.wa}):PL,UN.uNight.value);RAD.paso();RUI.paso(dt,PIE.m,pausa||!Game.on);
  if(Game.on){UI.hud(dt);if(!pausa&&++PLANO.n%2===0)PLANO.pinta()}if(draw){POST.render();FOTO.revela()}}
const AIRE={};PLANO.n=0;setInterval(()=>{if(TER.river&&Game.on)PL.wa=waterAt(PL.x,PL.z)},700);
let last=0;function frame(t){requestAnimationFrame(frame);if(document.hidden)return;const ms=t-last;last=t;tick(Math.min(.05,ms/1000||.016),ms)}
async function boot(){carga();FOTO.carga();const go=avance;despeja();await mundo(go);await go(.94,'Repartiendo las llaves');buildNPC(scene);buildHorses(scene,44);SUEL=HORSE.list.slice();buildPlayer(scene);preparaCoches(scene);preparaBichos(scene);CHI.ini(scene);flushBatches(scene);
  SKY.sun.shadow.bias=-.0005;SKY.sun.shadow.normalBias=.42;SKY.sun.shadow.radius=1.4;DIA.pon(DIA.FIJA[AJ.dia]||10.4);FARO.ini();POST.init();red(1);red(2);aparca();SEN.ini(scene);ESTELA.ini(scene);DIANA.ini(scene);ARCO.ini(scene);MON.ini(scene);TALLER.ini(scene);ENC.ini();initInput();IN.touch&&document.body.classList.add('tactil');QL.puntos=[CHI.m];QL.al=()=>{PORT.k=null;PORT.encuadra()};QL.set(AJ.cal);addEventListener('resize',()=>QL.size());aplica();colorPropio();
  SIGLO.pon(1);PORT.pon();for(let i=0;i<10;i++)TRA.nuevo(1,PL.x,PL.z,1);UI.ini();$('gl').addEventListener('webglcontextlost',e=>{e.preventDefault();Game.on=false;const q=$('carga');q.hidden=false;q.style.opacity=1;$('quehace').textContent='El navegador ha cerrado la vista 3D. Recarga la página.'});
  await go(1,'Listo');UI.ve('portada');frame(performance.now());$('carga').style.transition='opacity .5s';$('carga').style.opacity=0;setTimeout(()=>{$('carga').hidden=true},520);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(AU.cx)AU.cx.suspend();if(Game.on&&!UI.modal)UI.ve('pausa')}else if(AU.cx)AU.cx.resume()});window.READY=true}
boot().catch(e=>{console.error(e);const q=$('quehace');if(q)q.textContent='No se ha podido abrir el 3D en este navegador. Prueba con otro o actualízalo.'});
