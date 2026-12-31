/* ───────── encargos: diez, cada uno con quien lo pide, sus paradas, su reloj y su paga ───────── */
/* gente con nombre: k 0 hombre, 1 mujer; col = [camisa, pantalón, pelo, extra, piel, extra] */
const VEC={
 rosario:{n:'Rosario',r:'panadera',k:1,col:['#f6f3ea','#8a4a5a','#6b4a2c','#f0e2c0','#f1c7a3','#ffffff']},paco:{n:'Paco',r:'taxista',k:0,col:['#dfe5ea','#2f3a55','#3a2a20','#f0e2c0','#d9a176','#7a4a2a']},
 rafael:{n:'Rafael',r:'panadero',k:0,col:['#fbf8f0','#5a5f68','#8a8a88','#f0e2c0','#e3b08a','#7a4a2a']},churrera:{n:'Lola',r:'churrera',k:1,col:['#d8473a','#3a4660','#2a1c14','#f0e2c0','#e3b08a','#ffffff']},
 yusuf:{n:'Yusuf',r:'mensajero',k:0,col:['#8a4a32','#e9dcc0','#2a1c14','#f7f2e4','#c98f66','#d9a93a']},salma:{n:'Salma',r:'cabrera',k:1,col:['#6a8f5a','#e9dcc0','#3a2318','#e9d9b0','#c98f66','#b5452e']},
 v1:{k:1,col:['#e0a53c','#f2ede0','#a8703a','#f0e2c0','#f4d2b4','#7a4a2a']},v2:{k:0,col:['#4f8a72','#c9b48c','#b0b0ae','#f0e2c0','#e3b08a','#7a4a2a']},v3:{k:1,col:['#7a5ca0','#2c2c32','#2a1c14','#f0e2c0','#a86f49','#7a4a2a']},
 m1:{k:0,col:['#3a6ea5','#c9b48c','#4a3020','#f0e2c0','#f1c7a3','#7a4a2a']},m2:{k:1,col:['#c94f3a','#3a4660','#1a1412','#f0e2c0','#c98f66','#7a4a2a']},m3:{k:0,col:['#f0c14b','#5a4a3a','#b0b0ae','#f0e2c0','#e3b08a','#7a4a2a']},m4:{k:1,col:['#d98fa0','#f2ede0','#8a6a42','#f0e2c0','#f4d2b4','#7a4a2a']},
 z1:{k:0,col:['#3f6f6a','#e9dcc0','#2a1c14','#d9a93a','#a86f49','#7a4a2a']},z2:{k:1,col:['#b5623a','#e9dcc0','#2a1c14','#f7f2e4','#c98f66','#2f6f6a']},z3:{k:0,col:['#54688a','#e9dcc0','#1a1412','#f7f2e4','#c98f66','#b5452e']}};
/* q: quién lo pide (nombre de VEC, o números de AVS por orden: el primero que no seas tú) · ve: vehículo que presta · paga y prop: monedas y propina ·
   t: segundos para la propina entera · lim: segundos de una carrera · cuida: cada golpe resta propina · cosa: lo que se puede caer
   pasos → t: va (parar), sube y deja (viajeros), cabra, foto o arcos · e: época (hoy si no se dice) · p: plano · x: lo que hay que hacer · d: lo que te dicen */
