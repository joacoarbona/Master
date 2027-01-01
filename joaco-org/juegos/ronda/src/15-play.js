/* ───────── entrada: teclado, ratón, dedos y mando ───────── */
const IN={mx:0,my:0,run:0,cx:0,cy:0,keys:{},jp:0,act:0,time:0,pad:null,touch:false,sens:1,inv:1,zoom:0,jumpHeld:false,lastCam:0,ui:null,prev:[]};
const $=id=>document.getElementById(id);
function initInput(){const c=$('gl');const K=IN.keys;if(matchMedia('(pointer:coarse)').matches){IN.touch=true;document.body.classList.add('tactil')}
  addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.length===1?e.key.toLowerCase():e.key;if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.key))e.preventDefault();if(e.repeat)return;K[k]=1;IN.touch=false;document.body.classList.remove('tactil');if(UI.key(k,e))return;if(k===' '){IN.jp=1;IN.jumpHeld=true}if(k==='e'||k==='Enter')IN.act=1;if(k==='q'||k==='t')IN.time=1;if(k==='m'||k==='Tab')UI.open('mapa');if(k==='Escape'||k==='p')UI.open('mision');if(k==='h')Game.callHorse();if(k==='r')IN.lastCam=0,CAM.reset()});
  addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;K[k]=0;if(k===' ')IN.jumpHeld=false});addEventListener('blur',()=>{for(const k in K)K[k]=0;IN.jumpHeld=false});
  // ratón: arrastrar para mirar
  let drag=null;c.addEventListener('mousedown',e=>{if(IN.touch)return;drag=[e.clientX,e.clientY];try{const q=c.requestPointerLock&&c.requestPointerLock();if(q&&q.catch)q.catch(()=>{})}catch(_){}});addEventListener('mouseup',()=>{drag=null});addEventListener('mousemove',e=>{const lk=document.pointerLockElement===c;if(!lk&&!drag)return;const dx=lk?e.movementX:e.clientX-drag[0],dy=lk?e.movementY:e.clientY-drag[1];if(!lk)drag=[e.clientX,e.clientY];CAM.turn(dx*.0027*IN.sens,dy*.0024*IN.sens*IN.inv)});c.addEventListener('wheel',e=>{e.preventDefault();CAM.z=clamp(CAM.z*(1+Math.sign(e.deltaY)*.09),.55,2)},{passive:false});
  // dedos
  const J={id:null,x:0,y:0},L={id:null,x:0,y:0},st=$('stick'),kn=$('knob');let pinch=null;const pts=new Map;
  c.addEventListener('touchstart',e=>{e.preventDefault();IN.touch=true;document.body.classList.add('tactil');AU.unlock();for(const t of e.changedTouches){pts.set(t.identifier,[t.clientX,t.clientY]);if(J.id===null&&t.clientX<innerWidth*.46&&t.clientY>innerHeight*.28){J.id=t.identifier;J.x=t.clientX;J.y=t.clientY;st.style.left=J.x+'px';st.style.top=J.y+'px';st.classList.add('on');kn.style.transform='translate(-50%,-50%)'}else if(L.id===null){L.id=t.identifier;L.x=t.clientX;L.y=t.clientY}}},{passive:false});
  const mv=e=>{for(const t of e.changedTouches){pts.set(t.identifier,[t.clientX,t.clientY]);if(t.identifier===J.id){let dx=t.clientX-J.x,dy=t.clientY-J.y;const l=Math.hypot(dx,dy),R=54;if(l>R){J.x+=dx*(1-R/l)*.35;J.y+=dy*(1-R/l)*.35;dx*=R/l;dy*=R/l}IN.tx=dx/R;IN.ty=dy/R;kn.style.transform=`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`}else if(t.identifier===L.id){CAM.turn((t.clientX-L.x)*.0062*IN.sens,(t.clientY-L.y)*.0050*IN.sens*IN.inv);L.x=t.clientX;L.y=t.clientY}}e.preventDefault()};c.addEventListener('touchmove',mv,{passive:false});
  const up=e=>{for(const t of e.changedTouches){pts.delete(t.identifier);if(t.identifier===J.id){J.id=null;IN.tx=IN.ty=0;st.classList.remove('on')}if(t.identifier===L.id)L.id=null}};c.addEventListener('touchend',up);c.addEventListener('touchcancel',up);
  const btn=(id,dn,upf)=>{const b=$(id);const f=e=>{e.preventDefault();e.stopPropagation();AU.unlock();b.classList.add('dn');dn()};b.addEventListener('touchstart',f,{passive:false});b.addEventListener('mousedown',f);const u=e=>{b.classList.remove('dn');upf&&upf()};b.addEventListener('touchend',u);b.addEventListener('touchcancel',u);b.addEventListener('mouseup',u);b.addEventListener('mouseleave',u)};
  btn('bSalto',()=>{IN.jp=1;IN.jumpHeld=true},()=>{IN.jumpHeld=false});btn('bAccion',()=>{IN.act=1});btn('bTiempo',()=>{IN.time=1});
  document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('contextmenu',e=>e.preventDefault())}
