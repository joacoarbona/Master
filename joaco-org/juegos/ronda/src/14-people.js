/* ───────── personas: viajero, vecinos y caballos ───────── */
/* geometría de persona con «hueso» por vértice; anima la GPU */
const BONE={torso:0,head:1,armL:2,foreL:3,armR:4,foreR:5,legL:6,shinL:7,legR:8,shinR:9};
/* gente con ficha propia: tipo → {cabeza tamaño, manga larga, tirantes hombros al aire, falda vuelo de la túnica, haz({add,cap,sph,cyl}) pelo, ropa y
   complementos, cara(colores) retrato}. La rellena el juego que la use */
const GENTE={};
function personGeo(kind){const P=[],N=[],C=[],B=[],I=[],F=GENTE[kind];const r=THREE;
  const add=(g,bone,slot,sh=1)=>{g=g.index?g:g;const p=g.attributes.position,n=g.attributes.normal,o=P.length/3;const h=bone===1?HS:1;for(let i=0;i<p.count;i++){P.push(p.getX(i)*h,1.53+(p.getY(i)-1.53)*h,p.getZ(i)*h);N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(slot,sh.length?sh[i]:sh);B.push(bone)}if(g.index)for(let i=0;i<g.index.count;i++)I.push(o+g.index.getX(i));else for(let i=0;i<p.count;i++)I.push(o+i)};
  const cap=(rad,len,x,y,z,s=[1,1,1],rx=0,rz=0,seg=8)=>{const g=new r.CapsuleGeometry(rad,len,3,seg);g.scale(...s);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g};
  const sph=(rad,x,y,z,s=[1,1,1],w=10,h=8)=>{const g=new r.SphereGeometry(rad,w,h);g.scale(...s);g.translate(x,y,z);return g};
  const cyl=(a,b,h,x,y,z,s=[1,1,1],n=10,open=false)=>{const g=new r.CylinderGeometry(a,b,h,n,1,open);g.scale(...s);g.translate(x,y,z);return g};
  // ranuras de color: 0 piel, 1 camisa, 2 pantalón, 3 pelo, 4 zapato, 5 extra A, 6 extra B, 7 ojo
  const past=kind.startsWith('p'),nino=/n\d$/.test(kind),HS=F?F.cabeza||1.1:nino?1.17:1; // los niños llevan la cabeza algo mayor en proporción
  add(cap(.165,.26,0,1.22,0,[1.12,1,.72]),0,F&&F.tirantes?0:1);add(cap(.15,.05,0,.97,0,[1.06,1,.74]),0,past?1:2);add(cyl(.055,.065,.1,0,1.5,0),0,0);
  add(sph(.128,0,1.665,.005,[.92,1.08,.98],12,10),1,0);add(sph(.022,0,1.655,.128,[.9,1,1],6,5),1,0,.94);for(const s of[-1,1]){add(sph(.0165,s*.044,1.685,.112,[1,1.25,.6],6,5),1,7);add(sph(.024,s*.12,1.66,0,[.5,1,.8],6,5),1,0,.95)}
  if(kind==='h1'){add(sph(.137,0,1.70,-.018,[.96,1.02,1],10,8),1,3);add(sph(.09,0,1.775,.035,[1.2,.5,.9],8,6),1,3)}
  if(kind==='m1'){add(sph(.139,0,1.70,-.02,[.98,1.03,1],10,8),1,3);add(cap(.075,.18,0,1.56,-.10,[1.25,1,.62]),1,3);add(sph(.09,0,1.77,.045,[1.25,.5,.8],8,6),1,3)}
  if(kind==='h1'||kind==='m1'){add(cyl(.142,.146,.075,0,1.765,-.005,[1,1,1.05],12),1,5);add(cyl(.145,.25,.02,0,1.728,-.005,[1,1,1.05],14),1,5);add(cap(.10,.2,0,1.26,-.2,[1.25,1,.72]),0,6);add(cap(.045,.12,0,1.14,-.29,[1.6,1,.8]),0,6,.8)}
  if(kind==='h0'){add(sph(.137,0,1.70,-.02,[.96,1.02,1],8,7),1,3)}
  if(kind==='m0'){add(sph(.139,0,1.70,-.02,[.98,1.03,1],8,7),1,3);add(cap(.07,.2,0,1.54,-.1,[1.2,1,.6],0,0,6),1,3)}
  if(kind==='ph'){add(sph(.137,0,1.70,-.02,[.96,1.02,1],8,7),1,3);add(new r.TorusGeometry(.115,.052,7,14).rotateX(1.45).translate(0,1.765,0),1,5);add(sph(.105,0,1.79,0,[1,.8,1],8,6),1,5,.94);add(sph(.075,0,1.565,.062,[1,.9,.7],8,6),1,3)}
  if(kind==='pm'){add(sph(.148,0,1.695,-.018,[1,1.06,1.02],10,8),1,5);add(cap(.12,.14,0,1.5,-.045,[1.3,1,.85],0,0,8),0,5)}
  // Constanza: melena ondulada con las puntas claras y sombrero de paja; Casilda: melena corta y diadema; Joaquín: flequillo hacia un lado
  if(nino){const bol=()=>{add(cap(.10,.2,0,1.26,-.2,[1.25,1,.72]),0,6);add(cap(.045,.12,0,1.14,-.29,[1.6,1,.8]),0,6,.8)},aro=(R,g,x,y)=>new r.TorusGeometry(R,g,7,18).rotateX(Math.PI/2+x).translate(0,y,-.012),casco=()=>add(sph(.140,0,1.703,-.02,[1,1.03,1.02],12,9),1,3);
    const mel=(n,y,l,pu,cl)=>{for(let i=0;i<n;i++){const a=-1.8+i/(n-1)*3.6,x=Math.sin(a)*.128,z=-Math.cos(a)*.112-.012;add(cap(.043,l,x,y,z,[1,1,.9],0,(i%2?.07:-.07),7),1,3,i%2?1:.92);add(sph(.043,x*1.07,y-l*.5-pu,z*1.1,[1,1.25,.95],7,6),1,3,cl)}};
    const raya=()=>{for(let i=0;i<6;i++){const q=i/5,x=-.075+q*.165;add(sph(.036,x,1.786-q*.042,.082-x*x*2.4,[1.25,.8,.8],7,6),1,3,.96+.08*(i%2))}},medio=()=>{for(const s of[-1,1])add(sph(.062,s*.062,1.772,.058,[1.15,.62,.85],8,6),1,3)};
    add(cap(.0055,.030,0,1.617,.1235,[1,1,1],0,Math.PI/2,5),1,0,.52);for(const s of[-1,1])add(sph(.0062,s*.0195,1.6205,.1205,[1,1,1],5,4),1,0,.52);
    if(kind==='n1'){casco();medio();mel(9,1.575,.17,.075,1.85);add(cyl(.140,.148,.085,0,1.788,-.005,[1,1,1.05],14),1,5);add(cyl(.148,.262,.022,0,1.744,-.005,[1,1,1.05],18),1,5);add(cyl(.1495,.1505,.024,0,1.764,-.005,[1,1,1.05],14),1,6);add(cyl(.165,.285,.34,0,.86,0,[1.08,1,.9],14,true),0,1,.95);bol()}
    if(kind==='n2'){casco();raya();mel(9,1.60,.10,.045,1.12);add(aro(.143,.0135,-.62,1.722),1,5);bol()}
    if(kind==='n3'){add(sph(.139,0,1.706,-.024,[.99,1.0,1.03],12,9),1,3);for(let i=0;i<7;i++){const q=i/6,x=-.088+q*.18;add(sph(.036,x,1.792-q*.050,.094-Math.abs(x)*.30,[1.35,.72,.8],7,6).rotateZ(0),1,3,.95+.1*(i%2))}for(const s of[-1,1])add(sph(.05,s*.117,1.69,-.005,[.42,1.15,1],7,6),1,3);add(sph(.075,0,1.625,-.085,[1.3,1,.62],8,6),1,3);bol()}
    if(kind==='pn1'){add(sph(.150,0,1.698,-.026,[1,1.06,1.0],10,8),1,5);add(cap(.12,.14,0,1.5,-.045,[1.3,1,.85],0,0,8),0,5);medio();for(const s of[-1,1]){add(cap(.036,.20,s*.118,1.545,.045,[.9,1,1],0,s*.05,7),1,3);add(sph(.036,s*.127,1.40,.05,[1,1.2,1],7,6),1,3,1.85)}add(aro(.147,.0105,-.42,1.758),1,6)}
    if(kind==='pn2'){casco();raya();mel(9,1.60,.10,.045,1.12);add(aro(.145,.013,-.45,1.738),1,5)}
    if(kind==='pn3'){add(sph(.138,0,1.70,-.022,[.98,1.02,1.02],10,8),1,3);for(let i=0;i<5;i++){const q=i/4,x=-.07+q*.15;add(sph(.032,x,1.752-q*.018,.108-Math.abs(x)*.30,[1.3,.7,.7],7,6),1,3)}add(new r.TorusGeometry(.117,.048,7,14).rotateX(1.42).translate(0,1.79,-.012),1,5);add(sph(.105,0,1.815,-.012,[1,.8,1],8,6),1,5,.94);add(cap(.022,.12,.10,1.68,-.11,[1,1,.6],0,-.15,6),1,5,.9)}}
  if(F)F.haz({add,cap,sph,cyl});
  if(past)add(cyl(.17,F?F.falda||.27:kind==='pm'||kind==='pn1'||kind==='pn2'?.31:.27,kind==='pn3'?.62:.78,0,kind==='pn3'?.70:.62,0,[1.08,1,.86],12,true),0,1,.95),add(cyl(.198,.205,.075,0,.985,0,[1.08,1,.88],12,true),0,6);
  for(const s of[-1,1]){const a=s<0?2:4,l=s<0?6:8;add(cap(past?.062:.052,.2,s*.235,1.27,0,[1,1,1],0,s*.1,7),a,F&&F.tirantes?0:1);add(cap(past?.055:.043,.2,s*.262,1.0,.01,[1,1,1],0,s*.04,7),a+1,(F?F.manga:past)?1:0);add(sph(.048,s*.27,.85,.02,[.8,1.1,.9],7,6),a+1,0);
    add(cap(.076,.3,s*.092,.72,0,[1,1,1],0,0,8),l,2);add(cap(.058,.3,s*.092,.31,0,[1,1,1],0,0,8),l+1,past?(kind==='pn3'?2:0):kind==='n2'||kind==='n3'?0:2);if(kind==='n2'||kind==='n3')add(cyl(.088,.092,.10,s*.092,.565,0,[1,1,1],9,true),l,2,.92);add(cap(.052,.1,s*.092,.055,.045,[.95,1,.9],Math.PI/2,0,7),l+1,4)}
  const g=new r.BufferGeometry;g.setAttribute('position',new r.Float32BufferAttribute(P,3));g.setAttribute('normal',new r.Float32BufferAttribute(N,3));g.setAttribute('slot',new r.Float32BufferAttribute(C,2));g.setAttribute('bone',new r.Float32BufferAttribute(B,1));g.setIndex(I);return g}
