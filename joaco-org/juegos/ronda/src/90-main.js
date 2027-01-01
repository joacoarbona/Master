/* ───────── arranque y bucle del paseo ───────── */
/* portada: el puente aparece y desaparece con los siglos */
const TITLE={t:0,ph:0,view(){const w=innerWidth,h=innerHeight;cam.fov=w<h?66:44;cam.updateProjectionMatrix();if(w<h)cam.setViewOffset(w,h,0,h*.27,w,h);else cam.setViewOffset(w,h,-w*.20,0,w,h)},update(dt){this.t+=dt;const a=Math.sin(this.t*.07)*.20-.06,r=innerWidth<innerHeight?215:200;cam.position.set(28+Math.sin(a)*r,62+Math.sin(this.t*.11)*7,8+Math.cos(a)*r);cam.lookAt(2,59,0);
    const c=this.t%20;const k=c<7?0:c<11?(c-7)/4:c<16?1:(c-16)/4;const back=c>=16;UN.uC.value.set(0,60,0);if(c<7){if(this.ph!==0){this.ph=0;eraNow(1)}}else if(c<11||back){if(this.ph!==(back?3:1)){this.ph=back?3:1;eraG[1].visible=eraG[2].visible=true;UN.uIn.value=back?1:2;VEG.era=-1}UN.uC.value.set(0,60,0);UN.uR.value=Math.pow(k,1.6)*620+1;UN.uRing.value=k<.8?1:(1-k)/.2}else if(this.ph!==2){this.ph=2;eraNow(2)}PL.era=c<9||c>=18?1:2}};
async function boot(saved){const go=avance;
  await mundo(go);
  await go(.94,'Llamando a la gente');buildNPC(scene);buildHorses(scene);buildPlayer(scene);gente();TES.init(scene);RING.init(scene);TRAIL.init(scene);LIVE.init(scene);FIRE.init(scene);flushBatches(scene);
  SKY.sun.shadow.bias=-.0005;SKY.sun.shadow.normalBias=.42;SKY.sun.shadow.radius=1.4;setHour(17.1,true);POST.init();initInput();$('mini').onclick=()=>UI.open('mapa');$('bCuad').onclick=()=>UI.open();$('meta').onclick=()=>UI.open('mision');$('dlg').onclick=()=>UI.nextLine();$('hacer').onclick=()=>{IN.act=1};$('sello').onclick=()=>$('sello').classList.remove('on');addEventListener('resize',()=>QL.size());QL.puntos=[FIRE.g,TRAIL.m];QL.al=()=>{if(!Game.on)TITLE.view()};
  const has=Game.load(saved&&saved.S);QL.set(Game.S.o.cal);const bots=()=>{const a=$('avs0');a.innerHTML=AVS.filter(v=>!v.lock).map((v,i)=>`<button data-a="${i}" class="${Game.S.av===i?'on':''}">${muneco(v)}${v.n}</button>`).join('');a.onclick=e=>{const b=e.target.closest('[data-a]');if(b){Game.S.av=+b.dataset.a;AU.unlock();AU.sfx('tick');bots()}}};bots();
  const go2=has&&(Game.S.m||Game.S.s||Game.S.libre);if(go2){$('bIr').textContent='Continuar';$('bLibre').textContent='Empezar de cero'}
  $('bIr').onclick=()=>{AU.unlock();$('hud').hidden=false;Game.start(false)};$('bLibre').onclick=()=>{AU.unlock();if(go2){const av=Game.S.av;Game.S=DEF();Game.S.av=av;Game.start(false)}else Game.start(true)};
  $('gl').addEventListener('webglcontextlost',e=>{e.preventDefault();Game.save();Game.on=false;const q=$('carga');q.hidden=false;q.style.opacity=1;$('quehace').textContent='El navegador ha cerrado la vista 3D. Recarga y sigues donde estabas.'});
  colorPropio();
  await go(1,'Listo');TITLE.view();TITLE.update(0);eraNow(1);frame(performance.now());$('carga').style.transition='opacity .5s';$('carga').style.opacity=0;setTimeout(()=>{$('carga').hidden=true;$('cartel').hidden=false},420);
  try{window.claude&&claude.hot&&claude.hot.snapshot&&claude.hot.snapshot(()=>{Game.save();return{S:Game.S}})}catch(_){}addEventListener('pagehide',()=>Game.save());document.addEventListener('visibilitychange',()=>{if(document.hidden){Game.save();if(AU.cx)AU.cx.suspend()}else if(AU.cx)AU.cx.resume()});window.READY=true}