function readInput(){const K=IN.keys;let x=0,y=0;if(K.a||K.ArrowLeft)x-=1;if(K.d||K.ArrowRight)x+=1;if(K.w||K.ArrowUp)y-=1;if(K.s||K.ArrowDown)y+=1;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}IN.run=K.Shift?1:0;if(IN.tx||IN.ty){x=IN.tx;y=IN.ty}
  let p=null;try{for(const g of navigator.getGamepads())if(g&&g.connected&&g.mapping!==undefined&&g.axes.length>=4){p=g;break}}catch(_){}
  if(p){const dz=v=>Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84,b=i=>p.buttons[i]&&p.buttons[i].pressed,e=i=>b(i)&&!IN.prev[i],ax=dz(p.axes[0]),ay=dz(p.axes[1]);if(!IN.pad&&(ax||ay||p.buttons.some(q=>q.pressed))){IN.pad=true;document.body.classList.add('mando');document.body.classList.remove('tactil');AU.unlock();UI.toast('Mando conectado','✕ saltar · □ acción · △ viajar en el tiempo · R2 correr · OPTIONS cuaderno')}
    if(UI.modal){UI.pad(e,ay,ax);}else{if(ax||ay){x=ax;y=ay}const cx=dz(p.axes[2]),cy=dz(p.axes[3]);if(cx||cy)CAM.turn(cx*Math.abs(cx)*.052*IN.sens,cy*Math.abs(cy)*.036*IN.sens*IN.inv);if(b(7)||b(10))IN.run=1;if(e(0)){IN.jp=1}IN.jumpHeld=b(0)||K[' ']===1;if(e(2)||e(1))IN.act=1;if(e(3))IN.time=1;if(e(9))UI.open('mision');if(e(8)||e(17)||e(12))UI.open('mapa');if(e(13))Game.callHorse();if(e(11))CAM.reset()}
    IN.prev=p.buttons.map(q=>q.pressed)}
  IN.mx=x;IN.my=y}
