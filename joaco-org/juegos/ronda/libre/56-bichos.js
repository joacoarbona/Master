/* ───────── animales pequeños: Tabú, que va siempre con Juan, Pilar y Bea, y las cabras de un encargo ───────── */
/* huesos: 0 cuerpo, 1 cabeza, 2 y 3 orejas, 4 rabo, 5 a 8 patas (delante izda. y dcha., detrás izda. y dcha.). Anima la GPU:
   iPo = fase, marcha (0 a 2), sentado, rabo · iQo = cabeza a los lados, cabeza arriba, —, viento en las orejas */
const BIC={};
/* tubo de secciones elípticas [z, altura del centro, medio ancho, medio alto] */
function tubo(t,S,col,hu,n=14){const P=[],I=[];for(const[z,y,a,b]of S)for(let i=0;i<n;i++){const q=i/n*TAU;P.push(Math.sin(q)*a,y+Math.cos(q)*b,z)}const K=S.length;for(let s=1;s<K;s++)for(let i=0;i<n;i++){const a=(s-1)*n+i,b=(s-1)*n+(i+1)%n,c=a+n,d=b+n,f=S[s][0]>S[s-1][0];f?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)}
  for(const[s,k]of[[0,S[1][0]>S[0][0]],[K-1,S[1][0]<S[0][0]]]){const o=P.length/3;P.push(0,S[s][1],S[s][0]);for(let i=0;i<n;i++){const a=s*n+i,b=s*n+(i+1)%n;k?I.push(o,a,b):I.push(o,b,a)}}
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return t.pon(g,col,hu)}
/* manchas: repinta los vértices que diga f(x,y,z,hueso) → color o nada */
function manchas(t,f){for(let i=0;i<t.S.length;i++){const c=f(t.P[i*3],t.P[i*3+1],t.P[i*3+2],t.S[i],t.C[i*3]);if(c){const q=rgb(c);t.C[i*3]=q[0];t.C[i*3+1]=q[1];t.C[i*3+2]=q[2]}}}
const RIG={perro:{H:.25,F:.115,R:-.145,N:[.335,.140],T:[.335,-.200],E:[.495,.221],S:[.17,-.15,.62,.12,.019,-.096,.185],e:1.24},cabra:{H:.50,F:.25,R:-.29,N:[.66,.30],T:[.66,-.40],E:[.955,.44],S:[.34,-.30,0,0,0,0,0],e:1}};
const BICHO={
 perro(t){const W='#fbf8f1',T='#a06c46',D='#744628';
  tubo(t,[[-.216,.302,.016,.020],[-.202,.294,.050,.056],[-.172,.287,.075,.077],[-.125,.281,.082,.083],[-.070,.281,.079,.079],[-.010,.281,.079,.081],[.045,.279,.084,.090],[.095,.278,.088,.098],[.140,.286,.079,.091],[.176,.302,.056,.066],[.194,.314,.028,.034]],W,0,18);
  tubo(t,[[.128,.330,.058,.070],[.158,.372,.053,.066],[.188,.412,.049,.060],[.214,.446,.046,.052]],W,1,14);
  tubo(t,[[.176,.470,.022,.024],[.186,.472,.046,.045],[.208,.474,.062,.058],[.238,.474,.067,.062],[.268,.471,.062,.056],[.292,.462,.047,.045],[.312,.452,.036,.034],[.340,.446,.030,.027],[.364,.444,.025,.022],[.378,.445,.012,.012]],W,1,18);
  tubo(t,[[.270,.428,.026,.016],[.318,.421,.021,.012],[.350,.421,.013,.008]],'#efe6da',1,8);t.esf(.0130,0,.455,.379,'#1b1516',1,[1.15,.85,.9],8,6);t.esf(.0115,0,.4185,.357,'#ef8794',1,[1,.42,2.1],8,6);
  for(const s of[-1,1]){t.esf(.0118,s*.0335,.482,.2965,'#150f0d',1,[1,1,.8],9,7);t.esf(.0034,s*.0350,.4865,.3065,'#ffffff',1,[1,1,1],5,4);
   const O=[[s*.026,.530,.212],[s*.034,.528,.262],[s*.062,.500,.291],[s*.080,.484,.272],[s*.079,.504,.232]];t.chapa(O,D,s>0?2:3,.010);
   const p=s>0?0:1;t.pon(vara([s*.050,.235,.108],[s*.050,.032,.122],.0215,8),W,5+p);t.esf(.0245,s*.050,.017,.133,W,5+p,[1,.66,1.35],9,6);
   t.esf(.053,s*.055,.226,-.150,W,7+p,[.64,1.12,1.02],10,8);t.pon(vara([s*.058,.176,-.158],[s*.057,.096,-.204],.0190,7),W,7+p);t.pon(vara([s*.057,.096,-.204],[s*.056,.032,-.180],.0155,7),W,7+p);t.esf(.0225,s*.056,.016,-.166,W,7+p,[1,.66,1.4],9,6)}
  t.pon(vara([0,.330,-.196],[0,.392,-.232],.0150,7),T,4);t.pon(vara([0,.392,-.232],[0,.446,-.246],.0115,7),W,4);
  {const g=new THREE.TorusGeometry(.0585,.0095,7,20);g.scale(1,1.12,1);g.rotateX(-.92);g.translate(0,.372,.160);t.pon(g,'#c5262d',1)}t.esf(.0135,0,.318,.196,ORO,1,[1,1,.5],9,6);
  manchas(t,(x,y,z,h,c)=>{if(c<.7)return 0;if(h===1&&z>.170&&z<.322&&Math.abs(x)>.0125+Math.max(0,z-.27)*.30&&y>.452+Math.max(0,z-.285)*.55)return T;if(h===1&&z<.215&&y>.44)return T;if(h===0&&z<-.128&&y>.270)return T;if(h===0&&x>.030&&z>-.030&&z<.050&&y>.285)return T;if(h===7&&y>.225)return T;return 0});
  // cuello corto y hocico recogido
  for(let i=0;i<t.S.length;i++)if(t.S[i]>0&&t.S[i]<4){const k=i*3,w=clamp((t.P[k+1]-.34)/.08,0,1);if(t.P[k+2]>.285)t.P[k+2]=.285+(t.P[k+2]-.285)*.84;t.P[k+1]-=.030*w;t.P[k+2]-=.014*w}},
 cabra(t){const W='#ffffff',P='#d8d2c6',C='#8d8678';
  tubo(t,[[-.43,.640,.03,.04],[-.40,.625,.11,.12],[-.33,.605,.155,.165],[-.20,.590,.178,.190],[-.03,.585,.185,.200],[.13,.592,.170,.190],[.25,.615,.140,.165],[.33,.640,.09,.11],[.36,.655,.04,.05]],W,0,16);
  tubo(t,[[.26,.665,.085,.115],[.33,.755,.072,.095],[.39,.835,.062,.078],[.42,.880,.055,.060]],W,1,12);tubo(t,[[.36,.930,.03,.03],[.38,.930,.060,.060],[.43,.925,.068,.068],[.49,.905,.056,.056],[.55,.880,.045,.043],[.60,.862,.036,.034],[.625,.858,.018,.018]],W,1,14);t.esf(.020,0,.872,.622,'#5b4a44',1,[1.2,.7,.7],8,6);
  t.pon(vara([0,.835,.55],[0,.745,.545],.014,6),P,1);for(const s of[-1,1]){t.esf(.015,s*.052,.935,.478,'#1a1512',1,[.7,1,1],8,6);const q=(u)=>[s*(.026+.05*u),.985+.17*u-.05*u*u,.415-.17*u*u];for(let k=0;k<4;k++)t.pon(vara(q(k/4),q((k+1)/4),.020-.0036*k,6),C,1);
   t.chapa([[s*.055,.955,.405],[s*.060,.930,.440],[s*.150,.905,.445],[s*.165,.925,.420],[s*.120,.950,.400]],P,s>0?2:3,.012);
   const p=s>0?0:1;t.pon(vara([s*.10,.48,.245],[s*.095,.06,.255],.034,8),W,5+p);t.cil(.036,.030,.06,s*.095,.03,.260,'#3a322c',5+p,{n:8});t.esf(.10,s*.105,.50,-.30,W,7+p,[.62,1.25,1.05],10,8);t.pon(vara([s*.11,.42,-.31],[s*.105,.24,-.365],.036,8),W,7+p);t.pon(vara([s*.105,.24,-.365],[s*.10,.06,-.335],.027,8),W,7+p);t.cil(.034,.028,.06,s*.10,.03,-.330,'#3a322c',7+p,{n:8})}
  t.pon(vara([0,.68,-.41],[0,.76,-.47],.024,7),W,4);{const g=new THREE.TorusGeometry(.082,.011,6,18);g.scale(1,1.2,1);g.rotateX(-.85);g.translate(0,.735,.315);t.pon(g,'#8a4f26',1)}t.cil(.018,.030,.045,0,.640,.395,ORO,1,{n:9})}};