/* a1..a4: colores empaquetados (camisa,pantalón,pelo,extra) + pose: fase, marcha(0-2), brazo, inclinación */
const POSE_GLSL=`attribute vec2 slot;attribute float bone;
vec3 rX(vec3 p,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c)+o;}vec3 rZ(vec3 p,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;return vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z)+o;}vec3 rY(vec3 p,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+o;}
/* po=(fase, marcha, especial, inclinación) especial:0 normal,1 saluda,2 planea,3 monta,4 habla,5 guitarra,6 conduce,7 celebra */
void pose(inout vec3 p,inout vec3 n,vec4 po,float yaw){if(bone<.5&&po.z>5.5&&po.z<6.5&&p.y<.93){float u=.93-p.y;p.z+=u*.62;p.y=.93-u*.13;}vec3 q=p+n;float f=po.x,g=po.y,sp=po.z;float sw=sin(f),am=mix(.0,.62,min(g,1.))+max(g-1.,0.)*.42;float run=max(g-1.,0.);float idle=(1.-min(g,1.));float br=sin(uT*1.9+f*.0+position.x)*.0;
#define J(F,O,A) p=F(p,O,A);q=F(q,O,A);
 bool L=bone>5.5;float s=(bone<3.5||(bone>5.5&&bone<7.5))?-1.:1.;vec3 hip=vec3(s*.092,.92,0.),knee=vec3(s*.092,.50,0.),sho=vec3(s*.22,1.42,0.),elb=vec3(s*.25,1.12,0.);
 if(L){float a=sw*s*am;float kb=max(0.,-cos(f)*s*-1.)*(.55+run*.75)*min(g,1.)+run*.12;if(sp>2.5&&sp<3.5){a=-1.25;kb=1.35;}if(sp>1.5&&sp<2.5){a=.55+.06*sin(uT*3.+s);kb=.35;}if(sp>5.5&&sp<6.5){a=1.42;kb=.62;}if(bone==7.||bone==9.){J(rX,knee,kb)}J(rX,hip,-a)if(sp>2.5&&sp<3.5){J(rZ,hip,s*.42)}}
 else if(bone>1.5){float a=-sw*s*am*.85;float eb=.18+g*.42+run*.35;float ab=.0;if(sp>.5&&sp<1.5&&s>0.){a=2.55;ab=.35+sin(uT*7.)*.32;eb=.25;}if(sp>1.5&&sp<2.5){a=.25;ab=1.42;eb=.0;}if(sp>2.5&&sp<3.5){a=.75;eb=.75;}if(sp>3.5&&sp<4.5){a=.35+.3*sin(uT*3.1+s*1.3);eb=.9+.4*sin(uT*2.3+s);}if(sp>4.5&&sp<5.5){a=s<0.?.95:.55+.10*sin(uT*9.);eb=s<0.?1.35:1.5;ab=s<0.?.25:-.15;}if(sp>5.5&&sp<6.5){a=.92;eb=.50;ab=-.05;}if(sp>6.5){a=2.70+.22*sin(uT*7.+po.x*3.+s);eb=.20;ab=.30+.12*sin(uT*5.+po.x);}
  if(bone==3.||bone==5.){J(rX,elb,-eb)}J(rX,sho,-a)J(rZ,sho,s*ab)}
 else if(bone>.5){float nd=idle*sin(uT*.6+po.x)*.10;J(rY,vec3(0.,1.55,0.),nd*2.2)J(rX,vec3(0.,1.52,0.),(sp>1.5&&sp<2.5)?-1.05:.05*sin(uT*1.1+po.x)*idle)}
 float bob=abs(cos(f))*.045*min(g,1.)+run*.05*abs(cos(f));if(sp>6.5)bob+=max(0.,sin(uT*7.+po.x*3.))*.07;float tw=sw*.10*min(g,1.);if(!L){J(rY,vec3(0.),tw)}
 float ln=po.w+run*.16;J(rX,vec3(0.,.9,0.),ln)if(sp>1.5&&sp<2.5){J(rX,vec3(0.,1.1,0.),1.18)}
 p.y+=bob;q.y+=bob;n=normalize(q-p);}
`;
const CROWD={};
const unp='vec3 uc(float v){return vec3(floor(v/65536.),mod(floor(v/256.),256.),mod(v,256.))/255.;}';
function crowdMat(era){const col='varying vec3 vC;';const m=patch(new THREE.MeshLambertMaterial({}),{era,key:'crowd'+era,vd:POSE_GLSL+unp+'attribute vec4 iPo;attribute vec4 iC1;attribute vec4 iC2;varying vec3 vC;',
    vn:'vec3 pP=position,pN=normal;pose(pP,pN,iPo,0.);objectNormal=pN;',vb:'transformed=pP;{int s=int(slot.x+.5);vec3 c=s==0?uc(iC2.x):s==1?uc(iC1.x):s==2?uc(iC1.y):s==3?uc(iC1.z):s==4?vec3(.16,.11,.08):s==5?uc(iC1.w):s==6?uc(iC2.y):vec3(.03);vC=c*c*slot.y;}',fd:'varying vec3 vC;',map:'diffuseColor.rgb=vC;'});return m}