const ENCARGOS=[
 {id:'pan',n:'Pan recién hecho',q:'rosario',e:1,p:[520,1003],ve:1,paga:40,prop:20,t:210,d:'El pan acaba de salir del horno y hay cuatro puertas esperando. La furgoneta está cargada: llévalo antes de que se enfríe.',f:'Cuatro puertas y cuatro hogazas. Mañana, a la misma hora.',
  pasos:[{t:'va',p:[377,916],q:'m1',x:'Lleva el pan a la plaza del Socorro',d:'¡Todavía quema!'},{t:'va',p:[421,606],q:'m2',x:'Ahora, a Santa Cecilia',d:'Huele desde la otra calle.'},{t:'va',p:[502,731],q:'m3',x:'Siguiente puerta: el Templete',d:'Dos hogazas, gracias.'},{t:'va',p:[557,788],q:'m4',x:'La última: Posada de las Ánimas',d:'Justo para el desayuno.'}]},
 {id:'churros',n:'Churros para todos',q:[3,4],e:1,p:[412,1000],paga:45,prop:24,t:150,cuida:1,cosa:['churro','churros',12],d:'He invitado a churros a medio barrio. Recógelos en la plaza de la Oscuridad y repártelos calientes. Ojo con los golpes, que se caen.',f:'Aún queman. Así da gusto desayunar.',
  pasos:[{t:'va',p:[556,694],q:'churrera',x:'Recoge los churros en la plaza de la Oscuridad',d:'Doce churros recién hechos. ¡Que no se caigan!',cero:1},{t:'va',p:[723,813],q:'m2',x:'Un puñado para los Ocho Caños',d:'Con chocolate, mejor.'},{t:'va',p:[412,1000],q:'suyo',x:'El resto, a la plaza de toros',d:'¡Por fin!'}]},
 {id:'taxi',n:'Tres viajeros',q:'paco',e:1,p:[668,1001],ve:4,paga:50,prop:25,cuida:1,d:'Me he torcido el tobillo y tengo tres viajeros esperando. ¿Los llevas tú? Con suavidad, que dan propina.',f:'Los tres han llegado, y contentos. Te debo una.',
  pasos:[{t:'sube',p:[728,1017],q:'v1',x:'Recoge a la viajera del Museo Lara',d:'A los Baños Árabes, por favor.'},{t:'deja',p:[850,868],x:'Llévala a los Baños Árabes',d:'¡Qué cuesta! Gracias.'},{t:'sube',p:[783,878],q:'v2',x:'Te esperan en la Puerta de Felipe V',d:'A Santa María la Mayor. Sin prisa.'},{t:'deja',p:[924,1096],x:'A Santa María la Mayor',d:'Un viaje muy fino.'},{t:'sube',p:[938,1045],q:'v3',x:'Última viajera: Museo del Bandolero',d:'¿Llegamos a la plaza de toros?'},{t:'deja',p:[412,1000],x:'Cruza el puente hasta la plaza de toros',d:'¡Llegamos! Quédate la vuelta.'}]},
 {id:'boda',n:'Tarde a la boda',q:[4,3],e:1,p:[502,731],ve:4,paga:50,prop:30,t:150,cuida:1,d:['La boda es en el Espíritu Santo y empieza ya. Tú conduce, que yo me abrocho las perlas por el camino.','La boda es en el Espíritu Santo y empieza ya. Tú conduce, que yo me hago el nudo de la corbata por el camino.'],f:'Las campanas han sonado justo al entrar.',
  pasos:[{t:'sube',p:[502,731],q:'suyo',x:'Acerca el taxi',d:'¡Arranca!',cero:1},{t:'deja',p:[1150,1083],x:'A la iglesia del Espíritu Santo',d:'¡Por los pelos! Estás invitado.'}]},
 {id:'vuelta',n:'La vuelta al Mercadillo',q:[2,1],e:1,p:[300,985],ve:3,paga:45,prop:25,lim:150,d:'He puesto arcos por todo el barrio. Con la moto se puede dar la vuelta en dos minutos. ¿A que no?',f:'¡Vaya vuelta! Mañana los pongo más lejos.',pasos:[{t:'arcos',v:[[200,975],[75,640],[92,622],[345,606],[391,762],[425,909],[440,1000]],x:'Pasa por todos los arcos'}]},
 {id:'correo',n:'El correo de la alcazaba',q:'yusuf',e:2,p:[770,925],ve:3,paga:50,prop:25,lim:85,d:'Traigo una carta para la alcazaba y mi caballo cojea. Cierran las puertas enseguida: ¿la llevas tú en este?',f:'La carta ha llegado antes que el sol a poniente.',pasos:[{t:'arcos',e:2,v:[[850,1036],[985,1066],[1090,1066],[1160,1106]],x:'Galopa hasta la alcazaba'}]},
 {id:'postales',n:'Cuatro postales',q:[5,0],e:1,p:[304,1050],paga:50,prop:15,d:'Quiero cuatro fotos para el álbum de Ronda. Acércate a cada sitio, encuádralo bien y dispara. La última, desde el fondo del Tajo.',f:'Para enmarcarlas. Las tienes en el álbum.',
  pasos:[{t:'foto',p:[300,1130],a:[285,1260,92],n:'Balcón de la Alameda',x:'La sierra, desde el balcón de la Alameda'},{t:'foto',p:[395,985],a:[403,1006,107],n:'Plaza de Toros',x:'La portada de la plaza de toros'},{t:'foto',p:[944,1116],a:[950,1084,111],n:'Ayuntamiento',x:'El Ayuntamiento, detrás de la fuente'},{t:'foto',p:[598,1116],a:[588,1010,62],n:'Puente Nuevo',x:'El Puente Nuevo, desde el fondo del Tajo'}]},
 {id:'antes',n:'Antes y ahora',q:[0,1],e:1,p:[936,1126],paga:55,prop:15,d:'La misma foto en dos siglos: te pones en el sitio, disparas, cambias de siglo y repites. Son tres sitios.',f:'Tres sitios y seis siglos de diferencia. Míralas juntas en el álbum.',
  pasos:[{t:'foto',p:[949,1121],a:[922,1091,115],n:'La plaza, hoy',x:'Santa María, hoy'},{t:'foto',e:2,p:[949,1121],a:[922,1091,115],n:'La plaza, en el siglo XV',x:'Cambia de siglo y repite: ahí está la mezquita'},{t:'foto',p:[1206,1158],a:[1203,1135,87],n:'Almocábar, hoy',x:'La Puerta de Almocábar, hoy'},{t:'foto',e:2,p:[1206,1158],a:[1203,1135,87],n:'Almocábar, en el siglo XV',x:'Y la misma puerta, en el siglo XV'},{t:'foto',p:[796,905],a:[783,878,69],n:'Puerta de Felipe V, hoy',x:'La Puerta de Felipe V, hoy'},{t:'foto',e:2,p:[796,905],a:[781,876,68],n:'Puerta del Puente, en el siglo XV',x:'En el siglo XV era la Puerta del Puente'}]},
 {id:'harina',n:'Harina del siglo XV',q:'rafael',e:1,p:[802,1090],ve:1,paga:60,prop:25,t:300,d:'Me he quedado sin harina, y en el siglo XV muelen la mejor. Son tres sacos. Allí la furgoneta será una carreta: ni la mires raro.',f:'Pan de hoy con harina de hace seis siglos.',
  pasos:[{t:'va',e:2,p:[948,1106],q:'z1',x:'Pasa al siglo XV y recoge el primer saco en el zoco',d:'Harina de trigo duro.'},{t:'va',e:2,p:[1160,1106],q:'z2',x:'Segundo saco: la alcazaba',d:'De la despensa del gobernador.'},{t:'va',e:2,p:[858,1012],q:'z3',x:'Tercer saco: el alminar de San Sebastián',d:'¿Un carro sin caballo? No me lo creo.'},{t:'va',p:[802,1090],q:'suyo',x:'Vuelve a tu siglo con la harina',d:'¡Al horno!'}]},
 {id:'cabras',n:'Cabras en la plaza',q:'salma',e:2,p:[430,960],libre:1,ve:2,paga:60,prop:20,t:330,d:'Cuatro cabras se me han colado en tu siglo. Búscalas, toca la bocina para que suban y tráelas a su prado.',f:'Las cuatro, y ninguna con multa.',
  pasos:[{t:'cabra',p:[377,905],x:'Vuelve a tu siglo: hay una cabra en la plaza del Socorro'},{t:'cabra',p:[216,990],x:'Otra, en la Merced'},{t:'cabra',p:[421,606],x:'Otra, comiéndose las flores de Santa Cecilia'},{t:'cabra',p:[556,694],x:'La última, en la plaza de la Oscuridad'},{t:'va',e:2,p:[430,960],libre:1,q:'suyo',x:'Devuélvelas a su prado, en el siglo XV',d:'¡Venid, venid!'}]}];