const poseBicho=R=>`attribute vec3 cv;attribute float hu;attribute vec4 iPo;attribute vec4 iQo;
vec3 bX(vec3 p,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c)+o;}vec3 bY(vec3 p,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+o;}
void pose(inout vec3 p,inout vec3 n){vec3 q=p+n;float b=hu,f=iPo.x,g=iPo.y,s=iPo.z,t=min(g,1.),k=clamp(g-1.,0.,1.),w=1.-s;bool d=b>4.5&&b<6.5,r=b>6.5;
#define J(F,O,A) p=F(p,O,A);q=F(q,O,A);
 vec3 H=vec3(0.,${R.H.toFixed(3)},d?${R.F.toFixed(3)}:${R.R.toFixed(3)});
 if(b>1.5&&b<3.5){J(bX,vec3(0.,${R.E[0].toFixed(3)},${R.E[1].toFixed(3)}),-(.10+.25*sin(uT*17.+b*2.))*iQo.w-abs(sin(f))*.35*k)}
 if(b>.5&&b<3.5){vec3 N=vec3(0.,${R.N[0].toFixed(3)},${R.N[1].toFixed(3)});J(bX,N,iPo.z*.55-iQo.y+sin(f*2.)*.06*t*w)J(bY,N,iQo.x)}
 if(b>3.5&&b<4.5){J(bY,vec3(0.,${R.T[0].toFixed(3)},${R.T[1].toFixed(3)}),sin(uT*15.)*.60*iPo.w)}
 if(d||r){float l=(b==5.||b==7.)?1.:-1.;float a=sin(f+(d==(l>0.)?0.:3.1416))*.62*t,v=sin(f+(d?0.:2.4)+(l>0.?.4:0.))*1.0;a=mix(a,v,k)*w;J(bX,H,-a)if(r){J(bX,H,-1.32*s)}p.y+=max(0.,cos(f+(d==(l>0.)?0.:3.1416)))*.022*t*w;}
 else{J(bX,vec3(0.,${R.H.toFixed(3)},0.),sin(f+.9)*.14*k*w)}
 if(r){p.y-=${R.S[6].toFixed(3)}*s;q.y-=${R.S[6].toFixed(3)}*s;p.z-=.085*s;q.z-=.085*s;}else if(d){vec3 e=vec3(0.,${R.S[4].toFixed(3)},${R.S[5].toFixed(3)})*s;p+=e;q+=e;}else{J(bX,vec3(0.,${R.S[0].toFixed(3)},${R.S[1].toFixed(3)}),-${R.S[2].toFixed(3)}*s)p.y-=${R.S[3].toFixed(3)}*s;q.y-=${R.S[3].toFixed(3)}*s;}
 float o=abs(sin(f))*.018*t*w+max(0.,sin(f+1.2))*.075*k*w;p.y+=o;q.y+=o;n=normalize(q-p);}`;