function crowdDepth(){const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});d.onBeforeCompile=s=>{s.uniforms.uT=UN.uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;\n'+POSE_GLSL+'attribute vec4 iPo;').replace('#include <begin_vertex>','vec3 pP=position,pN=normal;pose(pP,pN,iPo,0.);vec3 transformed=pP;')};d.customProgramCacheKey=()=>'cd';return d}
const hex=c=>{const v=new THREE.Color(c);return Math.round(v.r**(1/2.2)*0)+parseInt(c.slice(1),16)};
function makeCrowd(sc,kind,n,era){const g=personGeo(kind),m=new THREE.InstancedMesh(g,crowdMat(era),n);const po=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4),c1=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4),c2=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);po.setUsage(THREE.DynamicDrawUsage);g.setAttribute('iPo',po);g.setAttribute('iC1',c1);g.setAttribute('iC2',c2);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.customDepthMaterial=CROWD.dep||(CROWD.dep=crowdDepth());m.count=0;sc.add(m);return{m,po,c1,c2,n}}
const SKIN=['#f1c7a3','#e3b08a','#c98f66','#a86f49','#f4d2b4'],HAIR=['#2a1c14','#4a3020','#6b4a2c','#1a1412','#8a6a42','#b0b0ae'];
/* paseantes que siguen el grafo de calles. Otro juego puede poner lado(época,a) → a qué distancia del centro andan, y
   antes(a,época,dt) → true si se ocupa él de esa persona en este fotograma (a.alto: salto; a.pose: postura) y
   luego(a,época) para retocar dónde ha quedado */