let last=0;const _f=V3();
function frame(t){requestAnimationFrame(frame);if(document.hidden)return;const ms=t-last;last=t;tick(Math.min(.05,ms/1000||.016),ms)}
function tick(dt,ms=16,draw=true){QL.tick(ms);UN.uT.value+=dt;let fx,fz;
  if(Game.on){stepPlayer(dt);if(PL.mode!=='glide'||1)Game.update(dt);CAM.update(dt);fx=PL.x;fz=PL.z}else{TITLE.update(dt);readInput();if(IN.pad&&UI.modal===false)UI.pad(i=>IN.prev&&0,0,0);sunOccStep(8);fx=0;fz=30}
  const era=PL.era;const foc=Game.on&&!CAM.cine?PL:(_f.set(CAM.cine?cam.position.x:0,CAM.cine?hAt(cam.position.x,cam.position.z):30,CAM.cine?cam.position.z:40),_f);
  updateNPC(dt,foc,era);updateHorses(dt,foc,era);drawPlayer(dt);if(!Game.on)for(const k in PM)PM[k].m.count=0;LIVE.update(dt);RING.upd(UN.uT.value);if(Game.on)TRAIL.update(dt);
  const vp=Game.on&&!CAM.cine?PL:cam.position;updateVeg(_v3.set(vp.x,vp.y,vp.z),era,false,QL.hi*(Game.on?1:1.9),QL.far*(Game.on?1:1.4));CASAS.paso(dt);updateLamps(Game.on?PL:cam.position,era);updateLOD(cam.position,QL.lv===1?.45:QL.lv===2?.8:1.2);updateGrass(_v3.set(PL.x,PL.y,PL.z),era,Game.on&&QL.lv>1&&PL.mode!=='glide');AU.amb(dt,Game.on?PL:TPOS,UN.uNight.value);
  for(const e of[1,2])for(const m of eraG[e].children)if(m.userData.m==='iron'||m.userData.m==='reja'){const s=m.geometry.boundingSphere,d=dist2(s.center.x,s.center.z,cam.position.x,cam.position.z)-s.radius;m.visible=d<(QL.lv===1?70:150)}
  const d=cam.getWorldDirection(_v4);if(Game.on&&!CAM.cine){const e=PL.mode==='glide'?QL.ext*1.25:QL.ext;sunFollow(_v3.set(PL.x+d.x*e*.45,PL.y,PL.z+d.z*e*.45),e,SKY.sun.shadow.mapSize.x)}else sunFollow(CAM.cine?_v3.set(cam.position.x+d.x*70,70,cam.position.z+d.z*70):_v3.set(0,60,20),110,SKY.sun.shadow.mapSize.x);
  if(Game.on){this_m=(this_m+1)%3;if(!this_m&&!UI.modal)MINI.draw()}if(draw)POST.render()}
let this_m=0;const _v3=V3(),_v4=V3(),TPOS={x:0,y:80,z:40,era:1,mode:'pie',wa:12};
PLwa();function PLwa(){setInterval(()=>{if(TER.river&&Game.on)PL.wa=waterAt(PL.x,PL.z)},700)}
(function(){const fail=e=>{console.error(e);const q=$('quehace');if(q)q.textContent='No se ha podido abrir el 3D en este navegador. Prueba con otro o actualízalo.'};const run=d=>boot(d||{}).catch(fail);try{if(window.claude&&claude.hot&&claude.hot.ready)claude.hot.ready(run);else run(window.claude&&claude.hot&&claude.hot.data)}catch(e){run({})}})();
