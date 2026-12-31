/* ───────── arranque y bucle del juego de karts ───────── */
/* lo que pasa en la carrera llega aquí y se reparte: sonido, chispas, marcador y sala */
const avisos=(q,k,a,b)=>{const yo=k&&k===CAR.yo,viva=CAR.est!=='tabla'&&CAR.est!=='menu'&&CAR.modo!=='demo';if(viva){try{SON.ev(q,k,a,b)}catch(_){}RED.ev(q,k,a,b)}const c=k&&k.x!==undefined&&dist2(k.x,k.z,cam.position.x,cam.position.z)<60;
  if(q==='luz')PAN.luces(k);else if(q==='ya'){PAN.luces(0);setTimeout(()=>PAN.luces(null),1100);PAN.mensaje('¡Ya!','',800);CAMK.sac=.3}
  else if(q==='vuelta'&&yo&&viva){if(a===CAR.vueltas-1)PAN.mensaje('Última vuelta',reloj(b),2200,'ult');else if(a<CAR.vueltas)PAN.mensaje('Vuelta '+(a+1),reloj(b))}
  else if(q==='meta'&&yo&&viva){FAN.acaba(k);CAR.est='meta';CAR.tM=0;PAN.mensaje(CAR.modo==='crono'?reloj(k.fin):k.pos===1?'¡Primer puesto!':k.pos+'.º puesto','',3400,'ult');confeti(k,k.pos<=3?90:30)}
  else if(q==='golpe'){if(c)estallido(k.x,k.y+.6,k.z,['#ffd23c','#ff8a3c'],10,4);if(yo){CAMK.sac=1.4;vibra(120,.9);if(b)PAN.mensaje({naranja:'¡Naranjazo!',aceite:'¡Aceite!',vencejo:'¡Te ha cazado un vencejo!',embestida:'¡Embestida!'}[a]||'¡Ay!','',1100)}}
  else if(q==='muro'){if(c){const s=k.ladoM||1;for(let i=0;i<5;i++)CHI.echa(k.x-Math.cos(k.ya)*s*.6,k.y+.3,k.z+Math.sin(k.ya)*s*.6,RN(3),2+Math.random()*2,RN(3),'#ffd9a0',.09,.3,0)}if(yo){CAMK.sac=Math.min(1,a*.06);vibra(30,.35)}}
  else if(q==='choque'){if(c)estallido(k.x,k.y+.4,k.z,'#ffe6b0',5,3,.09);if(yo){CAMK.sac=.35;vibra(25,.3)}}
  else if(q==='moneda'&&c)estallido(a.p[0],a.p[1]+.6,a.p[2],'#ffd75a',yo?7:3,2.6,.09);
  else if(q==='farol'&&c){estallido(a.p[0],a.p[1]+.9,a.p[2],k.era===2?['#1f7f86','#f6d05a']:['#d3202f','#fff8ea'],14,4.5,.15,2)}
  else if(q==='cae'&&c&&a>3)for(let i=0;i<6;i++)CHI.echa(k.x+RN(.6),k.y+.1,k.z+RN(.6),RN(2.4),.8,RN(2.4),'#d6cbb8',.45,.5,1);
  else if(q==='salto'&&c){estallido(k.x,k.y+.8,k.z,['#f6d05a','#1f8a74'],16,5)}
  else if(q==='alas'&&yo)PAN.mensaje('¡A volar!','Alas de Ibn Firnás',1800);
  else if(q==='fuera'&&k&&k.x!==undefined&&c)estallido(k.x,k.y+.4,k.z,k.t==='naranja'?'#f28a1c':k.t==='vencejo'?'#8a8494':'#b98a1e',9,3.6,.12);
  else if(q==='nube'&&yo)PAN.mensaje('¡Levante!','Polvo en los ojos',1200);
  else if(q==='usa'&&yo&&a==='levante')PAN.mensaje('¡Levante!','',900)};
