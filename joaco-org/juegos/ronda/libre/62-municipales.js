/* ───────── municipales: aviso de una a tres estrellas, persecución por las calles y multa ───────── */
/* zonas para andar: la Alameda, el paseo del Parador y los jardines grandes del plano */
const PASEOS=[[[206,1030],[212,1013],[236,1011],[262,1009],[303,1007],[312,1050],[326,1118],[300,1128],[262,1146],[232,1140],[214,1100]],[[553,1024],[580,1024],[584,1100],[560,1112],[508,1108],[508,1096],[548,1094],[556,1060]]].map(P=>P.map(p=>[p[0]-OX,p[1]-OZ]));
/* f: faltas (cada unidad entera, una estrella) · e: estrellas · U: sus coches · ve: te ven ahora mismo · ul: último sitio donde te vieron · os: segundos sin
   verte · al: segundos alcanzado · du: lo que dura ya · ca: lo que les queda de ganas (1 a .5): si se alarga, aflojan · av: segundos que aún saben dónde estás porque alguien ha llamado · ta: tregua después de acabar · cu: qué has hecho, para la multa · fin: cómo acabó la última */
const MUN={e:0,f:0,U:[],ve:false,ul:null,os:0,al:0,ta:0,cu:null,vm:0,A:null,A2:null,avP:null,tA:0,tN:0,tz:0,qt:0,tg:0,av:0,fa:0,du:0,ca:1,fin:'',mu:null,LIM:[0,8,14,20],VM:[7,11.2,14.5,18],VE:[46,48,60,72],
  /* con un encargo en marcha hacen la vista gorda */
  activo(){return Game.on&&!!AJ.mun&&!ENC.a&&this.ta<=0&&!this.tregua()},tregua:()=>false,
  zona(x,z){if(!this.Z)this.Z=[...PASEOS,...DATA.greens.filter(p=>Math.abs(polyArea(p))>300)];return this.Z.some(P=>inPoly(x,z,P))},
  /* ¿te ve ese coche? A pie se te distingue de cerca; detrás de una casa, nunca */
  mira(u){const p=PL,dx=p.x-u.x,dz=p.z-u.z,d=Math.hypot(dx,dz);if(p.era!==u.era||d>(p.mode==='pie'?26:this.VE[this.e]*this.ca))return false;if(d>13&&Math.cos(wrapA(Math.atan2(dx,dz)-u.ya))<.12)return false;const y=u.y+1.5,dy=p.y+1.3-y,l=Math.hypot(d,dy)||1;return camRay(1,u.x,y,u.z,dx/l,dy/l,dz/l,l)>=l-1},
  /* ─── faltas ─── */
  falta(q,k,n=1){if(!this.activo())return;const c=this.cu||(this.cu={sustos:0,golpes:0,zona:0,corre:0});c[q]+=n;this.qt=5;this.f=Math.min(3.4,this.f+k*(this.e?.45:1));const e=Math.min(3,Math.floor(this.f+1e-6));if(e>this.e)this.sube(e);
    else if(!this.e&&this.f>.45&&!AJ.vis.falta){AJ.vis.falta=1;guarda();UI.toast('Con cuidado','Si asustas a la gente, chocas o corres delante de ellos, vendrán los municipales.',5600)}},
  susto(){if(Math.abs(YO.v)>5)this.falta('sustos',.17)},
  choque(q,f){if(this.tg>0)return;this.tg=.9;const m=q.mu||q.tipo===5&&q.tr;this.falta('golpes',m?this.e?.4:1:q.tr?.28:.14)},
  sube(e){const n=this.e;this.e=e;this.ve=true;this.os=0;this.al=0;this.ul=this.yo();this.A=null;this.tA=0;this.tN=n?1.5:1.1;if(!n){this.av=16;this.avP=this.ul}this.du=0;this.ca=1;AVI('alto',PL);const b=$('avi');b.classList.remove('sube');void b.offsetWidth;b.classList.add('sube');
    if(!AJ.vis.mun){AJ.vis.mun=1;guarda();UI.toast('¡Vienen los municipales!','Escóndete donde no te vean, pinta el coche en el taller o cambia de siglo. Si te alcanzan, multa.',8000)}else UI.toast(['','¡Alto ahí!','Dos estrellas','Tres estrellas'][e],['','Los municipales vienen a por ti.','Viene otro coche.','Han salido todos.'][e],3000)},
  yo(){const p=PL;return{x:p.x,y:p.y,z:p.z,vx:p.vx,vz:p.vz}},
  /* ─── sus coches ─── */
  mete(c){Object.assign(c,{mu:1,tr:0,sg:1,ve:false,tv:0,m:{g:0,a:0,f:0,h:0},P:[],i:0,B:null,tB:0,tP:0,re:0,rg:0,rn:0,qu:0,tq:0,mal:0,sale:0});this.U.push(c);return c},
  nueva(){const T=VEH[5],l=this.ul,S=red(1).S;if(!this.A)return null;
    // si uno de ronda anda cerca, viene ese
    for(let i=TRA.L.length-1;i>=0;i--){const c=TRA.L[i];if(c.tipo===5&&c.era===1&&dist2(c.x,c.z,l.x,l.z)<95){TRA.L.splice(i,1);Object.assign(c,{suelo:true,vy:0,w:0,ro2:undefined,ox:0,oz:0,evx:0,evz:0,susto:0});return this.mete(c)}}
    for(let k=0;k<40;k++){const q=S[Math.random()*S.length|0];lar(q);if(q.kl<8)continue;const s=q.kl*(.3+Math.random()*.4),[a,b]=trozo(q,s-1,s+1),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,d=dist2(x,z,l.x,l.z);if(d<(this.e>1?44:58)||d>112+this.fa*9)continue;const y=deckY(1,x,z)??hAt(x,z);if(d<85&&TRA.seve(x,y+1,z)||hayCoche(1,x,z,8))continue;
      let ya=Math.atan2(b[0]-a[0],b[1]-a[1]);const P=rumbo(this.A,x,z,y,ya,0);if(!P||P.length<2)continue;const g=cabe(1,x,z,ya,T,y+.4);if(g===null)continue;const j=Math.min(2,P.length-1);if(Math.cos(wrapA(Math.atan2(P[j][0]-x,P[j][1]-z)-ya))<0)ya+=Math.PI;
      const c=nuevoCoche({tipo:5,era:1,sinH:1,x,y:g,z,ya});c.vx=Math.sin(ya)*5;c.vz=Math.cos(ya)*5;c.v=5;c.quien=Math.random()*46|0;return this.mete(c)}return null},
  /* por dónde va: hacia ti, a cortarte el paso o, si no te ven, a dar una vuelta por donde te perdieron */
  traza(u,k){let A=k&&this.A2||this.A;if(!u.sg||!this.ve&&u.B)A=u.B;u.P=A&&rumbo(A,u.x,u.z,u.y,u.ya,u.v)||[];u.i=0},
  ronda(u,r0,r1){const l=u.sg?this.ul:u,S=red(1).S;for(let k=0;k<16;k++){const q=S[Math.random()*S.length|0],m=q.p[q.p.length>>1],d=dist2(m[0],m[1],l.x,l.z);if(d<r0||d>r1||!u.sg&&dist2(m[0],m[1],PL.x,PL.z)<50)continue;u.B=arbol(1,m[0],m[1],VEH[5]);u.tB=14;u.tP=0;return}},
  /* lleva el volante: sigue el camino, rodea lo que encuentra y, si te tiene delante, va a ponerse a tu lado sin embestir */
  guia(u,dt){const m=u.m,T=VEH[5],p=PL,P=u.P,v=Math.abs(u.v);m.g=m.a=m.f=m.h=0;if(u.re>0){u.re-=dt;m.f=1;m.g=u.rg;return m}
    const d=dist2(u.x,u.z,p.x,p.z),pv=Math.hypot(p.vx,p.vz),pie=p.mode==='pie',junto=u.sg&&u.ve&&d<24&&Math.abs(p.y-u.y)<4;let A,dr,vm,bn;
    if(junto){const l=Math.min(.6,d/Math.max(8,v+pv));A=[p.x+p.vx*l,p.z+p.vz*l];dr=Math.atan2(A[0]-u.x,A[1]-u.z);bn=Math.abs(wrapA(dr-u.ya));vm=pie?clamp((d-3)*1.4,0,9):Math.max(0,pv+(d-5.2)*.9)}
    else{if(P.length<2){m.h=1;return m}let b=1e9;for(let k=Math.max(0,u.i-2),n=Math.min(P.length,u.i+12);k<n;k++){const q=dist2(P[k][0],P[k][1],u.x,u.z);if(q<b){b=q;u.i=k}}const mi=r=>{let k=u.i,l=0;while(k<P.length-1&&l<r){l+=dist2(P[k][0],P[k][1],P[k+1][0],P[k+1][1]);k++}return P[k]},B=mi(8+v),I=Math.max(1,u.i),J=Math.min(I+1,P.length-1);A=mi(3.2+v*.42);bn=Math.abs(wrapA(Math.atan2(B[0]-u.x,B[1]-u.z)-u.ya));dr=Math.atan2(P[J][0]-P[I-1][0],P[J][1]-P[I-1][1]);vm=99}
    const VM=(u.sg?this.VM[this.e]*this.ca:this.VM[0])*(u.sg&&d>55?1.25:1),O=TRA.O||[];let g=99,mc=1e9,X0=A[0],Z0=A[1];
    for(const of of junto?[0,1.2,-1.2,2.4,-2.4]:[-.9,0,.9,-1.8,1.8,2.7,-2.7]){const X=A[0]+Math.cos(dr)*of,Z=A[1]-Math.sin(dr)*of,L=dist2(X,Z,u.x,u.z)||1,ux=(X-u.x)/L,uz=(Z-u.z)/L;let co=junto?Math.abs(of)*.8:Math.abs(of+.9)*.6,gg=99;for(let t=1,n=Math.min(L+3,15);t<=n;t+=1.2){const x=u.x+ux*t,z=u.z+uz*t,q=pushOut(1,x,z,u.y+.2,T.rc+.1,1.2,T.paso);if(dist2(q[0],q[1],x,z)>.02){co+=t<L?14:3;break}}
      for(const o of O){if(o[3]===u||o[4]!==1||junto&&(o[3]===YO||o[3]===p))continue;const dx=o[0]-u.x,dz=o[1]-u.z,f=dx*ux+dz*uz,l=Math.abs(dx*uz-dz*ux);if(f>-.5&&f<16&&l<T.an+o[2]+.18&&Math.abs(o[5]-u.y)<3){co+=30-f;gg=Math.min(gg,f-T.L/2-o[2])}}if(co<mc){mc=co;X0=X;Z0=Z;g=gg}}
    m.g=clamp(-wrapA(Math.atan2(X0-u.x,Z0-u.z)-u.ya)*2.1,-1,1);vm=Math.min(vm,clamp(VM-bn*(u.sg&&this.e<2?10:8.5),3,VM),Math.sqrt(14*Math.max(0,g-.8)));if(v<vm-.4)m.a=1;else if(v>vm+1&&v>.4)m.f=clamp((v-vm)/4,.35,1);if(vm<.6){m.a=0;if(v>.4)m.f=1;else m.h=1}
    // parado detrás de algo que no se mueve: marcha atrás y a probar por otro lado
    if(!junto&&v<.4&&vm<.6){u.qu+=dt;if(u.qu>2.2){u.qu=0;u.re=1.4;u.rg=u.rn%2?1:-1;if(++u.rn>5)u.mal=1}}else if(v>2)u.qu=0;
    // si no avanza, recula; si no hay manera, se retira y viene otro
    u.tq+=dt;if(u.tq>1.7){const q=dist2(u.x,u.z,u.ax??1e9,u.az??1e9);u.tq=0;u.ax=u.x;u.az=u.z;if(q<.5&&vm>2){if(dist2(u.x,u.z,u.rx??1e9,u.rz??1e9)<9)u.rn++;else u.rn=0;u.rx=u.x;u.rz=u.z;u.re=1.2+Math.min(u.rn,3)*.6;u.rg=u.rn%3===2?0:-m.g||1;if(u.rn>4)u.mal=1}}return m},
  /* ─── un paso ─── */
  paso(dt){const p=PL,c=p.mode==='coche'?YO:null,U=this.U,e=this.e;if(this.ta>0)this.ta-=dt;if(this.tg>0)this.tg-=dt;
    if(c&&p.era===1&&this.activo()){const v=Math.abs(c.v);this.vm=Math.max(this.vm,v);this.tz-=dt;if(this.tz<=0){this.tz=.2;const z=v>2&&this.zona(c.x,c.z);if(z){if(!this.enz&&!e)UI.toast('Por aquí, solo a pie','Sal de los jardines o vendrán los municipales.',3400);this.falta('zona',.045,.2)}this.enz=z;
        if(!e&&v>14.6&&[TRA.L,U].some(L=>L.some(q=>q.tipo===5&&q.era===1&&dist2(q.x,q.z,c.x,c.z)<46&&this.mira(q))))this.falta('corre',.09,.2)}}
    if(this.qt>0)this.qt-=dt;else if(!e)this.f=Math.max(0,this.f-.08*dt);if(!e&&!this.f)this.cu=null,this.vm=0;
    if(this.e){this.du+=dt;this.ca=clamp(1-(this.du-25-this.e*20)/80,.5,1);if(p.era!==1){this.ve=false;this.al=0;this.os+=dt*1.7;if(this.os>this.LIM[this.e])this.libre('siglo');return}
      // quién te ve, y dónde te vieron por última vez
      let ve=false;for(const u of U){if(!u.sg)continue;u.tv-=dt;if(u.tv<=0){u.tv=.2+Math.random()*.08;u.ve=this.mira(u)}if(u.ve)ve=true}if(ve)this.av=0;else if(this.av>0){/* si no te mueves de donde ha sido, acaban llegando */if(this.du>60||dist2(p.x,p.z,this.avP.x,this.avP.z)>12)this.av-=dt;ve=true}if(ve)this.ul=this.yo();this.ve=ve;this.os=ve?0:this.os+dt;if(this.os>this.LIM[this.e]){this.libre('escondido');return}
      this.tA-=dt;if(this.tA<=0){const l=this.ul,A=this.A;this.tA=.8;if(!A||dist2(A.x,A.z,l.x,l.z)>5)this.A=arbol(1,l.x,l.z,VEH[5],l.y);const v=Math.hypot(l.vx,l.vz);this.A2=ve&&v>5&&U.length>1?arbol(1,l.x+l.vx*2.8,l.z+l.vz*2.8,VEH[5]):null}
      this.tN-=dt;if(this.tN<=0&&U.filter(u=>u.sg).length<this.e){const u=this.nueva();this.tN=u?1.6:.3;this.fa=u?0:Math.min(12,this.fa+1)}
      // te alcanzan si te quedas parado a su lado
      const pie=p.mode==='pie',pa=pie||(c?Math.abs(c.v):Math.hypot(p.vx,p.vz))<2.6,ya=pa&&U.some(u=>{const d=dist2(u.x,u.z,p.x,p.z);return u.sg&&u.ve&&Math.abs(u.y-p.y)<2.5&&(d<(pie?4.4:6.4)||u.pq>1&&d<(pie?8:Math.min(34,10+u.pq*6)))});this.al=ya?this.al+dt:Math.max(0,this.al-dt*1.5);if(this.al>2.4){this.multa();return}}
    if(p.era!==1)return;
    for(let i=U.length-1;i>=0;i--){const u=U[i],d=dist2(u.x,u.z,p.x,p.z),k=U.indexOf(u);
      // los que han acabado se van, y desaparecen cuando no miras
      if(!u.sg)u.sale+=dt;if((u.mal||(u.sg?d>240:d>42||u.sale>30))&&(d>95||!TRA.seve(u.x,u.y+1,u.z))){U.splice(i,1);continue}
      if(u.B){u.tB-=dt;if(this.ve&&u.sg)u.B=null,u.tP=0;else if(u.tB<0||dist2(u.x,u.z,u.B.x,u.B.z)<9)this.ronda(u,u.sg?16:30,u.sg?74:200)}else if(!u.sg||!this.ve&&dist2(u.x,u.z,this.ul.x,this.ul.z)<11)this.ronda(u,u.sg?16:30,u.sg?74:200);
      u.tP-=dt;if(u.tP<=0){u.tP=.9+Math.random()*.2;this.traza(u,k)}u.pq=Math.abs(u.v)<.7?(u.pq||0)+dt:0;u.sirena=u.sg&&(this.ve||this.os<3)?.4:0;conduce(u,dt,this.guia(u,dt));
      for(const L of RUEDAN)for(const q of L)if(q!==u&&q!==YO&&Math.abs(q.x-u.x)<8&&Math.abs(q.z-u.z)<8)chocan(u,q)}},
  /* ─── finales ─── */
  limpia(t=0){this.e=this.f=this.os=this.al=this.vm=0;this.ve=false;this.cu=null;this.ta=t;this.A=this.A2=null;if(PL.era!==1)this.U.length=0;for(const u of this.U){u.sg=0;u.ve=false;u.B=null;u.sale=0}},
  libre(q){this.fin=q;this.limpia(4);AU.sfx('ok');UI.toast(...{escondido:['Los has despistado','Han dejado de buscarte.'],pintado:['Como nuevo','Buscan un coche de otro color.'],siglo:['Aquí no llegan','En el siglo XV no hay municipales. Cuando vuelvas, se habrán olvidado.']}[q],4200)},
  multa(){const c=this.cu||{},e=this.e,W={sustos:c.sustos||0,golpes:(c.golpes||0)*1.5,zona:c.zona||0,corre:c.corre||0},q=Object.keys(W).sort((a,b)=>W[b]-W[a])[0];this.mu={e,q,pide:e*10,paga:Math.min(AJ.mon,e*10),v:Math.round(this.vm*3.6)};if(YO){YO.vx=YO.vz=0}AVI('silbato',PL);UI.ve('multa')},
  paga(){const m=this.mu;if(!m)return;this.mu=null;this.fin='multa';MON.suma(-m.paga);this.limpia(9);UI.cierra()},
  /* ─── dibujo ─── */
  pinta(){if(!this.e||PL.era!==1)return;for(const u of this.U)if(u.sg)SEN.pon(this.ve?'alto':'duda',u.x,u.y+2.75,u.z,.72,this.ve?2:0)},
  /* marcador de estrellas */
  marca(){const b=$('avi'),e=this.e,si=!UI.modal&&(e>0||this.f>.30);if(b.hidden===si){b.hidden=!si;document.body.classList.toggle('persigue',si)}if(!si)return;[...b.querySelectorAll('i')].forEach((q,i)=>{const p=e>i?100:e===i&&this.f>i?Math.round((this.f-i)*100):0;if(q._p!==p){q._p=p;q.style.setProperty('--p',p+'%')}});b.classList.toggle('busca',e>0&&!this.ve);b.classList.toggle('pilla',this.al>.25);const l=Math.max(1,Math.ceil((this.LIM[e]-this.os)/(PL.era===1?1:1.7)));UI.pon(b.lastElementChild,!e?'Con cuidado':this.al>.25?'¡Alto!':this.av>0?'Vienen':this.ve?'Te siguen':PL.era===1?`Escondido: ${l}`:`A salvo en ${l}`)}};