/* ───── sitios ───── */
/* un sitio del plano pegado a la calle: centro para pararse, y acera para quien espera */
const LUG=new Map;
function lugar(e,p,libre){const k=e+'|'+p+'|'+(libre||'');let l=LUG.get(k);if(l)return l;const X=p[0]-OX,Z=p[1]-OZ;let x0=X,z0=Z,ya=0,w=6;if(!libre){const T=e===1?VEH[1]:ANT.carreta,F=pega(e,X,Z,null,T)||pega(e,X,Z,null,PIES),a=F.q.c[F.i-1],b=F.q.c[F.i];if(F.d<34){x0=F.x;z0=F.z;ya=Math.atan2(b[0]-a[0],b[1]-a[1]);w=F.q.w}}
  // si un árbol taparía la señal, unos metros más allá
  const lx=Math.cos(ya),lz=-Math.sin(ya);let mej=null;for(const d of libre?[0]:[0,3,-3,6,-6,9,-9]){const x=x0+Math.sin(ya)*d,z=z0+Math.cos(ya)*d,y=groundY(e,x,z,(deckY(e,x,z)??hAt(x,z))+.4,.6);if(d&&(insideSolid(e,x,z,y+.05)||pega(e,x,z,y,PIES).d>1.4))continue;const s0=(X-x)*lx+(Z-z)*lz<0?-1:1;
    for(const s of[s0,-s0]){const h=libre?5:hueco(e,x,z,y,lx*s,lz*s,5.5)[0],o=Math.max(1.1,Math.min(h-.5,Math.max(1.7,w/2+.5),4.4)),gx=x+lx*o*s,gz=z+lz*o*s,n=(copa(e,gx,gz,2.3)?6:0)+Math.max(0,1.7-o)*4+(s===s0?0:1)+Math.abs(d)*.25;if(!mej||n<mej.n)mej={n,x,y,z,gx,gz}}}
  const{x,y,z,gx,gz}=mej,gy=groundY(e,gx,gz,y+.5,.6);l={x,z,y,ya,w,e,r:clamp(w/2,3.1,4.6),g:{x:gx,z:gz,y:gy,ya:Math.atan2(x-gx,z-gz)}};LUG.set(k,l);return l}
/* arcos por el camino que pasa por unos puntos, uno cada tantos metros */
function pasoArcos(e,V,T,cada=92){const O=[];let l=0,sig=cada*.55;for(let i=1;i<V.length;i++){const a=V[i-1],b=V[i],A=arbol(e,b[0]-OX,b[1]-OZ,T),P=A&&rumbo(A,a[0]-OX,a[1]-OZ,null,0,0);if(!P)continue;for(let k=1;k<P.length;k++){const s=dist2(...P[k-1],...P[k]);while(s>.01&&l+s>=sig){const u=(sig-l)/s;O.push({x:lerp(P[k-1][0],P[k][0],u),z:lerp(P[k-1][1],P[k][1],u),ya:Math.atan2(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1])});sig+=cada}l+=s}if(i===V.length-1){const p=P[P.length-1],q=P[P.length-2]||p;if(O.length&&dist2(O[O.length-1].x,O[O.length-1].z,...p)<cada*.45)O.pop();O.push({x:p[0],z:p[1],ya:Math.atan2(p[0]-q[0],p[1]-q[1])})}}
  for(const o of O){o.y=groundY(e,o.x,o.z,(deckY(e,o.x,o.z)??hAt(o.x,o.z))+.4,.6);const c=Math.cos(o.ya),s=-Math.sin(o.ya),h=hueco(e,o.x,o.z,o.y,c,s,4.6)[0],r=hueco(e,o.x,o.z,o.y,-c,-s,4.6)[0],m=(h-r)/2;o.x+=c*m;o.z+=s*m;o.w=clamp(h+r-.5,2.6,8.6)}O.l=l;return O}