/* ───────── cámara al hombro ───────── */
const CAM={yaw:0,pit:.16,z:1,d:5,px:0,py:0,pz:0,man:0,shake:0,cine:null,
  turn(a,b){if(this.cine)return;this.yaw-=a;this.pit=clamp(this.pit+b,-.95,1.25);this.man=1.6},reset(){this.yaw=PL.ya;this.man=0},dlg:null,
  /* al llegar a un sitio, mira hacia donde haya más aire */
  open(){let b=-1,by=this.yaw;const y=PL.y+1.52;for(let i=0;i<20;i++){const a=i/20*TAU,dx=Math.sin(a),dz=Math.cos(a),bk=camRay(PL.era,PL.x,y,PL.z,-dx*.985,.17,-dz*.985,5),fr=camRay(PL.era,PL.x,y,PL.z,dx,.03,dz,40),s=Math.min(bk,4.6)*4+fr*.35;if(s>b){b=s;by=a}}this.yaw=PL.ya=by;this.pit=.15;this.man=1.2;this.d=4},
  /* en las charlas la cámara se pone de lado, por donde haya más sitio */
  charla(f){const dx=f.x-PL.x,dz=f.z-PL.z,l=Math.hypot(dx,dz)||1,port=innerWidth<innerHeight,D=port?4.7:3.1,mx=PL.x+dx*.5,mz=PL.z+dz*.5,my=f.y+1.42;PL.ya=Math.atan2(dx,dz);let b=null;for(const s of[1,-1])for(const t of[.45,.9,.1]){let vx=-dz/l*s-dx/l*t,vz=dx/l*s-dz/l*t;const q=Math.hypot(vx,vz);vx/=q;vz/=q;const e=camRay(PL.era,mx,my,mz,vx,.09,vz,D)-Math.abs(t-.45)*.5;if(!b||e>b.e+.05)b={e,vx,vz,d:Math.max(1.3,Math.min(D,e+Math.abs(t-.45)*.5))}}
    this.dlg={p:V3(mx+b.vx*b.d,my+.09*b.d+.1,mz+b.vz*b.d),l:V3(mx+dx*(port?0:.06),f.y+(port?.92:1.02),mz+dz*(port?0:.06)),at:V3(this.px,this.py,this.pz)}},
  update(dt){if(this.cine){this.cine(dt);return}if(this.dlg&&UI.dl){const q=this.dlg,k=Math.min(1,dt*6);cam.position.lerp(q.p,k);q.at.lerp(q.l,k);cam.lookAt(q.at);const f=innerWidth<innerHeight?60:44;if(Math.abs(cam.fov-f)>.05){cam.fov+=(f-cam.fov)*k;cam.updateProjectionMatrix()}return}this.man-=dt;const g=PL.mode==='glide',r=PL.mode==='ride',port=innerWidth<innerHeight;const es=AVS[PL.av].s||1,h=g?this.hg||.6:r?2.15-(1-es)*.8:1.52-(1-es)*.95;let D=(g?this.dg||9.5:r?7.2:4.7*(.7+.3*es))*this.z*(port?1.22:1);if(abierta()&&CASAS.dentro)D*=.80;
    // dentro de la Mina: más cerca, picada al bajar y sin salirse de la caja
    const K=MINA.k,mx=PL.x-K.ox,mz=PL.z-K.oz,mi=PL.mode==='pie'&&Math.abs(mx*K.c+mz*K.s)<6.5&&Math.abs(-mx*K.s+mz*K.c)<2.62&&PL.y>MINA.bot-1&&PL.y<MINA.top+.6;if(mi)D=2.9;const vy=(PL.y-(this.ly??PL.y))/Math.max(dt,.001);this.ly=PL.y;this.sl=(this.sl||0)+(clamp(vy,-6,6)-(this.sl||0))*Math.min(1,dt*4);
    const mvg=Math.hypot(PL.vx,PL.vz);if(this.man<0&&(mvg>1.5)){const rate=mi?3.4:g?2.6:r?1.7:(IN.touch||IN.pad?1.25:.75);const w=wrapA(PL.ya-this.yaw);if(Math.abs(w)<2.5||g)this.yaw+=w*Math.min(1,dt*rate);if(g||mi||this.man<-1.2)this.pit+=((g?.20:mi?(this.sl<-.7?.62:.26):.17)-this.pit)*Math.min(1,dt*(g?1.6:mi?2.4:.5))}
    const cp=Math.cos(this.pit),dx=-Math.sin(this.yaw)*cp,dy=Math.sin(this.pit),dz=-Math.cos(this.yaw)*cp;const k=Math.min(1,dt*(g?9:16));this.px+=(PL.x-this.px)*k;this.py+=(PL.y+h-this.py)*Math.min(1,dt*(g?8:11));this.pz+=(PL.z-this.pz)*k;if(Math.hypot(PL.x-this.px,PL.y+h-this.py,PL.z-this.pz)>14){this.px=PL.x;this.py=PL.y+h;this.pz=PL.z}
    const so=g||r?0:.32*this.z,ox=this.px+Math.cos(this.yaw)*-so,oz=this.pz+Math.sin(this.yaw)*so;const free=camRay(PL.era,ox,this.py,oz,dx,dy,dz,D+.3);const t=Math.min(D,free);this.d+=(t-this.d)*Math.min(1,dt*(t<this.d?22:4));const d=Math.min(this.d,free);
    let y=this.py+dy*d;const cx=ox+dx*d,cz=oz+dz*d;y=Math.max(y,hAt(cx,cz)+.35);const s=this.shake;this.shake=Math.max(0,s-dt*2.5);cam.position.set(cx+(Math.random()-.5)*s*.16,y+(Math.random()-.5)*s*.16,cz);
    if(mi){const a=cx-K.ox,b=cz-K.oz,p=K.W(clamp(a*K.c+b*K.s,-5.95,5.95),clamp(-a*K.s+b*K.c,-2.35,2.3));cam.position.x=p[0];cam.position.z=p[1]}cam.lookAt(ox,this.py+(port?.25:.1),oz);
    const v=PL.mode==='glide'?clamp((PL.gv-12)/26,0,1)*13:(PL.sprint||0)*6;const base=port?78:62;const f=base+v;if(Math.abs(cam.fov-f)>.05){cam.fov+=(f-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix()}}};
/* ───────── quien juega ───────── */
const PL={x:0,y:0,z:0,vx:0,vy:0,vz:0,ya:0,era:1,on:true,mode:'pie',ph:0,g:0,sp:0,ln:0,coy:0,air0:0,safe:[0,0,0],safeT:0,wings:false,gv:0,gp:0,gr:0,flap:0,horse:null,busy:0,sprint:0,av:0,step:0,wave:0,wet:false};
const AVS=[ // atuendo de hoy y de entonces
 {n:'Constanza',k:0,s:.88,now:['n1',['#e2674c','#f3efe6','#8a6440','#efe0bd','#efc5a4','#0fa3a3']],past:['pn1',['#b5482f','#e9dcc0','#8a6440','#f4e8cc','#efc5a4','#2f6f6a']]},
 {n:'Casilda',k:0,s:.80,now:['n2',['#f0b93c','#3a6ea5','#b38b57','#ff6fb1','#efc5a4','#a565e8']],past:['pn2',['#3f7a63','#f0e6d0','#b38b57','#e9c25a','#efc5a4','#7a1f34']]},
 {n:'Joaquín',k:1,s:.81,now:['n3',['#1f5fd0','#c9b48c','#6a482c','#d63f31','#efc5a4','#d63f31']],past:['pn3',['#33557a','#e9dcc0','#6a482c','#f0e6cf','#efc5a4','#8a4a2a']]},
 {n:'Bandolero',k:1,lock:12,now:['h1',['#f4efe2','#3a2a20','#1a1412','#2a201a','#d9a176','#9a2438']],past:['ph',['#3a2a20','#e9dcc0','#1a1412','#9a2438','#d9a176','#c9973a']]},
 {n:'Astrónoma',k:0,lock:24,now:['m1',['#1f3a6a','#1a2440','#e8e4da','#e8c25a','#e3b08a','#e8c25a']],past:['pm',['#1f3a6a','#e8c25a','#e8e4da','#2a4a8a','#e3b08a','#e8c25a']]}];
const PM={};
/* alas de seda, madera y plumas */
function alasGeo(){const P=[],N=[],C=[],I=[],q=(a,b,c,d,col)=>{const o=P.length/3;P.push(...a,...b,...c,...d);for(let i=0;i<4;i++){N.push(0,1,0);C.push(...col)}I.push(o,o+1,o+2,o,o+2,o+3,o,o+2,o+1,o,o+3,o+2)};const n=9;
  for(const s of[-1,1]){for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,f=t=>[s*(.12+t*2.75),.10*Math.sin(t*2.6),.42-t*t*.55],g=t=>[s*(.12+t*2.75),.02*Math.sin(t*2.6),-.55-Math.sin(t*3.1)*.62-(Math.round(t*n)%2)*.16+t*.5],cc=i%3===2?[.80,.30,.16]:[.96,.90,.74];q(f(u),f(v),g(v),g(u),cc)}
    for(let i=0;i<7;i++){const t=.34+i*.105,x=s*(.12+t*2.75);q([x-.05*s,.0,-.75-Math.sin(t*3.1)*.5],[x+.06*s,.0,-.75-Math.sin(t*3.1)*.5],[x+.09*s,-.03,-1.35-Math.sin(t*3.1)*.5+t*.5],[x,-.03,-1.35-Math.sin(t*3.1)*.5+t*.5],i&1?[.35,.24,.16]:[.62,.46,.30])}
    q([s*.05,.05,.44],[s*2.85,.05,-.12],[s*2.85,.0,-.17],[s*.05,-.02,.39],[.45,.28,.15])}
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C.map(v=>v*v),3));g.setIndex(I);return g}
function buildPlayer(sc){for(const a of AVS)for(const k of[a.now[0],a.past[0]])PM[k]=PM[k]||makeCrowd(sc,k,2,0);
  const g=alasGeo(),m=PL.wingM=new THREE.Mesh(g,patch(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),{key:'wing',vd:'uniform float uF;',vb:'transformed.y+=sin(uF)*abs(position.x)*abs(position.x)*.10+sin(uT*7.+position.x*2.)*.012*abs(position.x);',un:{uF:PL.uF={value:0}}}));m.castShadow=true;m.visible=false;m.frustumCulled=false;sc.add(m)}