function preparaBichos(sc){for(const[id,n]of[['perro',9],['cabra',8]]){const t=new Taller;BICHO[id](t);const g=t.geo(),a=()=>new THREE.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(THREE.DynamicDrawUsage),po=a(),qo=a(),V=poseBicho(RIG[id]);g.setAttribute('iPo',po);g.setAttribute('iQo',qo);
    const co='attribute vec3 iCo;',ci=new THREE.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);g.setAttribute('iCo',ci);
    const m=new THREE.InstancedMesh(g,patch(new THREE.MeshLambertMaterial({}),{key:id,vd:V+co+'varying vec3 vC;',vn:'vec3 pP=position,pN=normal;pose(pP,pN);objectNormal=pN;',vb:'transformed=pP;vC=cv*iCo;',fd:'varying vec3 vC;',map:'diffuseColor.rgb=vC;'}),n),d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});
    d.onBeforeCompile=s=>{s.uniforms.uT=UN.uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;\n'+V).replace('#include <begin_vertex>','vec3 pP=position,pN=normal;pose(pP,pN);vec3 transformed=pP;')};d.customProgramCacheKey=()=>'d'+id;m.customDepthMaterial=d;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.count=0;m.visible=false;sc.add(m);
    BIC[id]={m,po,qo,ci,n,e:RIG[id].e,
      /* matriz ya puesta en el suelo o en un asiento */
      pon(M,f,g,s,w,hy=0,hp=0,vi=0,co){const i=this.m.count;if(i>=this.n)return;this.m.count++;_bm.copy(M);_bs.setScalar(this.e*(co&&co[3]||1));_bm.scale(_bs);this.m.setMatrixAt(i,_bm);this.po.setXYZW(i,f,g,s,w);this.qo.setXYZW(i,hy,hp,0,vi);if(co)this.ci.setXYZ(i,co[0],co[1],co[2]);else this.ci.setXYZ(i,1,1,1)}}}}