/* deja un vehículo al lado de quien lo presta */
function presta(t,e,l){if(YO&&YO.tipo===t)return YO;for(const c of COC)if(c.tipo===t&&c.era===e&&dist2(c.x,c.z,l.x,l.z)<17&&Math.abs(c.y-l.y)<3)return c;const T=e===2?ANT[VEH[t].past]:VEH[t];let c=COC.find(q=>q.pr&&q.tipo===t);if(!c){c=nuevoCoche({tipo:t,era:e,pr:1,col:COLOR(t)});COC.push(c)}
  let q=null;const s=Math.sin(l.ya),k=Math.cos(l.ya);for(const d of[7.5,-7.5,11,-11,15,-15,20,-20,0]){const x=l.x+s*d,z=l.z+k*d;q=aparcado(e,x,z,T,T.an*2+2.2)||calle(e,x,z,l.ya,T,30);if(q&&dist2(q.x,q.z,l.x,l.z)<30&&!hayCoche(e,q.x,q.z,5.4,c)&&dist2(q.x,q.z,l.g.x,l.g.z)>T.L*.5+.8)break;if(d)q=null}
  if(!q)q={x:l.x,y:l.y,z:l.z,ya:l.ya};Object.assign(c,{era:e,x:q.x,y:q.y,z:q.z,ya:q.ya,vx:0,vy:0,vz:0,v:0,w:0,pi:0,ro:0,suelo:true,abo:0,aboT:0,bien:null,quieto:0,sirena:0});c.pi=-Math.atan2(_piso(c,T,T.ej[0],0)-_piso(c,T,T.ej[1],0),T.ej[0]-T.ej[1]);estallido(c.x,c.y+1,c.z,['#ffffff','#ffcf1a','#7fc4ff'],14,3,.14,2);return c}
/* ───── gente que espera en su sitio ───── */
const nuevoFijo=(q,g,e,o={})=>Object.assign({av:-1,k:0,col:null,e,x:g.x,z:g.z,y:g.y,x0:g.x,z0:g.z,ya:g.ya,ya0:g.ya,fie:0,sus:0},typeof q==='number'?{av:q}:VEC[q],o);
const FIJ={L:[],pinta(dt,G){const p=PL;for(const g of G){if(g.e!==p.era||g.oculto)continue;const d=dist2(g.x,g.z,p.x,p.z);if(d>100||Math.abs(g.y-p.y)>30)continue;if(dt>0){let m=false;for(const c of TRA.cerca)if(c.era===g.e&&Math.abs(c.y-g.y)<2&&fueraDe(c,g,.34))m=true;if(m&&g.sus<=0){g.sus=.45;AVI('uy',g)}if(g.sus>0)g.sus-=dt;else if(dist2(g.x,g.z,g.x0,g.z0)>.05&&!hayCoche(g.e,g.x0,g.z0,2.6)){const k=Math.min(1,dt*2);g.x+=(g.x0-g.x)*k;g.z+=(g.z0-g.z)*k}
      const w=d<14?Math.atan2(p.x-g.x,p.z-g.z):g.ya0;g.ya+=wrapA(w-g.ya)*Math.min(1,dt*4);if(g.fie>0)g.fie-=dt}
     const y=g.y+(g.sus>0?Math.sin(clamp(g.sus/.45,0,1)*Math.PI)*.5:0),sp=g.fie>0?7:d<5.5?4:g.lla&&d<46?1:0;
     if(g.av>=0){const a=AVS[g.av],v=g.e===2?a.past:a.now,M=PM[v[0]],i=M.m.count;if(i<M.n){put(M,i,g.x,y,g.z,g.ya,a.s,g.x,0,sp,0,v[1]);M.m.count++;M.m.instanceMatrix.needsUpdate=true;M.po.needsUpdate=M.c1.needsUpdate=M.c2.needsUpdate=true}}
     else{const M=NPC[g.e].mesh[g.k],i=M.m.count;if(i<M.n){put(M,i,g.x,y,g.z,g.ya,1,g.x,0,sp,0,g.col);M.m.count++}}}}};