function placeSafe(x,z,y){const era=PL.era;PL.x=x;PL.z=z;PL.y=y===undefined?groundY(era,x,z,hAt(x,z)+2.5,1):y;PL.vx=PL.vy=PL.vz=0;PL.on=true;PL.air0=PL.y;CAM.px=x;CAM.py=PL.y+1.5;CAM.pz=z;VEG.last.set(1e9,0,0);GRS.p.set(1e9,0,0)}
/* busca un hueco libre cercano (al cambiar de época) */
function freeSpot(era,x,z,y,R=26){if(!insideSolid(era,x,z,y+.05))return[x,z];for(let r=1;r<R;r+=.8)for(let i=0;i<14;i++){const a=i/14*TAU+r,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,g=hAt(X,Z);if(Math.abs(g-hAt(x,z))<6+r*.4&&sdAt(X,Z)*sdAt(x,z)>=0&&!insideSolid(era,X,Z,g+.05)&&!insideSolid(era,X+.5,Z,g)&&!insideSolid(era,X,Z+.5,g))return[X,Z]}return null}
const _n=[0,1,0];
function stepPlayer(dt){const p=PL;readInput();if(p.busy>0){p.busy-=dt;IN.mx=IN.my=0;IN.jp=IN.act=IN.time=0}if(UI.modal||CAM.cine){IN.mx=IN.my=0;IN.jp=IN.act=IN.time=0;if(p.mode!=='glide'){p.vx*=.8;p.vz*=.8}}
  if(IN.act){IN.act=0;Game.action()}if(IN.time){IN.time=0;Game.timeJump()}
  const jp=IN.jp;IN.jp=0;if(p.mode==='glide')return stepGlide(dt,jp);
  const l=Math.min(1,Math.hypot(IN.mx,IN.my)),sy=Math.sin(CAM.yaw),cy=Math.cos(CAM.yaw);let wx=0,wz=0;if(l>.05){const f=-IN.my,s=-IN.mx;wx=sy*f+cy*s;wz=cy*f-sy*s}
  const ride=p.mode==='ride',full=l>.92;p.sprint+=((IN.run&&l>.5?1:0)-p.sprint)*Math.min(1,dt*3);let v=ride?(IN.run?17:12.5)*l:(l<.5?l*4.4:lerp(2.2,6.9,sst(.45,1,l)))*(1+p.sprint*.48);if(p.wet)v*=.55;
  const ac=p.on?(ride?3.2:11):(ride?1:3.2);p.vx+=(wx*v-p.vx)*Math.min(1,dt*ac);p.vz+=(wz*v-p.vz)*Math.min(1,dt*ac);
  const r=ride?.75:.36,H=ride?2.6:1.7,ST=ride?.7:.55;const sp=Math.hypot(p.vx,p.vz),n=Math.max(1,Math.ceil(sp*dt/.28));
  for(let i=0;i<n;i++){let nx=p.x+p.vx*dt/n,nz=p.z+p.vz*dt/n;const q=pushOut(p.era,nx,nz,p.y,r,H,ST);nx=q[0];nz=q[1];const g=groundY(p.era,nx,nz,p.y,ST+(p.on?.1:0)),solid=_gs;
    if(!solid){nrmAt(nx,nz,_n,.9);const up=g-p.y;if(_n[1]<.66&&p.y-g<.6){const al=hAt(nx+p.vx/(sp||1)*.9,nz+p.vz/(sp||1)*.9)-g;if(up>-.02&&(al>.8||hAt(nx+_n[0]*2.4,nz+_n[2]*2.4)<g-3.2&&sdAt(nx,nz)<-2)){const m=Math.hypot(_n[0],_n[2])||1;nx=p.x+_n[0]/m*dt*3.2/n;nz=p.z+_n[2]/m*dt*3.2/n;const g2=groundY(p.era,nx,nz,p.y+.2,ST);if(g2>p.y+.3){nx=p.x;nz=p.z}p.vx*=.6;p.vz*=.6}}}
    // al borde del mundo
    const bx0=TER.x0+14,bx1=TER.x0+(TER.nx-1)*TER.st-14,bz0=TER.z0+14,bz1=TER.z0+(TER.nz-1)*TER.st-14;if(nx<bx0||nx>bx1||nz<bz0||nz>bz1){nx=clamp(nx,bx0,bx1);nz=clamp(nz,bz0,bz1);if(!p.edge||performance.now()-p.edge>9000){p.edge=performance.now();UI.toast('Aquí termina el plano','El panel no dibuja más allá. Vuelve hacia Ronda.')}}
    p.x=nx;p.z=nz}
  // pared del Tajo: en caída, apártate de la roca
  if(!p.on){const s=sdAt(p.x,p.z);if(s<1&&s>-14&&p.y<hAt(p.x-0,p.z)+400){const e=2,gx=sdAt(p.x+e,p.z)-sdAt(p.x-e,p.z),gz=sdAt(p.x,p.z+e)-sdAt(p.x,p.z-e),m=Math.hypot(gx,gz);if(m>.5&&p.y-hAt(p.x,p.z)>5){p.x-=gx/m*7*dt;p.z-=gz/m*7*dt}}}
  const g=groundY(p.era,p.x,p.z,p.y,ST),wasOn=p.on;
  if(p.on){if(p.y-g>(ride?1.2:.75)){p.on=false;p.air0=p.y;p.vy=Math.min(p.vy,0)}else{p.y+=(g-p.y)*Math.min(1,dt*(g>p.y?18:22));if(Math.abs(p.y-g)<.02)p.y=g;p.vy=0;p.coy=.12}}
  if(!p.on){p.coy-=dt;p.vy-=(p.vy>0&&!IN.jumpHeld?34:23)*dt;if(p.vy<-46)p.vy=-46;let ny=p.y+p.vy*dt;if(p.vy>0){const c=ceilY(p.era,p.x,p.z,p.y+1);if(ny+H>c){ny=c-H;p.vy=0}}const gg=groundY(p.era,p.x,p.z,p.y,ST);if(ny<=gg){ny=gg;const drop=p.air0-gg;p.on=true;p.vy=0;AU.step(p,1.5);if(drop>16&&!ride)Game.fall();else if(drop>5)CAM.shake=.8}p.y=ny;if(p.y>p.air0)p.air0=p.y}
  if(jp){if(p.on||p.coy>0){p.vy=ride?8.8:8;p.on=false;p.coy=0;p.air0=p.y;p.y+=.02;AU.sfx('jump')}else if(p.wings&&!ride){const h=p.y-groundY(p.era,p.x,p.z,p.y,0);if(h>2.2)startGlide()}}
  if(!p.on&&IN.jumpHeld&&p.wings&&!ride&&p.vy<-9&&p.y-hAt(p.x,p.z)>7&&p.mode==='pie')startGlide();
  // agua
  const wd=rdAt(p.x,p.z);p.wet=false;if(wd<7&&p.on&&!_gs){const w=waterAt(p.x,p.z);if(w-p.y>.35){p.wet=true}}
  const s2=Math.hypot(p.vx,p.vz);if(s2>.4){const w=Math.atan2(p.vx,p.vz);p.ya+=wrapA(w-p.ya)*Math.min(1,dt*(ride?4.2:11))}
  const tg=!p.on?.35:s2<.25?0:s2<3?s2/3:1+clamp((s2-3)/5,0,1);p.g+=(tg-p.g)*Math.min(1,dt*9);const op=p.ph;p.ph+=s2*dt*(ride?1.05:lerp(2.5,1.75,clamp(s2/9,0,1)));p.ln=0;
  if(p.on&&Math.floor(op/Math.PI)!==Math.floor(p.ph/Math.PI)&&s2>.6)AU.step(p,ride?1.6:s2>4?1:.6,ride);
  if(p.on&&!ride){p.safeT-=dt;if(p.safeT<0&&(sdAt(p.x,p.z)>3||sdAt(p.x,p.z)<-16)){p.safeT=1.2;p.safe=[p.x,p.y,p.z,p.era]}}
  if(ride){const h=p.horse;h.x=p.x;h.y=p.y;h.z=p.z;h.ya=p.ya;h.ph=p.ph;h.g=p.g*1.05;h.rid=true}}