const _bm=new THREE.Matrix4,_bs=V3(),_bq=new THREE.Quaternion,_be=new THREE.Euler,_bp=V3(),_b2=new THREE.Matrix4;
function bichosIni(){for(const k in BIC)BIC[k].m.count=0}
function bichosFin(){for(const k in BIC){const b=BIC[k];b.m.visible=b.m.count>0;if(b.m.visible){b.m.instanceMatrix.needsUpdate=b.po.needsUpdate=b.qo.needsUpdate=b.ci.needsUpdate=true}}}
/* ───── Tabú ───── */
const TABU={x:0,y:0,z:0,vx:0,vz:0,vy:0,ya:0,ph:0,g:0,s:0,w:.6,hy:0,hp:0,on:false,era:0,lado:1,quieto:0,lejos:0,plan:null,pt:0,lad:0,brinco:0,
  si(){return!!AVS[PL.av].tabu},
  /* aparece al lado de quien juega */
  junto(){const p=PL;let q=null;for(const[l,f]of[[.85,-.1],[-.85,-.1],[0,-1],[.6,.8],[-.6,.8],[0,0]]){const x=p.x+Math.cos(p.ya)*l+Math.sin(p.ya)*f,z=p.z-Math.sin(p.ya)*l+Math.cos(p.ya)*f,g=groundY(p.era,x,z,p.y+.5,.5);if(Math.abs(g-p.y)<.8&&!insideSolid(p.era,x,z,g+.05)){q=[x,g,z];break}}if(!q)q=[p.x,p.y,p.z];Object.assign(this,{x:q[0],y:q[1],z:q[2],vx:0,vz:0,vy:0,ya:p.ya,era:p.era,on:true,quieto:0,lejos:0,s:0,plan:null})},
  ladra(n=2){if(this.lad>0)return;this.lad=.55;RUI.guau(this,n)},
  /* a dónde va: a su sitio, junto a quien juega, o a por una moneda que vea cerca */
  meta(o){const p=PL,v=Math.hypot(p.vx,p.vz),m=this.caza&&this.caza();o.m=!!m;if(m){o.x=m[0];o.z=m[1];o.q=.1;return o}const t=UN.uT.value,k=v>2?Math.sin(t*.7)*.9+.5:-.05,l=this.lado*(v>2?1.05:.80);o.x=p.x+Math.cos(p.ya)*l+Math.sin(p.ya)*k;o.z=p.z-Math.sin(p.ya)*l+Math.cos(p.ya)*k;o.q=.30;return o},
  paso(dt){const p=PL;if(!this.si()){this.on=false;return}if(this.lad>0)this.lad-=dt;if(p.mode!=='pie'){this.on=false;this.w=lerp(this.w,.8,.05);return}
    if(!this.on||this.era!==p.era)this.junto();const M=this.meta(_tm),m0=M.m;let dx=M.x-this.x,dz=M.z-this.z;const d=Math.hypot(dx,dz),pv=Math.hypot(p.vx,p.vz);
    if(d>16||Math.abs(this.y-p.y)>3.4&&p.on){this.lejos+=dt;if(this.lejos>.5){this.junto();AVI('plof',this);return}}else this.lejos=0;
    const vm=Math.min(13,Math.max(4.2,pv*1.5+1.2)),v=d<M.q?0:Math.min(vm,d*3.2+.4),jun=pv>1.2&&!m0?1:0;dx=(d>1e-3?dx/d*v:0)+p.vx*jun;dz=(d>1e-3?dz/d*v:0)+p.vz*jun;{const l=Math.hypot(dx,dz);if(l>vm){dx*=vm/l;dz*=vm/l}}const k=Math.min(1,dt*7);this.vx+=(dx-this.vx)*k;this.vz+=(dz-this.vz)*k;
    // sin pisar a nadie: se separa de las piernas y de los coches
    {const ax=this.x-p.x,az=this.z-p.z,l=Math.hypot(ax,az);if(l<.55&&l>1e-3){this.x+=ax/l*(.55-l)*.3;this.z+=az/l*(.55-l)*.3}}
    const sp=Math.hypot(this.vx,this.vz),n=Math.max(1,Math.ceil(sp*dt/.25)),x0=this.x,z0=this.z;for(let i=0;i<n;i++){const X=this.x+this.vx*dt/n,Z=this.z+this.vz*dt/n,q=pushOut(p.era,X,Z,this.y,.20,.5,.50),g=groundY(p.era,q[0],q[1],this.y+.1,.55);if(g<this.y-2.4&&this.vy===0){this.vx=this.vz=0;break}this.x=q[0];this.z=q[1]}
    for(const c of TRA.cerca)if(c.era===p.era)fueraDe(c,this,.24);
    const mv=dist2(x0,z0,this.x,this.z)/Math.max(dt,.001);if(d>2.2&&mv<.4){this.tr=(this.tr||0)+dt;if(this.tr>1){this.lado*=-1;this.tr=0;if(d>5)this.junto()}}else this.tr=0;
    const g=groundY(p.era,this.x,this.z,this.y+.1,.55);if(this.vy!==0||this.y-g>.45){this.vy-=20*dt;this.y+=this.vy*dt;if(this.y<=g){this.y=g;this.vy=0}}else this.y+=(g-this.y)*Math.min(1,dt*18);
    if(this.brinco>0){this.brinco-=dt;if(this.vy===0&&this.brinco<=0)this.vy=0}if(!p.on&&p.vy>3&&this.vy===0&&d<3)this.vy=4.4;
    // rumbo: hacia donde corre; parado, como quien juega
    const mira=sp>.5?Math.atan2(this.vx,this.vz):Game.on?p.ya:Math.atan2(cam.position.x-this.x,cam.position.z-this.z);this.ya+=wrapA(mira-this.ya)*Math.min(1,dt*(sp>.5?10:3));this.ph+=mv*dt*(mv>4?4.6:7.5);const tg=mv<.25?0:mv<3.2?mv/3.2:1+clamp((mv-3.2)/3,0,1);this.g+=(tg-this.g)*Math.min(1,dt*9);
    // quieto un rato, se sienta; de vez en cuando ladra o mira alrededor
    this.quieto=sp<.25?this.quieto+dt:0;const si=this.quieto>1.1?1:0;this.s+=(si-this.s)*Math.min(1,dt*(si?4.5:10));this.w+=((this.quieto>6?.35:sp>.3?.5:1)-this.w)*Math.min(1,dt*2);this.pt-=dt;if(this.pt<0){this.pt=2.5+Math.random()*4;this.hyT=this.quieto>1?RN(.9):0;this.hpT=Math.random()*.35;if(this.quieto>4&&Math.random()<.22)this.ladra(1+Math.random()*2|0)}
    const cy=this.quieto>1&&d<3&&this.hyT<0?clamp(wrapA(Math.atan2(p.x-this.x,p.z-this.z)-this.ya),-1,1):this.hyT||0;this.hy+=(cy-this.hy)*Math.min(1,dt*4);this.hp+=((this.lad>.2?.55:si?(this.hpT||0)+.15:0)-this.hp)*Math.min(1,dt*(this.lad>.2?18:4))},
  /* suelto, por la calle */
  pinta(){if(!this.on||!BIC.perro||PL.hide)return;_bq.setFromEuler(_be.set(0,this.ya,0));_b2.compose(_bp.set(this.x,this.y+.004,this.z),_bq,_bs.set(1,1,1));BIC.perro.pon(_b2,this.ph,this.g,this.s,this.w,this.hy,this.hp,0)},
  /* de copiloto: sentado en el pescante o detrás de la moto, y asomado a la ventanilla en los coches; si delante va alguien (lleno), a la de atrás */
  sube(B,T,c,si=this.si(),lleno=false){if(!si||!BIC.perro)return;const W=UN.uT.value,v=Math.abs(c.v),vi=clamp(v/9,0,1),past=c.era===2;if(past)_be.set(0,.15,0,'YXZ'),_bp.set(-.42,T.as[1]-.055,T.as[2]+.02);else if(T.pose===3)_be.set(0,0,0,'YXZ'),_bp.set(0,.905,-.61);else _be.set(-.16,-1.02+Math.sin(W*.6)*.12,0,'YXZ'),_bp.set(.10-T.an,T.as[1]+.02,T.as[2]-(lleno?.95:.16));
    _b2.compose(_bp,_bq.setFromEuler(_be),_bs.set(1,1,1)).premultiply(B);const sen=past||T.pose===3?1:0;BIC.perro.pon(_b2,0,0,sen,.9,Math.sin(W*.8)*.45*(1-vi*.6),(this.lad>.2?.5:.12)+.05*Math.sin(W*2.1),vi)},
  /* a la grupa del caballo */
  grupa(p,d=-.56){if(!this.si()||!BIC.perro)return;const f=p.ph,bo=Math.abs(Math.sin(f))*.05*Math.min(p.g,1)+Math.max(p.g-1,0)*Math.sin(f+.6)*.09;_bq.setFromEuler(_be.set(0,p.ya,0,'YXZ'));_b2.compose(_bp.set(p.x+Math.sin(p.ya)*d,p.y+1.605+bo,p.z+Math.cos(p.ya)*d),_bq,_bs.set(1,1,1));BIC.perro.pon(_b2,0,0,1,.9,Math.sin(UN.uT.value*.8)*.4,.12,clamp(p.g/2,0,1))}};