const NPC={A:[],B:[],F:[],lado:null,antes:null,luego:null};
function buildNPC(sc){for(const era of[1,2]){const G=era===1?DATA.graphA:DATA.graphB,adj=new Map;G.forEach((e,i)=>{for(const v of[e[0],e[1]]){if(!adj.has(v))adj.set(v,[]);adj.get(v).push(i)}});const L=G.map(e=>{let l=0;const c=[0];for(let i=1;i<e[2].length;i++){l+=dist2(...e[2][i-1],...e[2][i]);c.push(l)}return{l,c}});NPC[era]={G,adj,L};
    const N=era===1?46:40,kinds=era===1?['h0','m0']:['ph','pm'],arr=[];for(let i=0;i<N;i++)arr.push({k:i&1,e:-1,t:0,d:1,off:0,sp:1,ph:Math.random()*6,x:0,z:0,y:0,ya:0,live:false,c:i});NPC[era].arr=arr;NPC[era].mesh=kinds.map(k=>makeCrowd(sc,k,64,era));
    const r=RNG(era*77),SH=era===1?['#e8e4da','#c94f3a','#3a6ea5','#f0c14b','#6a8f5a','#d98fa0','#7a5ca0','#2f4858','#f4f0e6','#e08a3c']:['#f0e6cf','#d8c39a','#8a4a32','#3f6f6a','#b5623a','#e9dcc0','#54688a','#7a3440','#c79a4a'],PA=era===1?['#3a4660','#c9b48c','#5a4a3a','#2c2c32','#8a8f96']:['#e9dcc0','#8a6a48','#d8c39a'],EX=era===1?['#f0e2c0']:['#f7f2e4','#e9d9b0','#b5452e','#2f6f6a','#d9a93a','#7a3440'];
    for(const a of arr){a.col=[SH[r()*SH.length|0],PA[r()*PA.length|0],HAIR[r()*HAIR.length|0],EX[r()*EX.length|0],SKIN[r()*SKIN.length|0],'#7a4a2a'];a.s=.93+r()*.14}}
}
function edgePos(N,e,t,o){const p=N.G[e][2],c=N.L[e].c;let i=1;while(i<c.length-1&&c[i]<t)i++;const f=clamp((t-c[i-1])/((c[i]-c[i-1])||1),0,1),a=p[i-1],b=p[i],l=dist2(...a,...b)||1;o.dx=(b[0]-a[0])/l;o.dz=(b[1]-a[1])/l;o.px=lerp(a[0],b[0],f);o.pz=lerp(a[1],b[1],f);return o}
const _ep={};
function updateNPC(dt,p,era){for(const e of[1,2]){const N=NPC[e],n=[0,0];const act=e===era||UN.uRing.value>0;for(const q of N.mesh)q.m.visible=act;if(!act)continue;
    for(const a of N.arr){if(a.live){const d=dist2(a.x,a.z,p.x,p.z);if(d>95)a.live=false}
      if(!a.live){if(Math.random()<.25){for(let k=0;k<10;k++){const ei=Math.random()*N.G.length|0,l=N.L[ei].l;if(l<6)continue;const t=Math.random()*l;edgePos(N,ei,t,_ep);const d=dist2(_ep.px,_ep.pz,p.x,p.z);if(d>(a.first?34:8)&&d<88&&(d>26||!a.first)&&Math.abs((deckY(e,_ep.px,_ep.pz)??hAt(_ep.px,_ep.pz))-p.y)<30){a.live=true;a.first=true;a.e=ei;a.t=t;a.d=Math.random()<.5?1:-1;a.off=(Math.random()-.5)*2.4;a.sp=1.05+Math.random()*.5;a.wait=0;const x=_ep.px,z=_ep.pz;a.x=x;a.z=z;a.y=groundY(e,x,z,deckY(e,x,z)??hAt(x,z)+3,.6);a.ya=Math.atan2(_ep.dx*a.d,_ep.dz*a.d);break}}}if(!a.live)continue}
      const dpl=dist2(a.x,a.z,p.x,p.z);let g=1;if(NPC.antes&&NPC.antes(a,e,dt))g=0;else if(a.wait>0){a.wait-=dt;g=0}else if(dpl<1.5&&Math.abs(p.y-a.y)<2){g=0;const w=Math.atan2(p.x-a.x,p.z-a.z);a.ya+=wrapA(w-a.ya)*Math.min(1,dt*5)}else{a.t+=a.d*a.sp*dt;const l=N.L[a.e].l;if(a.t<0||a.t>l){const v=a.t<0?N.G[a.e][0]:N.G[a.e][1],o=N.adj.get(v);let ne=o[Math.random()*o.length|0];if(o.length>1)while(ne===a.e)ne=o[Math.random()*o.length|0];a.e=ne;if(N.G[ne][0]===v){a.t=.01;a.d=1}else{a.t=N.L[ne].l-.01;a.d=-1}if(Math.random()<.18)a.wait=1+Math.random()*4}
          edgePos(N,a.e,a.t,_ep);const nx=-_ep.dz*a.d,nz=_ep.dx*a.d,of=NPC.lado?NPC.lado(e,a):a.off,tx=_ep.px+nx*of,tz=_ep.pz+nz*of;const q=pushOut(e,tx,tz,a.y,.35);const k=Math.min(1,dt*3);const ox=a.x,oz=a.z;a.x+=(q[0]-a.x)*k;a.z+=(q[1]-a.z)*k;const mv=dist2(ox,oz,a.x,a.z);a.y+=(groundY(e,a.x,a.z,a.y+.6,.6)-a.y)*Math.min(1,dt*8);const w=Math.atan2(_ep.dx*a.d,_ep.dz*a.d);a.ya+=wrapA(w-a.ya)*Math.min(1,dt*4);a.ph+=mv*4.3}
      if(NPC.luego)NPC.luego(a,e);if(e===2&&insideSolid(2,a.x,a.z,a.y))continue;put(N.mesh[a.k],n[a.k]++,a.x,a.y+(a.alto||0),a.z,a.ya,a.s,a.ph,a.g=lerp(a.g||0,g,Math.min(1,dt*6)),a.pose||0,0,a.col)}
    for(const f of NPC.F){if(f.era&&f.era!==e)continue;if(f.hide&&f.hide())continue;const d=dist2(f.x,f.z,p.x,p.z);if(d>130)continue;const k=f.k;if(d<6&&!f.fix){const w=Math.atan2(p.x-f.x,p.z-f.z);f.ya+=wrapA(w-f.ya)*Math.min(1,dt*4)}else f.ya+=wrapA(f.ya0-f.ya)*Math.min(1,dt*2);put(N.mesh[k],n[k]++,f.x,f.y,f.z,f.ya,f.s||1,f.seed||0,0,f.talk?4:f.sp||0,0,f.col)}
    N.mesh.forEach((q,i)=>{q.m.count=n[i];q.m.instanceMatrix.needsUpdate=true;q.po.needsUpdate=true;q.c1.needsUpdate=true;q.c2.needsUpdate=true})}}