function waterAt(x,z){const r=TER.river;let b=1e9,w=-99;for(let i=1;i<r.length;i++){const d=segD(x,z,r[i-1][0],r[i-1][1],r[i][0],r[i][1]);if(d<b){b=d;w=lerp(r[i-1][2],r[i][2],_st)}}return w-.18}
/* ───────── planeo: velocidad por altura, térmicas junto a la roca ───────── */
function startGlide(){const p=PL;p.mode='glide';p.gv=Math.max(11,Math.hypot(p.vx,p.vz)+4);p.gp=-.12;p.gr=0;p.on=false;p.flapT=0;p.uF.value=1.2;AU.sfx('wing');AU.wind(1);UI.hint('fly')}
function stopGlide(){const p=PL;if(p.mode!=='glide')return;p.mode='pie';p.air0=p.y;p.vx=Math.sin(p.ya)*Math.min(7,p.gv*.4);p.vz=Math.cos(p.ya)*Math.min(7,p.gv*.4);p.vy=-1;AU.wind(0)}
function stepGlide(dt,jp){const p=PL,L=IN.mx,F=IN.my;p.gr+=((-L*.95)-p.gr)*Math.min(1,dt*3.2);p.ya-=L*dt*(1.25+8/p.gv);const tp=F>0?F*.55:F*.95;p.gp+=((-.10+ (F>0?F*.52:F*.85))-p.gp)*Math.min(1,dt*2.4);
  p.gv+=(-Math.sin(p.gp)*19-.0125*p.gv*p.gv-.0*Math.abs(p.gr)+.35)*dt;p.gv=clamp(p.gv,7,42);let vy=p.gv*Math.sin(p.gp)-1.0-Math.max(0,11-p.gv)*.75;
  const s=sdAt(p.x,p.z),h=hAt(p.x,p.z);if(s<4&&s>-46&&p.y>h+4)vy+=3.1*sst(-46,-14,s)*sst(135,96,p.y);p.up=vy;
  p.flapT-=dt;if(jp&&p.flapT<=0){p.flapT=.85;p.flap=1;p.gv=Math.min(34,p.gv+3.2);AU.sfx('flap')}if(p.flap>0){p.flap-=dt*1.5;vy+=9.5*Math.max(0,p.flap)*(p.y>150?.2:1);p.uF.value=1.1+Math.sin((1-p.flap)*TAU)*1.6}else p.uF.value+=(1.1+Math.sin(UN.uT.value*1.7)*.12-p.uF.value)*Math.min(1,dt*5);
  const c=Math.cos(p.gp);p.vx=Math.sin(p.ya)*p.gv*c;p.vz=Math.cos(p.ya)*p.gv*c;p.vy=vy;const n=Math.max(1,Math.ceil(p.gv*dt/.5));let hit=false;
  for(let i=0;i<n;i++){const nx=p.x+p.vx*dt/n,nz=p.z+p.vz*dt/n,ny=p.y+vy*dt/n;const q=pushOut(p.era,nx,nz,ny,.9,1,.3);if(Math.hypot(q[0]-nx,q[1]-nz)>.25)hit=true;p.x=q[0];p.z=q[1];p.y=ny;const g=groundY(p.era,p.x,p.z,p.y+.2,.6);const sd=sdAt(p.x,p.z);
    if(sd<.5&&sd>-6.5&&p.y<hAt(p.x,p.z)+90){const e=2,gx=sdAt(p.x+e,p.z)-sdAt(p.x-e,p.z),gz=sdAt(p.x,p.z+e)-sdAt(p.x,p.z-e),m=Math.hypot(gx,gz);if(m>.8){let U=hAt(p.x+gx/m*8,p.z+gz/m*8);if(p.y<U-.8){p.x-=gx/m*1.6;p.z-=gz/m*1.6;hit=true}}}
    if(p.y<=g+.15){p.y=g;stopGlide();p.on=true;p.vy=0;p.g=1.4;AU.step(p,1.6);if(waterAt(p.x,p.z)-p.y>.3&&rdAt(p.x,p.z)<7)AU.sfx('splash');Game.landed&&Game.landed();return}}
  if(p.y>175)p.y=175;const bx=clamp(p.x,TER.x0+16,TER.x0+(TER.nx-1)*TER.st-16),bz=clamp(p.z,TER.z0+16,TER.z0+(TER.nz-1)*TER.st-16);if(bx!==p.x||bz!==p.z){p.x=bx;p.z=bz;p.ya+=dt*2.6}
  if(hit){p.gv=Math.max(8,p.gv*.72);CAM.shake=.7;if(!p.hitT||performance.now()-p.hitT>600){AU.sfx('hit');p.hitT=performance.now()}p.ya+=wrapA(Math.atan2(p.vx,p.vz)+.0-p.ya)*0}
  AU.wind(clamp(p.gv/30,.2,1));p.g=0;const n2=nearRing&&nearRing()}