const vibra=(ms,f)=>{try{if(MD.tac&&navigator.vibrate)navigator.vibrate(ms);const p=MD.pad&&MD.mandoFisico();if(p&&p.vibrationActuator)p.vibrationActuator.playEffect('dual-rumble',{duration:ms*1.6,strongMagnitude:f,weakMagnitude:f*.6})}catch(_){}};
const confeti=(k,n)=>{const C=['#d3202f','#f6dd3f','#fffdf7','#1c8a4b','#2a6fb0','#d9608a'];for(let i=0;i<n;i++)CHI.echa(k.x+RN(3.4),k.y+3+Math.random()*2.6,k.z+RN(3.4),k.vx*.5+RN(1.6),RN(1),k.vz*.5+RN(1.6),C[i%6],.13,2.4+Math.random(),2)};
/* carrera de fondo para el menú */
function demoFondo(){const c=CIR[(AJ.visto||0)%CIR.length];AJ.visto=(AJ.visto||0)+1;guarda();EV=avisos;CAR.monta({cir:c.id,ritmo:1,modo:'demo',est:'corre',K:PIL.map((p,i)=>({nom:p.n,pil:i,tipo:(i*3+1)%4,col:i,bot:nuevoBot(.5+i%4*.15)}))});for(const k of CAR.K)k.tv=0;hora(c);CAMK.dk=null;CAMK.t=0;SIGLO.pon(CIRC.e[CIRC.sal])}
let HR=0;const hora=c=>{const h=c.h||17;if(HR!==h){HR=h;setHour(h,true)}};
/* ruedo de la Maestranza: escaparate de karts y podio */
const RUE={x:403-OX,z:1042-OZ,y:0};
const PODIO={g:null,L:[],monta(L){this.L=L;this.t=0;if(!this.g){const m=new Malla;for(const[x,h,k]of[[0,1.15,0],[-2.5,.75,1],[2.5,.45,2]]){m.caja(x,0,0,2.3,h,2.7,0,'tabla','#ffffff',{r:[0,0,.6,1],kt:'liso',ct:'#fbf6ea'});m.caja(x,h-.09,1.37,2.34,.09,.05,0,'liso','#f6dd3f')}const o=new THREE.Mesh(m.geo(),DEC.mat[1]);o.castShadow=o.receiveShadow=true;this.g=new THREE.Group;this.g.add(o);scene.add(this.g)}this.g.position.set(RUE.x,RUE.y,RUE.z);this.g.visible=true},
  pinta(dt){this.t+=dt;const H=[[0,1.15],[-2.5,.75],[2.5,.45]];this.L.forEach((k,i)=>karPinta({x:RUE.x+H[i][0],y:RUE.y+H[i][1],z:RUE.z,ya:-H[i][0]*.09,tipo:k.tipo,pil:k.pil,col:k.col,giro:0,rod:0,era:1,pose:7,ph:i*2.1}));this.c=(this.c||0)-dt;if(this.c<0){this.c=.07;const C=['#d3202f','#f6dd3f','#fffdf7','#1c8a4b','#2a6fb0','#d9608a'];CHI.echa(RUE.x+RN(6),RUE.y+7,RUE.z+RN(4),RN(1),0,RN(1),C[Math.random()*6|0],.14,4.6,2)}}};