const wrapA=a=>{a=(a+Math.PI)%TAU;if(a<0)a+=TAU;return a-Math.PI};
function put(M,i,x,y,z,ya,s,ph,g,sp,ln,col){if(i>=M.n)return;_q4.setFromAxisAngle(_up,ya);_m4.compose(_v1.set(x,y,z),_q4,_v2.setScalar(s));M.m.setMatrixAt(i,_m4);M.po.setXYZW(i,ph,g,sp,ln);M.c1.setXYZW(i,H16(col[0]),H16(col[1]),H16(col[2]),H16(col[3]));M.c2.setXYZW(i,H16(col[4]),H16(col[5]),0,0)}
const _h=new Map,H16=c=>{let v=_h.get(c);if(v===undefined)_h.set(c,v=parseInt(c.slice(1),16));return v};
/* caballo: malla única animada en GPU */
function horseGeo(){const P=[],N=[],C=[],B=[],I=[],r=THREE;const add=(g,b,s,sh=1)=>{const p=g.attributes.position,n=g.attributes.normal,o=P.length/3;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(s,sh);B.push(b)}for(let i=0;i<g.index.count;i++)I.push(o+g.index.getX(i))};
  const cap=(rad,len,x,y,z,s,rx,rz=0,n=10)=>{const g=new r.CapsuleGeometry(rad,len,4,n);if(s)g.scale(...s);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g};
  add(cap(.31,.85,0,1.28,0,[.95,1,1.05],Math.PI/2),0,0);add(cap(.30,.12,0,1.33,-.5,[1,1,1.05],Math.PI/2),0,0);add(cap(.27,.14,0,1.32,.48,[.95,1,1.1],Math.PI/2),0,0);
  add(cap(.17,.62,0,1.78,.84,[.72,1,1.1],.62),1,0);add(cap(.115,.36,0,2.13,1.24,[.85,1,1],2.02),2,0);add(cap(.085,.06,0,2.0,1.50,[1,1,1],2.02),2,0,.8);for(const s of[-1,1]){add(cap(.032,.09,s*.075,2.34,1.03,[1,1,.6],-.2,0,6),2,0);const e=new r.SphereGeometry(.022,6,5);e.translate(s*.095,2.17,1.18);add(e,2,3)}
  for(let i=0;i<7;i++)add(cap(.05,.13,0,2.32-i*.105,1.0-i*.085,[.5,1,1.5],.6,0,6),1,1);add(cap(.05,.12,0,2.3,1.12,[.7,1,1],1.9,0,6),2,1);
  add(cap(.075,.62,0,1.12,-.92,[1,1,1],-.22,0,7),9,1);
  add(cap(.30,.16,0,1.52,-.02,[1.02,.42,1.1],0),0,2);add(cap(.05,.24,0,1.70,-.28,[1,1,1],0,Math.PI/2,7),0,2,.8);add(cap(.045,.12,0,1.70,.22,[1,1,1],0,Math.PI/2,7),0,2,.8);
  const lg=(x,z,b)=>{add(cap(.095,.34,x,.95,z,[1,1,1.15],0,0,8),b,0);add(cap(.055,.36,x,.47,z,[1,1,1.1],0,0,7),b+1,0,.92);const g=new r.CylinderGeometry(.062,.085,.12,8);g.translate(x,.06,z+.02);add(g,b+1,3)};lg(-.17,.5,3);lg(.17,.5,5);lg(-.18,-.55,7);lg(.18,-.55,10);
  const g=new r.BufferGeometry;g.setAttribute('position',new r.Float32BufferAttribute(P,3));g.setAttribute('normal',new r.Float32BufferAttribute(N,3));g.setAttribute('slot',new r.Float32BufferAttribute(C,2));g.setAttribute('bone',new r.Float32BufferAttribute(B,1));g.setIndex(I);return g}