let nearRing=null;
/* dibuja al personaje con su atuendo de la época */
function drawPlayer(dt){const p=PL,a=AVS[p.av],w=p.era===2?a.past:a.now;for(const k in PM)PM[k].m.count=0;const M=PM[w[0]];const gl=p.mode==='glide',rd=p.mode==='ride';if(p.hide||CAM.cine&&CAM.cine.sola||(Game.on&&!CAM.cine&&!CAM.dlg&&CAM.d<.9)){PL.wingM.visible=false;return}
  const e1=a.s||1;let y=p.y,ph=p.ph/e1,sp=gl?2:rd?3:p.wave>0?1:0;if(p.wave>0)p.wave-=dt;if(rd)y=p.y+.68+.92*(1-e1)+Math.abs(Math.sin(p.ph))*.05*Math.min(p.g,1)+Math.max(p.g-1,0)*Math.sin(p.ph+.6)*.09;
  put(M,0,p.x,y,p.z,p.ya,e1,ph,rd?0:p.g,sp,gl?0:p.on?p.sprint*.05:.06,w[1]);if(gl){const e=new THREE.Euler(-p.gp*.8,p.ya,-p.gr*.8,'YXZ');_q4.setFromEuler(e);_m4.compose(_v1.set(p.x,y-.55+1.1*(1-e1),p.z),_q4,_v2.setScalar(e1));M.m.setMatrixAt(0,_m4)}
  M.m.count=1;M.m.instanceMatrix.needsUpdate=true;M.po.needsUpdate=M.c1.needsUpdate=M.c2.needsUpdate=true;
  const W=PL.wingM;W.visible=gl;if(gl){W.position.set(p.x,p.y+.72,p.z);W.rotation.set(-p.gp*.8,p.ya,-p.gr*.8,'YXZ');W.scale.setScalar(.92)}}