/* ───── el encargo en curso ───── */
const tiempoTxt=s=>{s=Math.max(0,Math.ceil(s));return(s/60|0)+':'+String(s%60).padStart(2,'0')};
const ENC={a:null,O:[],G:[],no:null,noT:0,ult:null,cab:[],
  hechos(){return ENCARGOS.filter(d=>AJ.hec[d.id]).length},
  /* nadie se encarga cosas a sí mismo, ni a quien ya anda por la calle con ese personaje */
  quien(d){return Array.isArray(d.q)?d.q.find(i=>i!==PL.av&&!AMI.hay(i))??d.q.find(i=>i!==PL.av):d.q},
  nombre(d){const q=this.quien(d);return typeof q==='number'?AVS[q].n:VEC[q].n},
  oficio(d){const q=this.quien(d);return typeof q==='number'?(AVS[q].r||''):VEC[q].r||''},
  texto(d){return Array.isArray(d.d)?d.d[Array.isArray(d.q)?d.q.indexOf(this.quien(d)):0]:d.d},
  /* quien pide cada encargo, en su sitio */
  ini(){this.O=ENCARGOS.map(d=>{const l=lugar(d.e,d.p,d.libre),q=this.quien(d);return{d,l,g:nuevoFijo(q,l.g,d.e,{lla:1})}})},
  /* si cambias de personaje, nadie se encarga cosas a sí mismo */
  cambia(){for(const o of this.O){const q=this.quien(o.d);if(typeof q==='number')o.g.av=q}},
  sitioDe(d){return this.O.find(o=>o.d===d)},
  siguiente(){const p=PL;let b=null,m=1e9;for(const o of this.O)if(!AJ.hec[o.d.id]&&o.d!==this.ult){const q=dist2(o.l.x,o.l.z,p.x,p.z)+(o.d.e===2?260:0);if(q<m){m=q;b=o}}return b&&b.d},
  llevame(d){const o=this.sitioDe(d);DEST.pon({x:o.l.x,z:o.l.z,y:o.l.y,e:d.e,n:d.n,r:o.l.r,ico:d.id,enc:d})},
  /* lo que hay a mano: hablar con alguien o hacer la foto */
  mano(p){const v=p.mode==='pie'?0:p.mode==='ride'?Math.hypot(p.vx,p.vz):YO?Math.abs(YO.v):9,a=this.a;if(v>1.4)return null;
    if(a){const s=a.s;if(s&&s.t==='foto'&&this.enSitio&&!FOTO.pide&&!this.fotoT){if(p.mode!=='pie')return{lab:'Baja para hacer la foto',f:()=>YO||p.mode==='coche'?baja():apea(),enc:'postales'};if(FOTO.k<.8)return null;const q=FOTO.mira(a.l.a);if(!q)return{lab:'Hacer la foto',f:()=>this.foto(),enc:'postales'};return{lab:q<0?'Gira la cámara a la izquierda':'Gira la cámara a la derecha',f:()=>AU.sfx('no'),enc:'postales',gira:q}}return null}
    let b=null,m=p.mode==='pie'?3.6:7.5;for(const o of this.O){if(o.d.e!==p.era||Math.abs(o.g.y-p.y)>2.5||this.no===o.d&&this.noT>0)continue;const d=dist2(o.g.x,o.g.z,p.x,p.z);if(d<m){m=d;b=o}}return b&&{lab:'Hablar con '+this.nombre(b.d),f:()=>MUN.e?(AU.sfx('no'),UI.toast('Ahora no','Primero despista a los municipales.',2800)):this.ofrece(b.d),enc:'habla'}},
  ofrece(d){this.of=d;AU.sfx('ok');UI.ve('encargo')},luego(){this.no=this.of;this.noT=9;UI.cierra()},
  empieza(d){if(!d)return;MUN.f=0;const o=this.sitioDe(d),a=this.a={d,i:-1,t:0,gol:0,cae:0,co:null,j:0,bien:0};this.of=null;this.G=[];this.cab=[];this.pas=null;UI.cierra();if(d.ve!==undefined)a.co=presta(d.ve,d.e,o.l);for(const q of this.O)q.g.oculto=false;AU.sfx('seal');this.sigue()},
  sigue(){const a=this.a;if(!a)return;a.i++;const s=a.s=a.d.pasos[a.i];this.enSitio=false;if(!s){this.cumple();return}const e=s.e||1;
    if(s.t==='arcos'){a.L=pasoArcos(e,[a.d.p,...s.v],e===2?ANT[VEH[a.d.ve].past]:VEH[a.d.ve]);a.j=0;a.l=a.L[0]}
    else{a.l=lugar(e,s.p,s.libre||s.t==='foto');if(s.t==='foto')a.l=Object.assign({},a.l,{r:3.4,a:s.a});
      if(s.t==='cabra')a.cb={x:a.l.x,z:a.l.z,y:a.l.y,ya:Math.random()*6,ph:0,g:0,t:0,col:[[1,1,1],[.62,.42,.28],[.32,.29,.28],[.86,.78,.66]][a.i%4]};
      if(s.q&&s.q!=='suyo')this.G.push(a.g=nuevoFijo(s.q,a.l.g,e,{lla:1}));else a.g=s.q==='suyo'?this.sitioDe(a.d).g:null}
    this.guia()},
  /* a dónde toca ir ahora: al vehículo, a cambiar de siglo o a la parada */
  meta(){const a=this.a;if(!a||!a.s)return null;if(a.d.ve!==undefined&&!(YO&&YO.tipo===a.d.ve)){if(a.co.due)a.co=presta(a.d.ve,a.d.e,this.sitioDe(a.d).l);const c=a.co,T=VEH[a.d.ve];return{x:c.x,z:c.z,y:c.y,e:c.era,r:3,ico:'coche',n:c.era!==PL.era?T.tu+' está en el otro siglo':'Sube '+cara(c).su,co:c}}
    return{x:a.l.x,z:a.l.z,y:a.l.y,e:a.s.e||1,r:a.l.r,ico:a.d.id,n:a.s.x}},
  /* cuando ya estás en el sitio y falta un gesto */
  gesto(){const a=this.a,b=a&&a.cb;return b&&!b.sal&&YO&&YO.era===1&&dist2(b.x,b.z,PL.x,PL.z)<16?'Toca la bocina para que suba':''},
  guia(){const m=this.meta();if(m)DEST.pon(m);this.ml=m&&m.co?'co'+m.e:'p'+this.a.i+'|'+this.a.j},
  hecho(txt){const a=this.a;AU.sfx('coin');if(a.g){a.g.fie=3.2;a.g.lla=0}if(txt)UI.dice(txt)},
  paso(dt){const p=PL,a=this.a;if(this.noT>0)this.noT-=dt;FOTO.apunta(a&&a.s&&a.s.t==='foto'&&(this.enSitio||this.fotoT>0)&&p.mode==='pie'&&Math.hypot(p.vx,p.vz)<1.6&&(a.s.e||1)===p.era?a.l.a:null,dt);
    if(!a){if(this.G.length&&!this.G.some(g=>dist2(g.x,g.z,p.x,p.z)<60)){this.G=[];for(const o of this.O)o.g.oculto=false}const g=DEST.d;if(g&&(g.enc||g.punto)&&dist2(p.x,p.z,g.x,g.z)<Math.max(6,g.r+1.5)&&g.e===p.era){DEST.quita()}return}
    if(YO&&YO.tipo===a.d.ve)a.co=YO;a.t+=dt;const m=this.meta(),k=m.co?'co'+m.e:'p'+a.i+'|'+a.j;if(k!==this.ml)this.guia();this.enSitio=false;if(m.co){DEST.d.x=m.x;DEST.d.z=m.z;if(!a.i&&!a.j)a.t=0;return}
    const s=a.s,l=a.l,e=s.e||1,c=p.mode==='coche'?YO:null,v=c?Math.abs(c.v):Math.hypot(p.vx,p.vz);if(a.d.lim&&a.t>a.d.lim){this.falla();return}if(e!==p.era)return;const d=dist2(p.x,p.z,l.x,l.z),al=Math.abs(p.y-l.y)<3.2;
    if(s.t==='arcos'){if(d<Math.max(3.6,l.w/2+1)&&al){a.j++;AU.sfx('ring');estallido(l.x,l.y+2,l.z,['#ffcf1a','#ffffff'],12,4,.16,2);if(a.j>=a.L.length){this.G=[];this.sigue();return}a.l=a.L[a.j];this.guia()}return}
    this.enSitio=d<l.r+(p.mode==='pie'?.4:0)&&al;
    if(s.t==='cabra'){this.pastora(dt,d);return}if(s.t==='foto')return;
    if(!this.enSitio||v>1.3)return;if(s.cero){a.t=0;a.gol=a.cae=0}
    if(s.t==='sube'){this.pas=a.g;if(a.g===this.sitioDe(a.d).g)a.g.oculto=true;else this.G.splice(this.G.indexOf(a.g),1);if(c)AVI('puerta',c);AU.sfx('ok');UI.dice(s.d)}
    else if(s.t==='deja'){const g=this.pas;this.pas=null;if(c)AVI('puerta',c);if(g){const n=nuevoFijo(g.av>=0?g.av:'v1',l.g,e,{k:g.k,col:g.col});this.G.push(n);a.g=n}this.hecho(s.d)}
    else this.hecho(s.d);this.sigue()},
  /* ─── cabras ─── */
  pastora(dt,d){const a=this.a,b=a.cb,p=PL;if(b.sal){b.sal+=dt/.75;const f=Math.min(1,b.sal),c=YO||p,T=YO?cara(YO):null,X=c.x-Math.sin(c.ya)*1.2,Z=c.z-Math.cos(c.ya)*1.2;b.x=lerp(b.x0,X,f);b.z=lerp(b.z0,Z,f);b.y=lerp(b.y0,c.y+(T?T.as[1]:0),f)+4*1.5*f*(1-f);b.ph+=dt*9;b.g=1;if(f>=1){this.cab.push(b.col);if(YO){YO.sqv-=2.2;AVI('cae',YO,3)}a.cb=null;AU.sfx('coin');UI.dice(['¡Una menos!','Dos a bordo.','Tres. Queda una.','¡Están todas!'][this.cab.length-1]||'');this.sigue()}return}
    b.t-=dt;if(b.t<0){b.t=1.5+Math.random()*3;b.an=Math.random()<.5?1:0;b.w=Math.random()*TAU}// si un coche la ha apartado, vuelve a su sitio
    const le=dist2(b.x,b.z,a.l.x,a.l.z)>2.3,s=le?2:b.an&&d>5?.7:0;b.ya+=wrapA((le?Math.atan2(a.l.x-b.x,a.l.z-b.z):d<9?Math.atan2(p.x-b.x,p.z-b.z):b.w||0)-b.ya)*Math.min(1,dt*(le?6:2.4));const x=b.x+Math.sin(b.ya)*s*dt,z=b.z+Math.cos(b.ya)*s*dt;if(le||dist2(x,z,a.l.x,a.l.z)<2.2){b.x=x;b.z=z}b.y=groundY(1,b.x,b.z,b.y+.4,.5);b.g+=((s?.8:0)-b.g)*Math.min(1,dt*6);b.ph+=s*dt*6;for(const c of TRA.cerca)if(c.era===1)fueraDe(c,b,.45)},
  /* suena la bocina: si hay una cabra cerca, sube */
  pito(){const a=this.a,b=a&&a.cb;if(!b||b.sal||!YO||YO.tipo!==a.d.ve||YO.era!==1||dist2(b.x,b.z,YO.x,YO.z)>11)return false;Object.assign(b,{sal:.001,x0:b.x,y0:b.y,z0:b.z});RUI.bee(b);return true},
  /* ─── golpes: se caen los churros y baja la propina ─── */
  golpe(f){const a=this.a;if(!a||!a.d.cuida||f<3.2||a.i<1&&a.d.cosa||!this.pas&&!a.d.cosa)return;a.gol++;if(a.d.cosa){const n=Math.min(a.d.cosa[2]-1-a.cae,f>8?3:f>5?2:1);if(n>0){a.cae+=n;for(let i=0;i<n*2;i++)CHI.echa(YO.x,YO.y+1.6,YO.z,RN(3),3+Math.random()*2,RN(3),'#c98a3c',.30,1,2);UI.dice(n===1?'¡Se ha caído un churro!':'¡Se han caído '+n+' churros!')}}else UI.dice(['¡Uy!','¡Más suave!','¡Que me despeino!'][a.gol%3])},
  /* ─── final ─── */
  propina(){const a=this.a,d=a.d;let q=1;if(d.t)q*=clamp((d.t*1.35-a.t)/(d.t*.35),0,1);if(d.lim)q*=clamp((d.lim-a.t)/(d.lim*.30),0,1);if(d.cosa)q*=(d.cosa[2]-a.cae)/d.cosa[2];else if(d.cuida)q*=Math.max(0,1-a.gol*.2);return Math.round(d.prop*q)},
  cumple(){const a=this.a,d=a.d,r=AJ.hec[d.id],pr=this.propina(),pa=r?Math.round(d.paga*.4):d.paga;this.ult=d;const F=this.fin={d,pa,pr,t:a.t,rec:!!(d.lim&&(!r||a.t<r.t)),cae:a.cae,gol:a.gol,ya:!!r};AJ.hec[d.id]={n:(r?r.n:0)+1,t:Math.round(Math.min(r?r.t:1e9,a.t)*10)/10,p:Math.max(r?r.p:0,pr)};F.todos=!r&&this.hechos()===ENCARGOS.length;if(F.todos)MON.regala(PINTURAS.length-1);MON.suma(pa+pr);guarda();const o=this.sitioDe(d);o.g.fie=4;this.a=null;this.pas=null;this.cab=[];DEST.quita();AU.sfx('star');const c=YO||PL;for(let i=0;i<34;i++)CHI.echa(c.x+RN(2),c.y+2.4,c.z+RN(2),RN(3.4),3+Math.random()*4,RN(3.4),['#ffcf1a','#ffffff','#0b4fa0','#e2674c'][i%4],.17,1.8,2);this.finT=1.5},
  falla(){const d=this.a.d;this.deja();this.of=d;AU.sfx('no');UI.ve('falla')},
  deja(){this.fotoT=this.finT=0;FOTO.pide=null;if(!this.a)return;this.a=null;this.pas=null;this.cab=[];this.G=[];for(const o of this.O)o.g.oculto=false;DEST.quita()},
  otra(){const d=this.of,o=this.sitioDe(d);UI.cierra();velo(()=>{if(YO)baja();if(PL.mode==='ride')apea();if(PL.era!==d.e){PL.era=d.e;SIGLO.pon(d.e)}placeSafe(o.l.x,o.l.z,o.l.y+.05);this.empieza(d);const c=this.a.co;if(c){PL.x=c.x;PL.z=c.z;sube(c);CAM.yaw=c.ya;CAM.px=1e6}})},
  foto(){const a=this.a,s=a.s;FOTO.dispara(s.n,a.d.id+a.i,s.e||1);this.fotoT=1.1},
  /* ─── dibujo: gente, señales, cabras, diana y arcos ─── */
  pinta(dt){const p=PL,a=this.a,G=this.O.map(o=>o.g).concat(this.G);FIJ.pinta(dt,G);if(!a)for(const o of this.O){if(o.d.e!==p.era||dist2(o.g.x,o.g.z,p.x,p.z)>150)continue;SEN.pon(o.d.id,o.g.x,o.g.y+2.75,o.g.z,.95,DEST.d&&DEST.d.enc===o.d?2:AJ.hec[o.d.id]?1:o.d.e===2?3:0)}
    if(Game.on&&!UI.modal&&dt>0){if(this.finT>0){this.finT-=dt;if(this.finT<=0)UI.ve('hecho')}if(this.fotoT>0){this.fotoT-=dt;if(this.fotoT<=0){this.fotoT=0;this.sigue()}}}
    const d=DEST.d;if(!d||!Game.on||d.e!==p.era||a&&a.s&&a.s.t==='arcos'&&!d.ico.startsWith('coche')||FOTO.k>.15)DIANA.quita();else DIANA.pon(d.x,d.y??p.y,d.z,d.r||4);
    if(a){if(a.s&&a.s.t==='arcos'&&(a.s.e||1)===p.era)for(let k=0;k<3&&a.j+k<a.L.length;k++){const o=a.L[a.j+k];ARCO.pon(o.x,o.y,o.z,o.ya,o.w,k?'#ffffff':'#ffcf1a')}
      const b=a.cb;if(b&&p.era===1&&BIC.cabra){_bq.setFromEuler(_be.set(0,b.ya,0));_b2.compose(_bp.set(b.x,b.y,b.z),_bq,_bs.set(1,1,1));BIC.cabra.pon(_b2,b.ph,b.g,0,.8,Math.sin(UN.uT.value*.7)*.3,b.an||b.sal?.1:-.55,0,b.col);SEN.pon('cabras',b.x,b.y+2.1,b.z,.8,2)}}},
  /* pasajero y cabras, dentro de lo que llevas */
  dentro(B,T,c){const g=this.pas;if(g){const w=c.era===2,as=[-T.as[0],T.as[1],T.as[2]-(T.L>4?.92:.7)];if(g.av>=0){const a=AVS[g.av],v=w?a.past:a.now,M=PM[v[0]],i=M.m.count;sienta(M,i,B,as,a.s,6,c.gir,v[1]);if(i<M.n){M.m.count++;M.m.instanceMatrix.needsUpdate=true;M.po.needsUpdate=M.c1.needsUpdate=M.c2.needsUpdate=true}}else{const M=NPC[c.era].mesh[g.k],i=M.m.count;sienta(M,i,B,[as[0],as[1]-.11,as[2]],1,6,c.gir,g.col);if(i<M.n)M.m.count++}}
    if(this.cab.length&&BIC.cabra){const pa=c.era===2;this.cab.forEach((co,i)=>{const iz=i&1?1:-1,f=i>>1,t=UN.uT.value;_be.set(0,iz*(.35+.2*Math.sin(t*.7+i)),0,'YXZ');_bp.set(iz*(pa?.30:.36),pa?.80:T.as[1]-.32,pa?-.55-f*.95:-.62-f*.62);_b2.compose(_bp,_bq.setFromEuler(_be),_bs.set(1,1,1)).premultiply(B);BIC.cabra.pon(_b2,0,0,0,.7,Math.sin(t*.9+i*2)*.5,.1+.08*Math.sin(t*1.7+i),0,[...co,pa?.72:.62])})}}};