const HPOSE=`attribute vec2 slot;attribute float bone;attribute vec4 iPo;vec3 rX(vec3 p,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c)+o;}
void pose(inout vec3 p,inout vec3 n){vec3 q=p+n;float f=iPo.x,g=iPo.y;
#define J(O,A) p=rX(p,O,A);q=rX(q,O,A);
 float am=min(g,1.)*.42+max(g-1.,0.)*.42;float b=bone;if(b>2.5&&b<8.5||b>9.5){float fr=b<6.5?1.:-1.;bool r=(b>4.5&&b<6.5)||b>9.5;float ph=f+(r?3.1416:0.)+(fr<0.?1.4:0.);if(g>1.2)ph=f+(r?.55:0.)+(fr<0.?2.6:0.);float z=fr>0.?.5:-.55;bool low=(b==4.||b==6.||b==8.||b==11.);float a=sin(ph)*am,k=max(0.,cos(ph))*am*1.9;if(low){J(vec3(0.,.72,z),fr>0.?k:k*.8)}J(vec3(0.,1.18,z),-a)}
 else if(b==1.||b==2.){float a=sin(f*2.)*.05*min(g,1.)+sin(uT*.7+iPo.w)*.05*(1.-min(g,1.));if(b==2.){J(vec3(0.,2.05,1.0),a*1.4)}J(vec3(0.,1.45,.55),a+(g>1.2?.18:0.))}
 else if(b==9.){J(vec3(0.,1.45,-.8),-.12-min(g,2.)*.30+sin(uT*2.2+iPo.w)*.07)}
 float bob=abs(sin(f))*.05*min(g,1.)+max(g-1.,0.)*sin(f+.6)*.09;p.y+=bob;q.y+=bob;if(g>1.2){float t=sin(f)*.06;J(vec3(0.,1.2,0.),t)}n=normalize(q-p);}`;