const _tm={x:0,z:0,q:.3};
/* la cara de Tabú, para los retratos */
const CARA_TABU='<svg viewBox="0 0 40 40"><path d="M11 13C6 8 3 12 4 19c.5 4 3 6 6 5zM29 13c5-5 8-1 7 6-.5 4-3 6-6 5z" fill="#744628"/><path d="M20 7c8 0 12 5 12 12 0 5-2 7-4 9-2 4-4 7-8 7s-6-3-8-7c-2-2-4-4-4-9C8 12 12 7 20 7z" fill="#fff"/><path d="M17.800 8C11 8 8 12.500 8 19c0 4 1.500 6.500 4 7 4 .5 6-3 5.800-8zM22.200 8C29 8 32 12.500 32 19c0 4-1.500 6.500-4 7-4 .5-6-3-5.800-8z" fill="#a9744c"/><circle cx="14.500" cy="19.500" r="2.100" fill="#1b1413"/><circle cx="25.500" cy="19.500" r="2.100" fill="#1b1413"/><path d="M17 33c0 4 6 4 6 0z" fill="#ef8794"/><ellipse cx="20" cy="26.500" rx="3.200" ry="2.300" fill="#1b1413"/><path d="M15.500 30.500q4.500 4 9 0" stroke="#1b1413" stroke-width="1.300" fill="none" stroke-linecap="round"/></svg>';