/* deja hueco al panel del menú */
function encuadre(on){const w=innerWidth,h=innerHeight,k=on?(w<h?'v':'h')+w+h:'';if(encuadre.k===k)return;encuadre.k=k;if(!on){cam.clearViewOffset();cam.updateProjectionMatrix();return}const m=$('menu').getBoundingClientRect();if(w<h)cam.setViewOffset(w,h,0,m.height*.46,w,h);else cam.setViewOffset(w,h,-m.width*.48,0,w,h);cam.updateProjectionMatrix()}
let arr=0;
function tick(dt,ms=16,draw=true){QL.tick(ms);UN.uT.value+=dt;SIGLO.paso(dt);CHI.paso(dt);const menu=!$('menu').hidden,T=CIRC;let era=1,fx,fz,fy;CAMK.atras=0;
  if(PAN.garaje){MD.lee(dt);encuadre(menu);if(SIGLO.e!==1||SIGLO.on)SIGLO.pon(1);if(HR!==17.2){HR=17.2;setHour(17.2,true)}T.g.visible=false;arr+=dt;karIni();const p=PAN.garaje===2,port=innerWidth<innerHeight;if(p)PODIO.pinta(dt);else{if(PODIO.g)PODIO.g.visible=false;PAN.sal=(PAN.sal||0)-dt;const y=RUE.y+(PAN.br>0?Math.abs(Math.sin(PAN.br*9))*.16*PAN.br*2:0);if(PAN.br>0)PAN.br-=dt;const id=AJ.tipo+'|'+AJ.pil+'|'+AJ.col;if(PAN.ulG!==id){PAN.ulG=id;PAN.br=.5}karPinta({x:RUE.x,y,z:RUE.z,ya:arr*.55,tipo:AJ.tipo,pil:AJ.pil,col:AJ.col,giro:Math.sin(arr*.9)*.7,rod:arr*1.4,era:1,pose:6,ph:0})}karFin();for(const q of['nar','ven','ace','esc','ala','tor'])EFE[q].count=0;
      const a=p?Math.sin(arr*.18)*.35:.28,R=p?(port?12.5:9.6):(port?6.6:5.1);cam.position.set(RUE.x+Math.sin(a)*R,RUE.y+(p?2.5:1.5),RUE.z+Math.cos(a)*R);cam.lookAt(RUE.x,RUE.y+(p?1.25:.62),RUE.z);CAMK.pon(p?44:40);fx=RUE.x;fz=RUE.z;fy=RUE.y;DEC.mon.count=DEC.caj[1].count=DEC.caj[2].count=0;pintaPublico(T,fx,fz,0)}
  else{T.g.visible=true;if(PODIO.g)PODIO.g.visible=false;const k=CAR.yo,est=CAR.est;encuadre(menu);
    if(CAR.modo==='demo'||!k){MD.lee(dt);CAR.paso(dt);CAMK.demo(T,dt);era=CAMK.era;if(SIGLO.e!==era)SIGLO.pon(era);if(CAMK.dk){fx=CAMK.dk.x;fz=CAMK.dk.z;fy=CAMK.dk.y}}
    else{const c=MD.lee(dt,k,T);if(est==='presenta'){CAR.t+=dt;CAMK.presenta(T,CAR.t,PAN.dur);era=CAMK.era;if(SIGLO.e!==era)SIGLO.pon(era);if(CAR.t>PAN.dur||PAN.salta){PAN.salta=0;$('letrero').classList.remove('on');$('saltar').hidden=true;$('hud').classList.remove('pres');CAR.est='cuenta';CAR.luz=3.9;CAMK.pega(k);SIGLO.pon(k.era);PAN.luces(3.9);c.hp=false;c.ob=0}fx=cam.position.x;fz=cam.position.z;fy=cam.position.y-3}
      else{if(est!=='pausa'){CAR.paso(dt,c);RED.paso(dt);RED.espera(dt);FAN.paso(dt,k)}if(CAR.est==='meta'){CAR.tM+=dt;if(CAR.tM>3.6&&CAR.modo!=='sala'){CAR.acaba();PAN.tabla()}}if(k.era!==SIGLO.e)SIGLO.cruza(k.era,k.x,k.y,k.z);era=k.era;if(CAR.est==='tabla'||CAR.est==='meta'&&CAR.tM>1.1)CAMK.meta(k,T,CAR.t);else{CAMK.atras=MD.mira;CAMK.sigue(k,T,est==='pausa'?0:dt,MD.mira)}fx=k.x;fz=k.z;fy=k.y;PAN.marcador()}
      if(T.gArco)T.gArco.rotation.z=UN.uT.value*.12}
    pintaPremios(T,CAR.est==='pausa'?0:dt,cam.position.x,cam.position.z,era);pintaPublico(T,cam.position.x,cam.position.z,era);pintaKarts(CAR.est==='pausa'?0:dt,era);if(!menu&&++MINIK.n%2===0)MINIK.pinta();nombres(menu)}
  const cp=cam.position,L=QL.lv;if(VEG.era!==SIGLO.e||dist2(VEG.last.x,VEG.last.z,cp.x,cp.z)>(L===3?12:18)){VEG.last.set(1e9,0,0);updateVeg(cp,SIGLO.on?0:SIGLO.e,false,QL.hi*.8,QL.far*.85)}updateLamps(cp,era);updateLOD(cp,L===1?.4:L===2?.65:1.05);
  for(const e of[1,2])for(const m of eraG[e].children)if(m.userData.m==='iron'||m.userData.m==='reja'){const s=m.geometry.boundingSphere;m.visible=dist2(s.center.x,s.center.z,cp.x,cp.z)-s.radius<(L===1?55:L===2?90:130)}
  const d=cam.getWorldDirection(_dv),e=PAN.garaje?16:QL.ext*.72;sunFollow(_fv.set(fx+d.x*e*(PAN.garaje?0:.62),fy||0,fz+d.z*e*(PAN.garaje?0:.62)),e,SKY.sun.shadow.mapSize.x);
  SON.paso(dt,CAR.modo==='demo'||PAN.garaje?null:CAR.yo);const y=CAR.yo,ul=y&&CAR.est==='corre'&&y.vuelta>=CAR.vueltas-1;if(CAR.est!=='pausa')MUS.paso(menu&&PAN.garaje?1:SIGLO.e,(menu?100:112+CAR.ritmo.v*.6)*(ul?1.12:1));if(draw)POST.render()}