const HORSE={list:[]};
function buildHorses(sc,n=14){const g=horseGeo();const po=HORSE.po=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4),c=HORSE.c=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);g.setAttribute('iPo',po);g.setAttribute('iC1',c);
  const m=HORSE.m=new THREE.InstancedMesh(g,patch(new THREE.MeshLambertMaterial({}),{key:'horse',vd:HPOSE+unp+'attribute vec4 iC1;varying vec3 vC;',vn:'vec3 pP=position,pN=normal;pose(pP,pN);objectNormal=pN;',vb:'transformed=pP;{int s=int(slot.x+.5);vec3 c=s==0?uc(iC1.x):s==1?uc(iC1.y):s==2?uc(iC1.z):vec3(.10,.07,.06);vC=c*c*slot.y;}',fd:'varying vec3 vC;',map:'diffuseColor.rgb=vC;'}),n);
  const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});d.onBeforeCompile=s=>{s.uniforms.uT=UN.uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;\n'+HPOSE).replace('#include <begin_vertex>','vec3 pP=position,pN=normal;pose(pP,pN);vec3 transformed=pP;')};d.customProgramCacheKey=()=>'hd';m.customDepthMaterial=d;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;sc.add(m);
  const CO=[['#8a4f2c','#2a1a12'],['#e9e4da','#cfc8ba'],['#3a2a22','#1a1210'],['#a86a3a','#e9d9b8'],['#6e6a68','#3a3634']];const S=[[498,1016,1,90],[492,1020,1,90],[380,985,1,0],[1210,1166,1,45],[572,1206,1,200],[403,1026,1,180],[806,884,2,140],[1236,1226,2,0],[748,834,2,45],[1105,1058,2,100],[850,888,2,10]];
  S.forEach((s,i)=>{const x=s[0]-OX,z=s[1]-OZ;HORSE.list.push({x,z,hx:x,hz:z,y:hAt(x,z),ya:s[3]/57.3,era:s[2],ph:0,g:0,c:CO[i%5],sd:i*1.7,sad:s[2]===1?'#5a3020':'#7a1f34'})})}
function updateHorses(dt,p,era){let n=0;for(const h of HORSE.list){if(h.era!==era&&!h.rid)continue;const d=dist2(h.x,h.z,p.x,p.z);if(d>170&&!h.rid)continue;if(!h.rid){h.g=0;h.y=groundY(era,h.x,h.z,h.y+1,1)}_q4.setFromAxisAngle(_up,h.ya);_m4.compose(_v1.set(h.x,h.y,h.z),_q4,_v2.setScalar(1));HORSE.m.setMatrixAt(n,_m4);HORSE.po.setXYZW(n,h.ph,h.g,0,h.sd);HORSE.c.setXYZW(n,H16(h.c[0]),H16(h.c[1]),H16(h.sad),0);n++}HORSE.m.count=n;HORSE.m.instanceMatrix.needsUpdate=true;HORSE.po.needsUpdate=true;HORSE.c.needsUpdate=true}