/* ───── cámara de fotos ───── */
const FOTO={pide:null,A:{},k:0,a:null,
  /* al llegar al sitio, la vista pasa a los ojos de quien juega y levanta la mirada hacia lo que hay que fotografiar */
  apunta(a,dt){if(a&&!this.a){this.p0=CAM.pit;const x=a[0]-OX-PL.x,z=a[1]-OZ-PL.z;this.pt=clamp(-Math.atan2(a[2]-PL.y-1.5,Math.hypot(x,z))*.8,-.6,.5)}if(!a&&this.a){CAM.pit=this.p0;PL.hide=PL.mode==='coche'}this.a=a;this.k=clamp(this.k+(a?dt*2.6:-dt*3.5),0,1);if(a){CAM.man=1;if(this.pt!==null){CAM.pit+=(this.pt-CAM.pit)*Math.min(1,dt*5);if(Math.abs(this.pt-CAM.pit)<.02)this.pt=null}}else if(this.k===0)this.pt=null;document.body.classList.toggle('visor',!!a&&this.k>.7)},
  camara(){const k=this.k*this.k*(3-2*this.k);if(!k)return;const s=AVS[PL.av].s||1,h=PL.y+1.60*s,c=Math.cos(CAM.pit),d=cam.getWorldDirection(_dv),x=Math.sin(CAM.yaw)*c,y=-Math.sin(CAM.pit),z=Math.cos(CAM.yaw)*c;cam.position.lerp(_fv.set(PL.x+x*.12,h,PL.z+z*.12),k);cam.lookAt(cam.position.x+lerp(d.x,x,k),cam.position.y+lerp(d.y,y,k),cam.position.z+lerp(d.z,z,k));if(this.a)PL.hide=k>.45;const f=innerWidth<innerHeight?66:50;cam.fov+=(f-cam.fov)*k;cam.updateProjectionMatrix()},
  carga(){try{this.A=JSON.parse(localStorage.getItem(GUARDA+'-fotos')||'{}')||{}}catch(_){this.A={}}},
  /* 0 si está encuadrado; −1 o 1, hacia dónde girar */
  mira(a){const x=a[0]-OX,z=a[1]-OZ,w=Math.atan2(x-cam.position.x,z-cam.position.z),d=cam.getWorldDirection(_dv),q=wrapA(w-Math.atan2(d.x,d.z)),hf=Math.atan(Math.tan(cam.fov/114.6)*cam.aspect);return Math.abs(q)<Math.min(.34,hf*.55)?0:q>0?-1:1},
  dispara(n,id,e){this.pide={n,id,e};const f=$('clic');f.className='';void f.offsetWidth;f.className='on';if(AU.cx){const t=AU.cx.currentTime;AU.noise(t,.05,2600,2,.35);AU.noise(t+.09,.06,1700,2,.28)}},
  /* justo después de pintar el fotograma, cuando el lienzo aún tiene la imagen */
  revela(){const q=this.pide;if(!q)return;this.pide=null;const c=document.createElement('canvas');c.width=480;c.height=320;const g=c.getContext('2d'),s=$('gl'),r=Math.min(s.width/480,s.height/320),w=480*r,h=320*r;g.drawImage(s,(s.width-w)/2,(s.height-h)/2,w,h,0,0,480,320);let u='';try{u=c.toDataURL('image/jpeg',.72)}catch(_){}this.A[q.id]={n:q.n,e:q.e,u};try{localStorage.setItem(GUARDA+'-fotos',JSON.stringify(this.A))}catch(_){}
    const p=$('polar');p.innerHTML=`<img src="${u}" alt=""><b>${q.n}</b>`;p.className='';void p.offsetWidth;p.className='on'}};