MINIK.n=0;const _dv=V3(),_fv=V3();
/* nombre encima de cada amigo de la sala */
const _nv=V3();function nombres(menu){const C=$('nombres'),L=CAR.modo==='sala'&&!menu?CAR.K.filter(k=>k.due&&k!==CAR.yo):[];while(C.children.length<L.length)C.append(document.createElement('span'));for(let i=0;i<C.children.length;i++){const e=C.children[i],k=L[i];if(!k||k.era!==SIGLO.e){e.style.opacity=0;continue}_nv.set(k.x,k.y+1.95,k.z);const d=_nv.distanceTo(cam.position);_nv.project(cam);if(_nv.z>1||d>75){e.style.opacity=0;continue}if(e.textContent!==k.nom)e.textContent=k.nom;e.style.opacity=clamp(1.5-d/55,0,1);e.style.transform=`translate(-50%,-100%) translate(${((_nv.x+1)/2*innerWidth).toFixed(1)}px,${((1-_nv.y)/2*innerHeight).toFixed(1)}px)`}}
let last=0;function frame(t){requestAnimationFrame(frame);if(document.hidden)return;const ms=t-last;last=t;tick(Math.min(.05,ms/1000||.016),ms)}
/* en segundo plano la sala sigue recibiendo: si no, los demás verían un kart parado */
async function boot(){carga();const go=avance;prepara();await mundo(go);await go(.94,'Colgando los farolillos');try{await Promise.race([Promise.all(["700 60px 'Reem Kufi'","700 60px 'Reem Kufi Ar'","700 40px 'Barlow Condensed'"].map(f=>document.fonts.load(f,'Rر'))),new Promise(r=>setTimeout(r,1500))])}catch(_){}flushBatches(scene);preparaDecorado(scene);preparaKarts(scene);preparaEfectos(scene);
  SKY.sun.shadow.bias=-.0005;SKY.sun.shadow.normalBias=.42;SKY.sun.shadow.radius=1.4;setHour(17.2,true);HR=17.2;POST.init();RUE.y=groundY(1,RUE.x,RUE.z,103,3);QL.puntos=[CHI.m];QL.al=()=>{encuadre.k=null;CAMK.corte=1};AU.mus=AJ.mus;AU.fx=AJ.fx;QL.set(AJ.cal);addEventListener('resize',()=>QL.size());
  EV=avisos;await go(.98,'Pintando la parrilla');demoFondo();colorPropio();MD.ini();PAN.ini();RED.ini();
  $('gl').addEventListener('webglcontextlost',e=>{e.preventDefault();CAR.est='menu';const q=$('carga');q.hidden=false;q.style.opacity=1;$('quehace').textContent='El navegador ha cerrado la vista 3D. Recarga la página.'});
  await go(1,'Listo');$('menu').hidden=false;const s=codSala(SQ.get('sala'));PAN.modo='suelta';if(s.length===6){PAN.modo='sala';PAN.codP=bonito(s);PAN.ve('sala')}else PAN.ve('portada',1);frame(performance.now());$('carga').style.transition='opacity .5s';$('carga').style.opacity=0;setTimeout(()=>{$('carga').hidden=true},520);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(AU.cx)AU.cx.suspend();if(CAR.modo!=='sala'&&['corre','cuenta'].includes(CAR.est)&&$('menu').hidden&&$('pausa').hidden)PAN.pausa()}else if(AU.cx)AU.cx.resume()});window.READY=true}
boot().catch(e=>{console.error(e);const q=$('quehace');if(q)q.textContent='No se ha podido abrir el 3D en este navegador. Prueba con otro o actualízalo.'});