RUEDAN.push(MUN.U);
VEC.agente={n:'Carmen',r:'municipal',k:1,col:['#8fb7e0','#16305e','#3a2418','#16305e','#e3b08a','#ffcf1a']};
/* quienes van dentro del coche */
const AGENTE=[{k:0,col:['#8fb7e0','#16305e','#2a1c14','#16305e','#d9a176','#ffcf1a']},{k:1,col:VEC.agente.col}];
/* con gorra */
const gorra=s=>s.replace('</svg>',TR('M14.500 20C15 8 22 4.500 30 4.500S45 8 45.500 20z','#16305e')+TR('M14.500 16.500h31V21h-31z','#ffcf1a')+Array.from({length:4},(_,i)=>TR(`M${14.500+i*8} 16.500h4v2.250h-4zM${18.500+i*8} 18.750h${i<3?4:3}V21h-${i<3?4:3}z`,'#16305e')).join('')+TR('M16 21q14 5.500 28 0l1.500 2.500q-15.500 5-31 0z','#0d1f40')+OV(30,11.500,2.600,2.600,'#ffcf1a')+'</svg>');
UI.h_multa=()=>{const m=MUN.mu,t={sustos:'Has hecho saltar a media calle. La gente no es un obstáculo: despacio.',golpes:'Vas dando topetazos por ahí. Esto no son coches de choque.',zona:'Por los jardines se pasea, pero a pie.',corre:`Ibas a ${m.v} por hora delante de nosotros. Aquí el tope son 50.`}[m.q],f=m.pide-m.paga;
  return`<header class="qui"><i>${gorra(vecino(VEC.agente,1))}</i><h2>¡Alto!<small>${VEC.agente.n}, ${VEC.agente.r}</small></h2></header><div class="cuer"><p class="dic">${t}</p><ul class="dat"><li>${m.paga?`${pesa(m.paga)} de multa`:'No llevas monedas: por esta vez, solo un aviso'}</li>${m.paga&&f?`<li>Los otros ${f} te los perdonan</li>`:''}</ul></div><div class="dir"><button class="fle pri" data-f="multa">${m.paga?'Pagar y seguir':'Iré despacio'}</button></div>`};
