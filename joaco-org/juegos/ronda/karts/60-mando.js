/* ───────── mandos: dedos, teclado y gamepad; ayuda de dirección y ajustes guardados ───────── */
const GUARDA='ronda-karts';
/* inc: girar inclinando (incS, cuánto hay que inclinar) · todos: en una sala, ver también a los demás · nj, jug, sit, jgp, jbots: pantalla partida */
const AJ={auto:null,ayuda:1,mus:.8,fx:1,cal:'auto',nombre:'',pil:0,tipo:0,col:0,ritmo:1,cir:'puentes',rec:{},copas:{},fan:{},visto:0,inc:0,incS:1,todos:0,nj:2,jug:[],sit:0,jgp:0,jbots:1,nivP:{}};
function carga(){try{const q=JSON.parse(localStorage.getItem(GUARDA)||'null');if(q&&typeof q==='object')for(const k in AJ)if(k in q)AJ[k]=q[k]}catch(_){}AJ.pil=clamp(AJ.pil|0,0,PIL.length-1);AJ.tipo=clamp(AJ.tipo|0,0,TIPOS.length-1);AJ.col=clamp(AJ.col|0,0,PINT.length-1);AJ.ritmo=clamp(AJ.ritmo|0,0,2);AJ.incS=clamp(AJ.incS|0,0,2);AJ.nj=clamp(AJ.nj|0,2,4);FICHAS()}
/* piloto, kart y color de cada jugador de la pantalla partida: el primero es el de siempre; no se repite piloto */
function FICHAS(){if(!Array.isArray(AJ.jug))AJ.jug=[];const u=new Set([AJ.pil]);for(let i=0;i<3;i++){const q=AJ.jug[i]&&typeof AJ.jug[i]==='object'?AJ.jug[i]:{pil:-1,tipo:[3,2,1][i],col:[2,5,7][i]};q.tipo=clamp(q.tipo|0,0,TIPOS.length-1);q.col=clamp(q.col|0,0,PINT.length-1);if(!(q.pil>=0&&q.pil<PIL.length)||u.has(q.pil|0))q.pil=PIL.findIndex((_,n)=>!u.has(n));q.pil|=0;u.add(q.pil);AJ.jug[i]=q}AJ.jug.length=3;return[AJ,...AJ.jug]}
function guarda(){try{localStorage.setItem(GUARDA,JSON.stringify(AJ))}catch(_){}}
const MD={K:{},C:{},vid:null,tac:false,pad:false,tx:0,bh:0,bf:0,ob:0,at:0,mira:0,prev:[],c:{g:0,a:0,f:0,h:0,hp:false,ob:0,at:0,sal:0},gt:0,
  tactil(v){if(this.tac===v)return;this.tac=v;document.body.classList.toggle('tactil',v);if(AJ.auto===null)PAN.pinta&&PAN.pinta()},
  automatico(){return AJ.auto===null?this.tac:!!AJ.auto},
  ini(){const K=this.K,c=$('gl');if(matchMedia('(pointer:coarse)').matches)this.tactil(true);const nom=e=>e.key.length===1?e.key.toLowerCase():e.key;
    addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)){if(e.key==='Escape')e.target.blur();return}const k=nom(e);if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();if(e.repeat)return;AU.unlock();this.tactil(false);PAR.tecl=true;if(PAN.tecla(k,e))return;K[k]=1;this.C[e.code]=1;if(PAR.tecla(e.code))return;if(k==='e'||k==='Enter'||k==='x'||k==='Control'){this.ob=1;this.at=K.ArrowDown||K.s?1:0}if(k==='p'||k==='Escape')PAN.pausa()});
    addEventListener('keyup',e=>{K[nom(e)]=0;this.C[e.code]=0});addEventListener('blur',()=>{for(const k in K)K[k]=0;this.C={};this.bh=this.bf=0;this.tx=0});
    // dedo izquierdo: volante
    let x0=0;const st=$('volante'),kn=st.firstElementChild;this.nudo=v=>{if(this.nv!==v){this.nv=v;kn.style.transform=`translate(calc(-50% + ${(v*44).toFixed(1)}px),-50%)`}};const pon=v=>{this.tx=v;this.nudo(v)};
    const ini=e=>{e.preventDefault();this.tactil(true);AU.unlock();for(const t of e.changedTouches)if(this.vid===null&&t.clientX<(QL.vis?PAR.V[0].r.w:innerWidth)*.52){this.vid=t.identifier;x0=t.clientX;st.style.left=x0+'px';st.style.top=clamp(t.clientY,70,innerHeight-52)+'px';st.classList.add('on');pon(0)}};
    c.addEventListener('touchstart',ini,{passive:false});c.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===this.vid){let d=t.clientX-x0;const R=56;if(Math.abs(d)>R){x0+=(Math.abs(d)-R)*Math.sign(d);d=R*Math.sign(d)}const v=d/R;pon(Math.abs(v)<.08?0:v)}},{passive:false});
    const fin=e=>{for(const t of e.changedTouches)if(t.identifier===this.vid){this.vid=null;pon(0);st.classList.remove('on');st.style.left=st.style.top=''}};c.addEventListener('touchend',fin);c.addEventListener('touchcancel',fin);
    const btn=(i,dn,up)=>{const b=$(i);const f=e=>{e.preventDefault();e.stopPropagation();AU.unlock();if(e.touches)this.tactil(true);b.classList.add('dn');dn(e)},u=e=>{if(!b.classList.contains('dn'))return;b.classList.remove('dn');up&&up(e)};b.addEventListener('touchstart',f,{passive:false});b.addEventListener('mousedown',f);b.addEventListener('touchend',u);b.addEventListener('touchcancel',u);b.addEventListener('mouseup',u);b.addEventListener('mouseleave',u)};
    btn('bDer',()=>{this.bh=1},()=>{this.bh=0});btn('bFre',()=>{this.bf=1},()=>{this.bf=0});let oy=0;btn('bObj',e=>{oy=e.touches?e.touches[0].clientY:e.clientY},e=>{const y=e.changedTouches?e.changedTouches[0].clientY:e.clientY??oy;this.ob=1;this.at=y-oy>26?1:0});
    document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('contextmenu',e=>e.preventDefault())},
  /* mandos conectados, por orden */
  fisicos(){const L=[];try{for(const g of navigator.getGamepads())if(g&&g.connected&&g.axes.length>=2&&g.buttons.length>=10)L.push(g)}catch(_){}return L},
  /* en los menús manda cualquiera que apriete algo */
  mandoFisico(){const L=this.fisicos();return L.length>1&&PAN.modal()&&L.find(p=>p.buttons.some(b=>b.pressed)||Math.max(Math.abs(p.axes[0]),Math.abs(p.axes[1]))>.5)||L[0]||null},
  /* una lectura por fotograma; k = kart propio */
  lee(dt,k,T){const K=this.K,c=this.c;let g=0,a=0,f=0,h=0,mira=K.c?1:0;const iz=K.ArrowLeft||K.a,de=K.ArrowRight||K.d;const q=(de?1:0)-(iz?1:0);this.gt+=(q-this.gt)*Math.min(1,dt*(q?9:16));g=this.gt;if(K.ArrowUp||K.w)a=1;if(K.ArrowDown||K.s)f=1;if(K[' ']||K.Shift)h=1;
    if(this.tac){if(this.tx)g=Math.sign(this.tx)*Math.pow(Math.abs(this.tx),1.25);h=h||this.bh;f=f||this.bf}
    if(INC.on){const v=INC.paso(dt);if(!q&&!this.tx&&this.vid===null){g=v;this.nudo(Math.round(v*50)/50)}}
    const p=this.mandoFisico();if(p){const b=i=>p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.4),e=i=>b(i)&&!this.prev[i],ax=Math.abs(p.axes[0])<.12?0:(p.axes[0]-Math.sign(p.axes[0])*.12)/.88;if(!this.pad&&(ax||p.buttons.some(z=>z.pressed))){this.pad=true;AU.unlock();document.body.classList.add('mando');this.tactil(false);PAN.pinta()}
      if(PAN.modal()){PAN.mando(e,ax,p.axes[1]||0)}else{if(ax)g=Math.sign(ax)*Math.pow(Math.abs(ax),1.3);if(b(14))g=-1;if(b(15))g=1;if(b(7)||b(0))a=1;if(b(6)||b(1))f=1;if(b(5)||b(4))h=1;if(e(2)||e(12)){this.ob=1;this.at=0}if(e(13)){this.ob=1;this.at=1}if(b(3))mira=1;if(e(9))PAN.pausa()}this.prev=p.buttons.map(z=>z.pressed||z.value>.4)}
    c.sal=a||h?1:0;if(this.automatico()&&!f)a=1;c.hp=c.hp||h&&!this.ha;this.ha=h;c.h=h;c.a=a;c.f=f;this.mira=mira;if(this.ob){if(CAR.est==='corre'){c.ob=1;c.at=this.at}this.ob=0}
    c.g=this.guia(g,k,T);return c},
  /* ayuda de dirección: aparta de los muros y endereza si vas recto */
  guia(g,k,T){if(k&&T&&AJ.ayuda&&!k.vuela&&k.v>4){const d=Math.atan2(T.tx[k.i],T.tz[k.i]),an=wrapA(k.ya-d),i=k.i,l=T.l[i]-1.05,r=T.r[i]-1.05,kc=(T.kg[(i+3)%T.N]+T.kg[(i+6)%T.N])/2,dp=k.d-Math.sin(an-kc*k.v*.35)*k.v*.42,m=dp>r?dp-r:dp<-l?dp+l:0,ay=AJ.ayuda>1?1.0:.62;g-=clamp(m*.60,-1,1)*ay;if(AJ.ayuda>1&&Math.abs(g)<.15&&!k.der)g+=clamp(an*1.6-kc*k.v*1.1,-.6,.6)}return clamp(g,-1,1)}};
