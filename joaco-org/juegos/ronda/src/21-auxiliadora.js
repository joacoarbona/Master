/* ───────── plaza de María Auxiliadora: rehecha con fotos de la calle y del aire como referencia ───────── */
/* ejes propios en metros: x a lo largo de la plaza (de la calle Tenorio a la terraza), z hacia el Tajo; el origen es la esquina norte del edificio blanco */
const PZA={X:759,Y:1149.5,g:42,c:Math.cos(42*Math.PI/180),s:Math.sin(42*Math.PI/180)};
const pzP=(x,z)=>[PZA.X+x*PZA.c-z*PZA.s,PZA.Y+x*PZA.s+z*PZA.c],pzL=(X,Y)=>{X-=PZA.X;Y-=PZA.Y;return[X*PZA.c+Y*PZA.s,-X*PZA.s+Y*PZA.c]};
const PZZ=[[-4,1.2],[-1,-3.4],[0,0],[8.8,0],[8.8,-9],[13.4,-9],[13.6,-1.4],[24.5,-2],[33.9,-2.2],[35,-9],[41.6,-9],[42,-1],[53,1],[52,9.5],[43.5,23],[3,23],[2.4,17.9]]; // contorno
function enPlaza(x,z,m=0){const p=pzL(x+OX,z+OZ);if(p[0]<-4-m||p[0]>53+m||p[1]<-9-m||p[1]>23+m)return false;if(inPoly(p[0],p[1],PZZ))return true;if(m)for(let i=0,j=PZZ.length-1;i<PZZ.length;j=i++)if(segD(p[0],p[1],...PZZ[j],...PZZ[i])<m*m)return true;return false}
/* casas del plano que se cambian por las de las fotos (centro de cada parcela) */
const PZQ=[[732,1141],[737,1138],[731,1135],[738,1148],[745,1147],[760,1138],[763,1148],[767,1143],[783,1163],[791,1160],[787,1167],[788,1155],[797,1149],[792,1147],[798,1138],[802,1141],[768.4,1134.7]];
const plazaQuita=p=>{let x=OX,z=OZ;for(const q of p){x+=q[0]/p.length;z+=q[1]/p.length}return PZQ.some(q=>dist2(x,z,q[0],q[1])<1.3)};
/* plantas de los edificios (ejes de la plaza) */
const fCh=(t,d=0)=>[2.4-.3646*t-.9311*d,17.9-.9311*t+.3646*d]; // fachada de la casa de las chimeneas: t desde el Tajo, d hacia dentro
const PZC={
 chim:[fCh(9.5),fCh(17.35),[-4.7,1.25],[-13.6,.46],[-14.3,8.4],fCh(9.5,8)],porton:[fCh(0),fCh(9.5),fCh(9.5,8),fCh(1.2,6.6)],
 ten1:[[-13.6,.46],[-20.4,-.1],[-21,7.9],[-14.3,8.4]],ten2:[[-20.4,-.1],[-27.2,2.3],[-28,9.6],[-21,7.9]],ten3:[[-27.2,2.3],[-30.4,4.6],[-32,9],[-30.4,13],[-28,9.6]],
 blanco:[[0,0],[8.8,0],[8.8,-14.3],[5.9,-14.3],[5.9,-11.4],[3.9,-11.4],[3.9,-4.8],[0,-4.8]],atico:[[-8.6,-4.35],[-2.9,-3.75],[0,-3.6],[0,-10.2],[-8.2,-10.9]],ten4:[[-14.5,-4.9],[-8.6,-4.35],[-8.2,-10.9],[-13.3,-11.8]],tras:[[-8.2,-10.9],[3.9,-9.5],[3.9,-11.4],[-5.3,-13.3]],vecina:[[5.9,-11.4],[5.9,-14.3],[4.6,-21.5],[-6.3,-21.8],[-6.9,-14.2],[-5.3,-13.3],[3.9,-11.4]],
 terraza:[[24.5,-2],[33.9,-2.2],[34.8,-8.9],[24.1,-8.7]],nave:[[24.1,-8.7],[34.8,-8.9],[28.4,-41],[16.3,-39.1]],
 rest:[[42.2,-1.2],[47.4,-.7],[48,-6.4],[42.8,-6.8]]};
/* el callejón que sube entre la casa blanca y el colegio: la tapia vieja, la franja de piedra del suelo y, en la azotea de la casa, la piscina (agua a la altura y, fondo a la altura f) */
const TAPIA=[[11.6,-1.3],[11.5,-9],[11.6,-14],[11.2,-17.5],[8.6,-23.5],[5,-28],[-5,-31.8],[-6,-39.6],[2.2,-45.6]],CALLEJA=[[10.6,-.9],[10.35,-9],[9.9,-14.2],[8.3,-19.7]],PCI={x0:6.15,x1:8.42,z0:-5.3,z1:-14.05,y:8.23,f:7.58};
/* macizos del jardín */
const PZB=[
 [[4.3,4.9],[17.0,5.15],[17.6,5.7],[17.6,7.5],[17.1,8.0],[7.3,7.8],[6.6,8.5],[8.9,14.2],[8.4,15.1],[7.1,15.4],[6.3,14.9],[3.2,5.9],[3.5,5.2]],
 [[9.6,15.2],[15.4,15.2],[15.4,17.5],[10.2,17.5]],
 [[17.8,15.2],[26.0,15.3],[26.0,17.6],[17.8,17.5]],
 [[20.8,5.7],[21.4,5.2],[36.4,5.5],[37.0,6.1],[36.8,8.3],[36.2,8.8],[21.2,8.4],[20.8,7.9]],
 [[29.4,11.4],[34.2,11.6],[34.6,12.1],[34.4,17.2],[33.8,17.8],[29.9,17.7],[29.4,17.2]]];
const PZF=[10.7,11.2,2.15]; // fuente
/* pavimento de la plaza en una textura aparte: canto, albero, losas y tierra */
function plazaSuelo(){const n=1024,W=96,X0=716,Y0=1116,q=n/W;UN.uPZr.value.set(X0-OX,Y0-OZ,1/W,1/W);
  const mk=f=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,n,n);g.setTransform(q*PZA.c,q*PZA.s,-q*PZA.s,q*PZA.c,(PZA.X-X0)*q,(PZA.Y-Y0)*q);f(g);return g.getImageData(0,0,n,n).data};
  const P=(g,p,c)=>{g.fillStyle=c;g.beginPath();for(const v of p)g.lineTo(v[0],v[1]);g.closePath();g.fill()},R=(g,x,z,w,d,c)=>{g.fillStyle=c;g.fillRect(x,z,w,d)},L=(g,p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();for(const v of p)g.lineTo(v[0],v[1]);g.stroke()};
  const Z=[[-31,-11],[-14.5,-8],[-3,-6],[.5,-2],[8,-2],[8,-14],[5.2,-14],[4,-20],[14.5,-20],[14.5,-2.6],[34.5,-4],[35.3,-14],[42.6,-14],[42.4,-1.5],[53,-1],[62,3],[61,9],[54,10.6],[47,13],[43.6,22.4],[2,21.4],[1.4,18.5],[-5,1.8],[-17,.6],[-31,5]];
  const A=mk(g=>{P(g,Z,'#f00');
    L(g,[[-3.2,-1.2],[4,2.5],[20,2.6],[39,3]],.13,'#000078');for(const s of[[[-31,-10],[-31,5]],[[4.8,-19.8],[11,-19.8]],[[35.3,-13.7],[42.5,-13.7]],[[52.6,-1],[52,10.8]]])L(g,s,.6,'#0000ff');
    L(g,CALLEJA,.36,'#0000d0');
    P(g,[[3.6,5],[37.6,5.5],[39.6,8],[39.8,20.9],[2.6,20.9]],'#0f0');           // albero
    P(g,[[2.4,18.0],[39.9,18.0],[40.2,24],[2.4,24]],'#00f');                      // paseo del balcón
    L(g,[[9.2,18.05],[39.8,18.05]],.3,'#00009c');
    const[fx,fz]=PZF;R(g,fx-3.5,fz-3.3,7,6.6,'#00009c');R(g,fx-3.15,fz-2.95,6.3,5.9,'#00f');
    for(const[x,z,w,d]of[[17.6,5.2,3.2,.45],[15.4,17.2,2.4,.35],[26,17.3,3.4,.35],[37.2,5.8,.4,12]])R(g,x,z,w,d,'#00f');
    for(const b of PZB)P(g,b,'#000')});
  const M=mk(g=>P(g,Z,'#fff')),D=new Uint8Array(n*n*4);for(let i=0;i<n*n*4;i+=4){D[i]=A[i];D[i+1]=A[i+1];D[i+2]=A[i+2];D[i+3]=M[i]}
  const t=new THREE.DataTexture(D,n,n,THREE.RGBAFormat);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=ANISO;t.needsUpdate=true;UN.uPZ.value=t}
/* la sombra del pie de los muros se borra donde había casas y se pinta donde las hay ahora */
function plazaSombra(im){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);const T=p=>{g.beginPath();for(const v of p){const q=pzP(v[0],v[1]);g.lineTo(q[0],q[1])}g.closePath()};
  g.globalCompositeOperation='multiply';g.fillStyle='#00ffff';T([[-34,-13],[14.6,-22],[15.5,-44],[36,-41],[43,-10],[49,-8],[49,24],[-34,22]]);g.fill();g.globalCompositeOperation='lighter';g.lineJoin='round';
  for(const k in PZC){T(PZC[k]);g.fillStyle='#900000';g.fill();for(const w of[9,7,5,3.4,2]){g.lineWidth=w;g.strokeStyle='#180000';g.stroke()}}return c}
/* calles y contornos del plano en la zona */
function plazaPlano(){const W=(x,z)=>{const p=pzP(x,z);return[+(p[0]-OX).toFixed(1),+(p[1]-OZ).toFixed(1)]},es=(p,X,Y)=>dist2(p[0]+OX,p[1]+OZ,X,Y)<.6,A=W(11.2,2.4),B=W(38.6,3.4);
  for(const e of DATA.graphA){const p=e[2];for(const i of[0,p.length-1]){if(es(p[i],766.2,1157.5))p[i]=A;else if(es(p[i],789.2,1178.5))p[i]=B}
    const r=(X,Y,...n)=>{const i=p.findIndex(q=>es(q,X,Y));if(i<0)return 0;const d=i&&dist2(...p[i-1],...n[0])>dist2(...p[i-1],...n[n.length-1]);p.splice(i,1,...(d?n.reverse():n));return 1};
    r(746.5,1136.5,W(-9.5,-2),W(-18,-2.6));if(r(760.5,1156.5,W(4.4,2.3),W(-1.6,-.9)));if(r(766.5,1160.5,W(16,2.2)))r(772.5,1167.5,W(23,2.3));r(781.5,1175.5,W(33,2.7));r(777.5,1142.5,W(10.2,-1.2),W(10.2,-8.5),W(10,-14.6),W(8.1,-19))}
  const fuera=(L,f)=>{for(let i=L.length-1;i>=0;i--){let x=0,z=0;for(const q of L[i]){x+=q[0]/L[i].length;z+=q[1]/L[i].length}if(f(x+OX,z+OZ))L.splice(i,1)}},plan=P=>P.map(v=>W(v[0],v[1]));
  fuera(DATA.mapA,(X,Y)=>dist2(X,Y,738,1144)<7);fuera(DATA.greens,(X,Y)=>{const p=pzL(X,Y);return p[0]>-2&&p[0]<42&&p[1]>3&&p[1]<24});
  DATA.mapP=Object.values(PZC).map(plan);DATA.pisc=[plan([[PCI.x0,PCI.z0],[PCI.x1,PCI.z0],[PCI.x1,PCI.z1],[PCI.x0,PCI.z1]])];for(const b of PZB)DATA.greens.push(plan(b))}
const PZY=[...TAPIA,[16.3,-41],[24.5,-2]],PZJ=[[-49,3],[-31,3.6],[-30.4,21.8],[-49,21.8]]; // patio del colegio y jardín de Don Bosco
const enPatio=(x,z)=>{const p=pzL(x+OX,z+OZ);return inPoly(p[0],p[1],PZY)||inPoly(p[0],p[1],PZJ)};
const PZS=[['✿','Plaza de María Auxiliadora',...pzP(20,3).map(v=>+v.toFixed(1)),17,1,'En Ronda la llaman El Campillo: jardín, fuente y un balcón sobre la vega. De aquí sale el camino empedrado que baja al Tajo.']];
/* ───── piezas nuevas del taller ───── */
const RJ={cua:[.002,.3204,.2505,.6953],plaza:[.2656,.5078,.6406,.6953],teno:[.6484,.6016,.9902,.6953],tajo:[.6484,.5078,.9902,.5957],disco:[.2695,.3164,.4492,.4961],losa:[.4688,.3203,.7031,.4922],tapa:[.7266,.3223,.8945,.4902]};
Object.assign(Kit.prototype,{
  /* cristales, puertas y agua: una capa de fachada a hueco completo */
  pane(x,y,z,w,h,c,o){this.paneQ([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],c,o)},
  paneQ(a,b,c,d,cod,o={}){const B=buf(this.era,'fac',this.bx,this.bz),C=rgb(o.col||'#fff'),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1,N=[(n[0]*this.c-n[2]*this.s)/l,n[1]/l,(n[0]*this.s+n[2]*this.c)/l],id=o.id===undefined?Math.round(Math.abs(this.ox*7+this.oz*3+a[0]*5+a[1]*11)):o.id,U=o.uv||[[0,0],[1,0],[1,1],[0,1]];let t=-1;[a,b,c,d].forEach((p,i)=>{const q=this.W(p[0],p[2]),j=B.v(q[0],this.y+p[1],q[1],...N,U[i][0],U[i][1],FAC[cod],...C,id);if(!i)t=j});B.i.push(t,t+1,t+2,t,t+2,t+3)},
  /* cuadrilátero que mira hacia n */
  quadN(a,b,c,d,n,l,col,o){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];(uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2]>=0?this.quad(a,b,c,d,l,col,o):this.quad(b,a,d,c,l,col,o)},
  /* prisma de base poligonal */
  prisma(P,y0,y1,o={}){const l=o.lay===undefined?1:o.lay,c=o.col||CW;let A=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]});const S=A>0?P.slice().reverse():P,n=S.length;for(let i=0;i<n;i++){if(o.no&&o.no.includes(A>0?(n*2-2-i)%n:i))continue;const p=S[i],q=S[(i+1)%n];this.quad([p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],l,c,{ao:[o.g||.82,o.g||.82,1,1],sc:o.sc})}
    const t=THREE.ShapeUtils.triangulateShape(S.map(p=>new THREE.Vector2(p[0],p[1])),[]),f=(y,up,lay,col)=>{for(const q of t){const a=S[q[0]],b=S[q[1]],e=S[q[2]],w=(b[0]-a[0])*(e[1]-a[1])-(b[1]-a[1])*(e[0]-a[0])<0,v=p=>[p[0],y,p[1]];w===up?this.tri(v(a),v(b),v(e),lay,col):this.tri(v(a),v(e),v(b),lay,col)}};if(!o.nt)f(y1,true,o.tl===undefined?l:o.tl,o.tc||c);if(o.bot)f(y0,false,l,o.bc||c)},
  /* fachada con huecos de verdad: de P a Q, de izquierda a derecha según se mira; vanos {x,y,w,h,k,r} */
  fach(P,Q,y0,h,V=[],o={}){const dx=Q[0]-P[0],dz=Q[1]-P[1],L=Math.hypot(dx,dz),k=this.sub((P[0]+Q[0])/2,(P[1]+Q[1])/2,Math.atan2(dz,dx)*57.29578,y0),d=o.d||.36,b=o.b===undefined?1.4:o.b;k.wall(0,-b,-d/2,L+(o.mas||0),h+b,d,V.map(v=>({x:v.x-L/2,y:v.y+b,w:v.w,h:v.h,t:v.t||'r',n:v.n})),{lay:o.lay,col:o.col,solid:0,g:o.g||1,sc:o.sc,tapas:0});for(const v of V)k.vano(v.x-L/2,v,o);k.L=L;return k},
  vano(x,v,o){const{w,h,y}=v,k=v.k||'ven',z=v.z===undefined?-.24:v.z;if(k!=='hueco')this.pane(x,y,z,w,h,v.c||{ven:'g1',bal:'g1',sot:'g0',pta:'g5',porton:'g2',mod:'g4'}[k]||'g1',{col:v.pc||(k==='sot'?'#8a8f8c':'#fff')});if(k==='pta'||k==='porton'||k==='bal'&&y<.5)this.box(x,y-.7,-.13,w,.715,.27,{lay:18,col:'#c4bba8',g:1});if(k==='ven'&&v.s!==0||k==='mod')this.box(x,y-.07,.0,w+.18,.07,.24,{lay:0,col:v.sc||'#f2efe6',g:1});
    if(v.r==='plana')this.iron([x-w/2,y,-.05],[x+w/2,y,-.05],[x+w/2,y+h,-.05],[x-w/2,y+h,-.05],[.505,.505,.505+.49*Math.min(1,w/1.1),.995]);if(v.r==='cua'){const u=Math.min(1,w/1.26),q=Math.min(1,h/1.75);this.iron([x-w/2,y,.02],[x+w/2,y,.02],[x+w/2,y+h,.02],[x-w/2,y+h,.02],[RJ.cua[0],RJ.cua[1],lerp(RJ.cua[0],RJ.cua[2],u),lerp(RJ.cua[1],RJ.cua[3],q)],'#fff','reja')}
    if(v.r==='vuelo')this.jaula(x,v.jy===undefined?y-.28:v.jy,v.jw||w+.5,v.jh||h+.55,v.jd||.3);if(v.f)this.maceta(x,y,.02,w);if(k==='bal'&&v.b)this.balcon(x,y,v.b,v.bd||.6,v)},
  jaula(x,y,w,h,d){const R=[.505,.505,.995,.995],a=x-w/2,b=x+w/2,u=R[0]+(R[2]-R[0])*Math.min(1,d/w);this.iron([a,y,d],[b,y,d],[b,y+h,d],[a,y+h,d],R);this.iron([a,y,0],[a,y,d],[a,y+h,d],[a,y+h,0],[R[0],R[1],u,R[3]]);this.iron([b,y,d],[b,y,0],[b,y+h,0],[b,y+h,d],[R[0],R[1],u,R[3]]);for(const Y of[y,y+h])this.box(x,Y-.02,d/2,w+.03,.035,d+.02,{lay:0,col:'#23262b',g:1,bot:1})},
  maceta(x,y,z,w){this.iron([x-w*.5,y,z+.06],[x+w*.5,y,z+.06],[x+w*.5,y+.58,z+.06],[x-w*.5,y+.58,z+.06],[.01,.01,.01+.48*Math.min(1,w/1.6),.45])},
  balcon(x,y,w,d,v={}){this.box(x,y-.15,d/2,w,.15,d,{lay:0,col:'#f1ede3',g:1,bot:1});const a=x-w/2+.05,b=x+w/2-.05;this.rail(a,d-.05,b,d-.05,y,1.0);this.rail(a,.02,a,d-.05,y,1.0);this.rail(b,d-.05,b,.02,y,1.0);if(v.fl)this.maceta(x,y+.02,d-.16,w*.8)},
  /* tejado sobre planta convexa: un faldón por cada lado con alero; o.no = lados sin alero (medianeras) */
  tejado(P,y,sl,o={}){const n=P.length,ov=o.ov===undefined?.46:o.ov,no=o.no||[],s=LSCALE[5],col=o.col||'#efe6dd',ny=1/Math.hypot(1,sl);let cx=0,cz=0;for(const p of P){cx+=p[0]/n;cz+=p[1]/n}
    const E=P.map((p,i)=>{const q=P[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),ex=(q[0]-p[0])/l,ez=(q[1]-p[1])/l;let nx=-ez,nz=ex;if((cx-p[0])*nx+(cz-p[1])*nz<0){nx=-nx;nz=-nz}return{p,q,ex,ez,nx,nz,l,f:no.includes(i)?0:ov}}),D=(e,x)=>e.nx*(x[0]-e.p[0])+e.nz*(x[1]-e.p[1]);
    const X=E.map((e,i)=>{const a=E[(i+n-1)%n],d=a.nx*e.nz-a.nz*e.nx,A=a.nx*e.p[0]+a.nz*e.p[1]-a.f,B=e.nx*e.p[0]+e.nz*e.p[1]-e.f;return Math.abs(d)<1e-3?[e.p[0]-e.nx*e.f,e.p[1]-e.nz*e.f]:[(A*e.nz-B*a.nz)/d,(a.nx*B-e.nx*A)/d]});let top=0;const B=this.b(),C=rgb(col);
    E.forEach((e,i)=>{if(no.includes(i))return;let Q=X.slice();E.forEach((f,j)=>{if(j===i||no.includes(j)||Q.length<3)return;const R=[];for(let a=0;a<Q.length;a++){const u=Q[a],v=Q[(a+1)%Q.length],du=D(f,u)-D(e,u)+f.f*0,dv=D(f,v)-D(e,v);if(du>=-1e-6)R.push(u);if(du*dv<0&&Math.abs(du-dv)>1e-6){const t=du/(du-dv);R.push([lerp(u[0],v[0],t),lerp(u[1],v[1],t)])}}Q=R});if(Q.length<3)return;
      const id=Q.map(q=>{const d=D(e,q);top=Math.max(top,d*sl);return this._v(B,[q[0],y+d*sl,q[1]],[-e.nx*sl*ny,ny,-e.nz*sl*ny],((q[0]-e.p[0])*e.ex+(q[1]-e.p[1])*e.ez)/s,d/ny/s,5,C)});let A=0;Q.forEach((p,a)=>{const q=Q[(a+1)%Q.length];A+=p[0]*q[1]-q[0]*p[1]});for(let a=1;a<id.length-1;a++)A<0?B.i.push(id[0],id[a],id[a+1]):B.i.push(id[0],id[a+1],id[a]);
      // alero: canto de tejas, sofito y cornisa
      const a=X[i],b=X[(i+1)%n],ye=y-e.f*sl,O=[-e.nx,0,-e.nz],W=[e.p[0],e.p[1]],Z=[e.q[0],e.q[1]];if(e.f){this.quadN([a[0],ye-.13,a[1]],[b[0],ye-.13,b[1]],[b[0],ye+.01,b[1]],[a[0],ye+.01,a[1]],O,5,'#f3dcc8',{sc:.55});this.quadN([W[0],y-.2,W[1]],[Z[0],y-.2,Z[1]],[b[0],ye-.12,b[1]],[a[0],ye-.12,a[1]],[0,-1,0],0,o.sof||'#cfc6b6',{ao:[.55,.55,.8,.8]});const m=this.sub((W[0]+Z[0])/2,(W[1]+Z[1])/2,Math.atan2(e.ez,e.ex)*57.29578);m.box(0,y-.34,0,e.l+.1,.18,.24,{lay:0,col:o.cor||'#f6f3ea',g:1})}});
    // hastiales de las medianeras
    for(const i of no){const e=E[i],N=14,H=t=>{const x=[lerp(e.p[0],e.q[0],t),lerp(e.p[1],e.q[1],t)];let m=9;E.forEach((f,j)=>{if(!no.includes(j))m=Math.min(m,D(f,x))});return[x[0],y+Math.max(0,m)*sl,x[1]]};for(let a=0;a<N;a++){const u=H(a/N),v=H((a+1)/N);this.quadN([u[0],y-.05,u[2]],[v[0],y-.05,v[2]],v,u,[-e.nx,0,-e.nz],1,o.wc||CW,{})}}return top},
  chimenea(x,y,z,g=0,h=1.55,s=1){const k=this.sub(x,z,g);k.box(0,y-.9,0,.66*s,h+.9,.62*s,{col:'#fbf9f3',g:.95});const t=y+h,q=.27*s;k.box(0,t,0,.74*s,.07,.70*s,{lay:4,col:'#c98f68',g:1});for(const a of[-1,1])for(const b of[-1,1])k.box(a*q,t+.07,b*q*.92,.13*s,.30,.13*s,{lay:4,col:'#c08560',g:.8});k.box(0,t+.07,0,.40*s,.28,.38*s,{lay:0,col:'#241a15'});k.box(0,t+.37,0,.76*s,.07,.72*s,{lay:4,col:'#c98f68',g:1});k.pyr(0,t+.44,0,.72*s,.68*s,.34,{col:'#f7f4ec'})},
  /* seto recortado sobre bordillo */
  seto(x0,z0,x1,z1,h=.62){const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L)),a=Math.atan2(z1-z0,x1-x0),t=VK.indexOf('seto');for(let i=0;i<n;i++){const f=(i+.5)/n,x=lerp(x0,x1,f),z=lerp(z0,z1,f),y=this.h(x,z);this.box(x,y-.15,z,L/n+.03,h+.12,.44,{ry:a*57.29578,lay:19,col:'#dfe6c8',g:.62});const p=this.W(x,z);VEG.list.push([t,p[0],this.y+y,p[1],h/.6,-(this.a+a),this.era,h2(Math.round(p[0]*9),Math.round(p[1]*9),6)])}
    const m=this.sub((x0+x1)/2,(z0+z1)/2,a*57.29578),g=Math.max(this.h(x0,z0),this.h(x1,z1));m.solid(0,0,L,.42,g-1,g+h,{no:1,cam:0})},
  bordillo(x0,z0,x1,z1,o={}){const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/.95)),a=Math.atan2(z1-z0,x1-x0)*57.29578;for(let i=0;i<n;i++){const f=(i+.5)/n,x=lerp(x0,x1,f),z=lerp(z0,z1,f),v=h2(Math.round(x*7),Math.round(z*7),31),c=.86+v*.14;this.box(x,this.h(x,z)-.3,z,L/n-.018,.3+(o.h||.17),o.w||.2,{ry:a,lay:18,col:SRGB(.90*c,.83*c,.71*c),g:.8})}},
  /* macizo cerrado: bordillo y seto por dentro; sin = lados sin seto */
  macizo(P,o={}){let A=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]});const s=A>0?1:-1;P.forEach((p,i)=>{const q=P[(i+1)%P.length],L=dist2(...p,...q),ex=(q[0]-p[0])/L,ez=(q[1]-p[1])/L,nx=-ez*s,nz=ex*s;this.bordillo(p[0]+nx*.1,p[1]+nz*.1,q[0]+nx*.1,q[1]+nz*.1);if(o.sin&&o.sin.includes(i))return;const e=L>1.4?.34:.1,w=.46;this.seto(p[0]+nx*w+ex*e,p[1]+nz*w+ez*e,q[0]+nx*w-ex*e,q[1]+nz*w-ez*e,o.h)})},
  planta(t,x,z,s=1,g=null){const p=this.W(x,z);VEG.list.push([VK.indexOf(t),p[0],hAt(p[0],p[1]),p[1],s,g===null?h2(Math.round(x*7),Math.round(z*7),4)*TAU:g,this.era,h2(Math.round(x*5),Math.round(z*5),6)])},
  /* muro con albardilla de teja o de piedra */
  muro(x0,z0,x1,z1,h,o={}){const L=Math.hypot(x1-x0,z1-z0),k=this.sub((x0+x1)/2,(z0+z1)/2,Math.atan2(z1-z0,x1-x0)*57.29578),g=Math.min(this.h(x0,z0),this.h(x1,z1),this.h((x0+x1)/2,(z0+z1)/2)),G=o.y===undefined?Math.max(this.h(x0,z0),this.h(x1,z1)):o.y,d=o.d||.36;k.box(0,g-1,0,L,G+h-g+1,d,{lay:o.lay,col:o.col,g:.9});if(o.zoc)k.box(0,g-1,0,L+.02,G+o.zoc-g+1,d+.08,{lay:18,col:'#e8dfca',g:.8});if(o.teja!==0){k.quad([-L/2,G+h-.03,d/2+.14],[L/2,G+h-.03,d/2+.14],[L/2,G+h+.17,0],[-L/2,G+h+.17,0],5,'#f3e8dd',{sc:.8});k.quad([L/2,G+h-.03,-d/2-.14],[-L/2,G+h-.03,-d/2-.14],[-L/2,G+h+.17,0],[L/2,G+h+.17,0],5,'#f3e8dd',{sc:.8})}else k.box(0,G+h,0,L+.04,.08,d+.12,{lay:18,col:'#efe8d8',g:1,bot:1});k.solid(0,0,L,d,g-1.5,G+h+.1);return k},
  rotulo(x,y,z,w,h,r){this.iron([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],RJ[r],'#fff','reja')},
  farolPared(x,y){this.iron([x,y,.02],[x,y,.62],[x,y+.72,.62],[x,y+.72,.02],[.51,.13,.89,.5]);const p=this.W(x,.45);GLOWS.push([p[0],this.y+y+.40,p[1],this.era]);LAMPS.push([p[0],this.y+y+.3,p[1],this.era,.9])},
});
/* ───── levantado de la plaza ───── */
Object.assign(Kit.prototype,{
  /* alfombra pegada al terreno: pistas y rayas */
  tapiz(x,z,w,d,ry,lay,col,dy=.05,st=2){const k=this.sub(x,z,ry),nx=Math.max(1,Math.round(w/st)),nz=Math.max(1,Math.round(d/st));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=-w/2+w*i/nx,b=-w/2+w*(i+1)/nx,c=-d/2+d*j/nz,e=-d/2+d*(j+1)/nz,P=(u,v)=>[u,k.h(u,v)+dy,v];k.quad(P(a,e),P(b,e),P(b,c),P(a,c),lay,col,{u0:a+99,v0:99-e})}return k},
  /* mirador acristalado de la calle Tenorio, sobre zócalo de piedra dorada */
  cierro(x,w=1.55,b=1.15,h=2.15,d=.46){this.box(x,-.8,d/2,w,b+.8,d,{lay:2,col:'#e6c288',g:.8});this.box(x,b,d/2,w+.12,.09,d+.1,{lay:0,col:'#efe2c4',g:1});this.pane(x,b+.09,d,w,h,'g3');this.paneQ([x-w/2,b+.09,0],[x-w/2,b+.09,d],[x-w/2,b+.09+h,d],[x-w/2,b+.09+h,0],'g3',{uv:[[0,0],[.33,0],[.33,1],[0,1]]});this.paneQ([x+w/2,b+.09,d],[x+w/2,b+.09,0],[x+w/2,b+.09+h,0],[x+w/2,b+.09+h,d],'g3',{uv:[[0,0],[.33,0],[.33,1],[0,1]]});this.box(x,b+.09+h,d/2,w+.14,.16,d+.14,{lay:0,col:'#232a27',g:1});this.solid(x,d/2,w,d,-1,b+h,{cam:0})},
  mesa(x,z,g=0,n=4){const y=this.h(x,z);this.cyl(x,y,z,.24,.05,.06,8,{lay:0,col:'#3a3d40'});this.cyl(x,y,z,.035,.035,.72,6,{lay:0,col:'#4a4d50'});this.box(x,y+.72,z,.82,.035,.82,{lay:0,col:'#f6f3ea',g:1,ry:g,bot:1});for(let i=0;i<n;i++){const a=(g+i*360/n)*Math.PI/180,q=this.sub(x+Math.cos(a)*.78,z+Math.sin(a)*.78,g+i*360/n+90,y);q.box(0,.43,0,.42,.05,.42,{lay:6,col:'#d9b98c',g:1,bot:1});q.box(0,.48,-.2,.40,.42,.04,{lay:6,col:'#d9b98c',g:1});for(const u of[-.18,.18])for(const v of[-.18,.18])q.box(u,0,v,.035,.43,.035,{lay:0,col:'#8f9498'})}this.solid(x,z,.8,.8,y,y+.75,{cam:0})},
  sombrilla(x,z,w=3.1,c='#fbf8ef',g=0){const y=this.h(x,z),k=this.sub(x,z,g,y);k.cyl(0,0,0,.05,.045,2.95,8,{lay:0,col:'#e9e5da'});k.box(0,0,0,.62,.10,.62,{lay:0,col:'#8d8f8c'});k.pyr(0,2.45,0,w,w,.62,{lay:0,col:c});const W=w/2;for(const[a,b]of[[[-W,W],[W,W]],[[W,W],[W,-W]],[[W,-W],[-W,-W]],[[-W,-W],[-W,W]]]){k.quad([a[0],2.24,a[1]],[b[0],2.24,b[1]],[b[0],2.46,b[1]],[a[0],2.46,a[1]],0,c,{ao:[.9,.9,1,1]});k.quad([b[0]*.995,2.24,b[1]*.995],[a[0]*.995,2.24,a[1]*.995],[a[0]*.995,2.46,a[1]*.995],[b[0]*.995,2.46,b[1]*.995],0,c,{ao:[.7,.7,.7,.7]});k.tri([b[0],2.45,b[1]],[a[0],2.45,a[1]],[0,3.02,0],0,'#d9d2c2')}this.solid(x,z,.3,.3,y,y+2.4,{cam:0,no:1})},
  jardinera(x,z,w,d,g=0,p='rosal'){const y=this.h(x,z);this.box(x,y-.1,z,w,.56,d,{ry:g,lay:18,col:'#d8c8ac',g:.8,tl:11,tc:'#7a5a44'});const n=Math.max(1,Math.round(w/.55)),k=this.sub(x,z,g);for(let i=0;i<n;i++){const q=k.W(-w/2+w*(i+.5)/n,0);VEG.list.push([VK.indexOf(p),q[0],this.y+y+.36,q[1],.85,h2(i,Math.round(x*7),3)*TAU,this.era,h2(i,Math.round(z*5),6)])}k.solid(0,0,w,d,y-.5,y+.5,{cam:0})},
});
function plazaAuxiliadora(){
  const k=new Kit(1,PZA.X,PZA.Y,PZA.g),G=(x,z)=>k.h(x,z),BL='#fdfcf8',mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],gm=P=>P.reduce((a,p)=>Math.min(a,G(p[0],p[1])),9),gM=P=>P.reduce((a,p)=>Math.max(a,G(p[0],p[1])),-9);
  // cuerpo macizo: paredes lisas en los lados sin fachada y base sólida
  const cuerpo=(P,y0,h,no,o={})=>{k.prisma(P,gm(P)-1.2,y0+h,{nt:1,no,col:o.col||BL,g:.95});k.solidP(P,gm(P)-3,y0+h+(o.sobre||.5),{tag:'casa'})};
  /* ── casa de las chimeneas, en la esquina con Tenorio ── */
  {const P=PZC.chim,y=G(...mid(P[0],P[1])),H=7.6;cuerpo(P,y,H,[0,1,2]);
    const f=k.fach(P[0],P[1],y,H,[{x:.78,y:.56,w:.32,h:.25,k:'sot',z:-.1,pc:'#4a4d4c'},{x:2.02,y:.17,w:.95,h:1.03,k:'sot',r:'plana'},{x:2.02,y:2.62,w:.92,h:1.08,r:'plana',f:1},{x:2.02,y:5.25,w:.9,h:1.3},
      {x:5.3,y:2.66,w:.62,h:1.02,r:'vuelo',jy:2.37,jw:1.2,jh:1.72,jd:.32},{x:5.3,y:.27,w:.62,h:1.02,r:'vuelo',jy:.12,jw:1.2,jh:1.96,jd:.32},{x:7.06,y:1.7,w:.58,h:1.95,r:'plana'},{x:7.06,y:4.66,w:.64,h:1.98,k:'bal'}],{col:BL});
    f.box(5.3-f.L/2,2.24,.17,1.26,.13,.34,{lay:0,col:'#f6f3ea',g:1});f.box(5.3-f.L/2,.0,.17,1.26,.12,.34,{lay:0,col:'#f0ece2',g:1});f.farolPared(.62-f.L/2,2.95);f.box(.16-f.L/2,2.42,.02,.17,.22,.03,{lay:0,col:'#f3efe4'});f.rotulo(3.7-f.L/2,2.75,.03,1.25,.62,'plaza');
    k.fach(P[1],P[2],y,H,[],{col:BL,d:.3});
    const t=k.fach(P[2],P[3],y,H,[{x:1.0,y:4.66,w:.7,h:1.98,k:'bal'},{x:1.05,y:.95,w:.55,h:1.7,r:'plana'},{x:2.75,y:.06,w:1.05,h:2.25,k:'pta'},{x:4.3,y:4.66,w:.9,h:2.0,k:'bal',b:1.7,fl:1},{x:7.2,y:4.66,w:.9,h:2.0,k:'bal',b:1.7}],{col:BL});t.cierro(4.75-t.L/2);t.cierro(7.3-t.L/2);t.rotulo(1.75-t.L/2,3.0,.03,.86,.24,'teno');
    // balcón que dobla la esquina
    {const n0=[.9311,-.3646],n2=[.088,-.996],q=(p,n,d)=>[p[0]+n[0]*d,p[1]+n[1]*d],a=fCh(15.95),e=[P[2][0]-1.55,P[2][1]-.137],B=[a,q(a,n0,.6),[P[1][0]+.62,P[1][1]-.46],[P[2][0]+.32,P[2][1]-.66],q(e,n2,.6),e],yb=y+4.62;k.prisma(B,yb-.17,yb,{lay:0,col:'#f6f3ea',g:1,bot:1,bc:'#d8d2c6'});for(let i=0;i<5;i++){const u=B[i],v=B[i+1],m=[P[1][0],P[1][1]],s=p=>[lerp(p[0],m[0],.05),lerp(p[1],m[1],.05)],A=i?s(u):u,C=i<4?s(v):v;k.rail(A[0],A[1],C[0],C[1],yb,1.02)}
      for(const[x,z,g]of[[-3.05,1.75,66],[-3.55,1.1,40],[-5.3,.72,5]]){const m=k.sub(x,z,g+90,yb);m.maceta(0,.02,0,.72)}}
    k.tejado(P,y+H,.40,{no:[3,5]});const ch=(x,d,h,s)=>{const p=[P[0][0]-.3646*x-.9311*d,P[0][1]-.9311*x+.3646*d];k.chimenea(p[0],y+H+.40*d,p[1],66,h,s)};ch(2.05,2.0,1.75,1);ch(3.95,3.7,1.35,.92);ch(4.65,4.4,1.0,.8);ch(-1.2,4.6,1.0,.85)}
  /* ── casa del portón ── */
  {const P=PZC.porton,y=G(...mid(P[0],P[1])),H=7.95;cuerpo(P,y,H,[0,2,3]);const X=x=>x-f.L/2;
    const f=k.fach(P[0],P[1],y,H,[{x:1.75,y:1.0,w:1.0,h:1.55,r:'vuelo'},{x:4.35,y:1.0,w:1.0,h:1.55,r:'vuelo'},{x:7.95,y:.14,w:1.95,h:3.2,k:'porton',z:-.3},{x:1.75,y:5.0,w:.95,h:1.4},{x:4.35,y:4.75,w:.95,h:2.1,k:'bal',b:1.75,fl:1},{x:7.5,y:4.95,w:.62,h:1.62,t:'a',s:0},{x:8.4,y:4.95,w:.62,h:1.62,t:'a',s:0}],{col:BL});
    for(const s of[-1,1])f.box(X(7.95)+s*1.30,-.7,.04,.62,4.6,.2,{lay:4,col:'#e2dcc8',g:.85});f.box(X(7.95),3.34,.04,1.98,.56,.2,{lay:4,col:'#e2dcc8',g:1});f.box(X(7.95),3.9,.09,3.5,.2,.36,{lay:0,col:'#e9d8b6',g:1});f.box(X(7.95),-.6,.2,2.5,.72,.7,{lay:18,col:'#e6dcc6',g:.9});k.solidP([fCh(6.7,-.5),fCh(9.2,-.5),fCh(9.2),fCh(6.7)],y-1,y+.12);
    f.box(X(7.95),4.72,.14,2.35,.2,.32,{lay:0,col:'#f6f3ea',g:1,bot:1});f.rail(X(6.85),.26,X(9.05),.26,4.92,.7);
    k.facade(...P[3],...P[0],y,[['a6','a2'],['b2','b2']],{col:BL,hs:[3.6,4.35]});k.facade(...P[2],...P[3],y,[['a6','a2','a6'],['b2','b1','b2']],{col:BL,hs:[3.6,4.35]});
    k.tejado(P,y+H,.36,{no:[1],col:'#fff3e8'});k.chimenea(...(p=>[p[0],y+H+1.0,p[1]])(fCh(3.4,3.4)),66,1.2,.9)}
  /* ── calle Tenorio, acera de la izquierda ── */
  const tenorio=(P,H,V,C,o={})=>{const y=G(...mid(P[0],P[1])),n=P.length;cuerpo(P,y,H,[0]);const f=k.fach(P[0],P[1],y,H,V,{col:o.col||BL});for(const c of C)f.cierro(c-f.L/2);if(o.zoc)f.box(0,-1,.02,f.L,1+o.zoc,.06,{lay:0,col:'#d8c6a0',g:.9});k.tejado(P,y+H,.38,{no:o.no||[1,n-1],col:o.tj});if(o.ch)k.chimenea(...o.ch.map((v,i)=>i===1?y+H+v:v),0,1.2,.85);return f};
  tenorio(PZC.ten1,7.2,[{x:1.15,y:.06,w:1.05,h:2.3,k:'pta'},{x:1.15,y:4.2,w:.95,h:2.1,k:'bal',b:1.7},{x:3.3,y:4.2,w:.95,h:2.1,k:'bal',b:1.7,fl:1},{x:5.55,y:4.2,w:.95,h:2.1,k:'bal',b:1.7}],[3.3,5.55],{ch:[-17,1.0,3]});
  tenorio(PZC.ten2,6.8,[{x:1.3,y:.9,w:1.0,h:1.5,r:'vuelo'},{x:3.6,y:.06,w:1.25,h:2.45,k:'pta'},{x:1.3,y:4.0,w:.95,h:2.05,k:'bal',b:1.6},{x:3.6,y:4.0,w:.95,h:2.05,k:'bal',b:1.6,fl:1},{x:5.9,y:4.4,w:.9,h:1.35}],[5.9],{col:'#fbf6ea',tj:'#e6d8cb'});
  tenorio(PZC.ten3,6.3,[{x:1.5,y:.9,w:1.0,h:1.5,r:'plana'},{x:1.5,y:3.9,w:.9,h:1.35}],[],{no:[3,4]});
  casaPiscina(k,G);callejon(k,G);
  /* ── casas entre el edificio blanco y Tenorio ── */
  {const P=PZC.atico,y=G(-4.3,-4),H=6.5;cuerpo(P,y,H,[]);const f=k.fach([-8.6,-4.35],[0,-3.6],y,H,[{x:1.4,y:.9,w:1.0,h:1.5,r:'vuelo'},{x:3.7,y:.06,w:1.1,h:2.3,k:'pta'},{x:6.0,y:.9,w:1.0,h:1.5,r:'vuelo'},{x:1.4,y:3.9,w:.95,h:2.05,k:'bal',b:1.6,fl:1},{x:3.7,y:4.25,w:.9,h:1.3},{x:6.0,y:3.9,w:.95,h:2.05,k:'bal',b:1.6}],{col:'#fbf4e6'});f.box(0,-1,.02,f.L,1.75,.05,{lay:0,col:'#d9b877',g:.9});k.tejado([[-8.6,-4.35],[0,-3.6],[0,-10.2],[-8.2,-10.9]],y+H,.38,{no:[1,3]});
    const Q=PZC.ten4,z=G(-11.5,-5),h=7.0;cuerpo(Q,z,h,[0]);k.fach(Q[0],Q[1],z,h,[{x:1.3,y:.9,w:1.0,h:1.5,r:'plana'},{x:3.2,y:.06,w:1.1,h:2.3,k:'pta'},{x:4.9,y:.9,w:.9,h:1.4,r:'plana'},{x:1.3,y:4.1,w:.95,h:2.05,k:'bal',b:1.55},{x:4.5,y:4.1,w:.95,h:2.05,k:'bal',b:1.55,fl:1}],{col:BL});k.tejado(Q,z+h,.36,{no:[1,3],col:'#f6ebe0'});}
  /* ── colegio: tapia, edificio de azotea roja, nave larga y patio ── */
  {const mu={zoc:.7,col:BL};k.muro(12,-1.31,17.5,-1.62,2.9,mu);k.muro(20.7,-1.8,24.4,-2,2.9,mu);for(const[x,z]of[[17.5,-1.62],[20.7,-1.8]]){const y=G(x,z);k.box(x,y-.6,z,.62,4.1,.62,{lay:18,col:'#efe6d2'});k.box(x,y+3.5,z,.78,.14,.78,{lay:18,col:'#f3ecdc',g:1,bot:1});k.pyr(x,y+3.64,z,.7,.7,.2,{lay:0,col:'#ece4d2'});k.solid(x,z,.6,.6,y-1,y+3.5)}
    for(const[x,z,g]of[[17.8,-1.7,-104],[20.4,-1.85,-72]]){const q=k.sub(x,z,g,G(x,z));q.box(.72,.12,0,1.44,2.55,.05,{lay:0,col:'#2e4a3c',g:1});for(let i=0;i<7;i++)q.box(.12+i*.2,.1,.0,.03,2.75,.09,{lay:0,col:'#22382e'});q.solid(.72,0,1.44,.12,0,2.6,{cam:0})}
    for(let i=5;i<TAPIA.length;i++)k.muro(...TAPIA[i-1],...TAPIA[i],2.6,{col:BL,zoc:.4});
    const P=PZC.terraza,y=G(29,-2),H=6.5;cuerpo(P,y,H-.05,[0,1,3]);const v=(n,L,f)=>Array.from({length:n},(_,i)=>f(L*(i+.5)/n,i)).flat(),L0=dist2(...P[0],...P[1]),L1=dist2(...P[1],...P[2]),L3=dist2(...P[3],...P[0]);
    const f=k.fach(P[0],P[1],y,H+.95,v(4,L0,(x,i)=>[i===1?{x,y:.1,w:1.7,h:2.5,k:'pta'}:{x,y:1.05,w:1.05,h:1.55,r:'plana'},{x,y:4.05,w:1.05,h:1.6}]),{col:BL}),g=k.fach(P[1],P[2],y,H+.95,v(3,L1,x=>[{x,y:1.05,w:1.0,h:1.55,r:'plana'},{x,y:4.05,w:1.0,h:1.6}]),{col:BL}),e=k.fach(P[3],P[0],y,H+.95,v(3,L3,x=>[{x,y:1.05,w:1.0,h:1.55,r:'plana'},{x,y:4.05,w:1.0,h:1.6}]),{col:BL});for(const q of[f,g,e]){q.box(0,-1,.03,q.L+.06,1.8,.08,{lay:18,col:'#e6dcc6',g:.85});q.box(0,3.35,.04,q.L+.08,.14,.12,{lay:0,col:'#ece3cf',g:1});q.box(0,H+.95,-.16,q.L+.1,.1,.46,{lay:0,col:'#ece3cf',g:1})}
    k.prisma(P,y+H-.3,y+H,{lay:0,col:'#c65a4c',g:1});k.muro(...P[2],...P[3],.95,{y:y+H,col:BL,teja:0});
    const N=PZC.nave,S=[0,1,2];for(const i of S){const a=i/3,b=(i+1)/3,l=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)],Q=[l(N[0],N[3],a),l(N[1],N[2],a),l(N[1],N[2],b),l(N[0],N[3],b)],yq=Math.max(G(...mid(Q[1],Q[2])),G(...mid(Q[0],Q[3])))+.05,h=6.6;cuerpo(Q,yq,h,[]);const w=.03,dx=[.98*w,-.19*w];k.facade(Q[1][0]+dx[0],Q[1][1]+dx[1],Q[2][0]+dx[0],Q[2][1]+dx[1],yq,[['a6','a2','a6','a2'],['b2','b2','b2','b2']],{col:BL,hs:[3.4,3.2],n:4});k.facade(Q[3][0]-.03,Q[3][1],Q[0][0]-.03,Q[0][1],yq,[['a2','a6','a0','a2'],['b2','b2','b2','b2']],{col:BL,hs:[3.4,3.2],n:4});k.tejado(Q,yq+h,.34,{no:[0,2],col:'#e8dccf',wc:BL})}
    // pista rosa, patio y cinta verde
    const c=k.tapiz(5.6,-36.2,17.5,13.5,12,1,'#dc9f99',.05);for(const[x,z,w,d]of[[0,6.4,16.8,.1],[0,-6.4,16.8,.1],[8.4,0,.1,12.9],[-8.4,0,.1,12.9],[0,0,.1,12.8],[5.6,2.4,.1,.0],[6.3,2.3,4.2,.1],[6.3,-2.3,4.2,.1],[4.2,0,.1,4.7],[-6.3,2.3,4.2,.1],[-6.3,-2.3,4.2,.1],[-4.2,0,.1,4.7]])if(d>0)c.tapiz(x,z,w,d,0,0,'#fbfaf4',.075,1.4);
    for(const s of[-1,1]){const y=c.h(s*8.9,0),q=c.sub(s*8.9,0,s*90,y);q.cyl(0,0,0,.07,.07,3.0,8,{lay:0,col:'#5b6d7a'});q.box(0,2.9,.5,.08,.08,1.0,{lay:0,col:'#5b6d7a'});q.box(0,2.85,1.0,1.7,1.05,.05,{lay:0,col:'#f6f6f2',g:1});q.box(0,3.05,1.03,.6,.44,.03,{lay:0,col:'#c0392b',g:1});for(let i=0;i<10;i++){const a=i/10*TAU,b=(i+1)/10*TAU;q.quad([Math.cos(a)*.23,3.0,1.3+Math.sin(a)*.23],[Math.cos(b)*.23,3.0,1.3+Math.sin(b)*.23],[Math.cos(b)*.23,3.04,1.3+Math.sin(b)*.23],[Math.cos(a)*.23,3.04,1.3+Math.sin(a)*.23],0,'#d35400');q.quad([Math.cos(b)*.23,3.0,1.3+Math.sin(b)*.23],[Math.cos(a)*.23,3.0,1.3+Math.sin(a)*.23],[Math.cos(a)*.23,3.04,1.3+Math.sin(a)*.23],[Math.cos(b)*.23,3.04,1.3+Math.sin(b)*.23],0,'#d35400')}q.solid(0,0,.3,.3,0,3,{no:1,cam:0})}
    k.tapiz(15.4,-15.3,8.3,25,-13.8,1,'#bfc0bb',.04);k.tapiz(20.9,-16.6,3.0,23,-13.8,10,'#c6e6ae',.05);for(const[x,z]of[[14.8,-4.2],[15,-22]])k.planta('platano',x,z,.62)}
  /* ── terraza del restaurante ── */
  {const P=PZC.rest,y=G(...mid(P[0],P[1])),H=3.65,RO='#efc3ae';cuerpo(P,y,H,[0,3],{col:RO,sobre:.3});const f=k.fach(P[0],P[1],y,H,[{x:1.25,y:.08,w:1.3,h:2.4,k:'bal'},{x:3.7,y:.08,w:1.9,h:2.4,k:'bal',c:'g1'}],{col:RO}),g=k.fach(P[3],P[0],y,H,[{x:1.6,y:.95,w:1.0,h:1.4,r:'plana'},{x:4.0,y:.95,w:1.0,h:1.4,r:'plana'}],{col:RO});
    k.prisma(P,y+H-.12,y+H,{lay:8,col:'#d8a488',g:1});for(const q of[f,g]){q.box(0,H-.05,.12,q.L+.5,.12,.62,{lay:0,col:'#f4ead8',g:1,bot:1});q.quad([-q.L/2-.3,H+.05,.46],[q.L/2+.3,H+.05,.46],[q.L/2+.3,H+.42,-.35],[-q.L/2-.3,H+.42,-.35],5,'#f3e8dd');q.box(0,H+.05,-.36,q.L+.4,.42,.1,{lay:0,col:'#f4ead8'})}
    f.farolPared(-f.L/2+2.45,2.2);const s=g.sub(g.L/2-.1,.12,-24);s.rotulo(0,2.35,.55,.95,.95,'disco');s.iron([.475,2.35,.53],[-.475,2.35,.53],[-.475,3.3,.53],[.475,3.3,.53],RJ.disco,'#fff','reja');s.box(0,3.28,.28,.05,.05,.6,{lay:0,col:'#23262b'});
    for(const[x,z,g,c]of[[44.0,1.75,6,'#fbf8ef'],[47.4,1.95,2,'#fdfbf4'],[45.6,4.9,-5,'#eef0cf'],[49.2,4.6,4,'#fbf8ef'],[50.7,1.5,8,'#eef0cf']]){k.sombrilla(x,z,3.0,c,g);k.mesa(x-.75,z+.55,g+20);k.mesa(x+.8,z-.6,g+50)}
    for(const[x,z,w,g]of[[42.5,.6,1.5,95],[42.4,3.2,1.5,92],[43.3,6.3,1.6,12],[46.0,6.6,1.6,-3]])k.jardinera(x,z,w,.5,g,x<43?'seto':'rosal')}
  jardinAux(k,G);jardinBosco(k,G)}
/* borde de la meseta frente a un punto x de la plaza */
function bordePlaza(x){let b=99;const e=TER.edges[1];for(let i=0,j=e.length-1;i<e.length;j=i++){const p=pzL(e[j][0]+OX,e[j][1]+OZ),q=pzL(e[i][0]+OX,e[i][1]+OZ);if((p[0]-x)*(q[0]-x)>0||p[0]===q[0])continue;const z=lerp(p[1],q[1],(x-p[0])/(q[0]-p[0]));if(z>12&&z<b)b=z}return b}
/* ───── jardín, fuente y balcón ───── */
function jardinAux(k,G){
  k.macizo(PZB[0],{h:.5});for(let i=1;i<PZB.length;i++)k.macizo(PZB[i]);
  // árboles: pinos altos, árbol de Júpiter, ciruelos rojos, abetos
  for(const[t,x,z,s,g]of[['pinote',5.35,6.45,1.0,.4],['pinote',16.85,6.75,1.0,2.1],['pinote',24.6,7.1,1.02,4],['pinote',32.6,7.2,.95,1.2],['pinote',24.2,16.5,.98,5],['pinote',32.2,14.6,1.04,2.7],['pinsapo',12.2,16.4,1.35],['pinsapo',30.6,16.6,1.15],['jupiter',13.65,6.95,1.06,.3],['jupiter',19.6,16.4,.92,1.7],['jupiter',28.9,7.0,.95,3],['ciruelo',5.6,9.6,.98,1.2],['ciruelo',7.55,13.7,1.04,2.2],['platano',10.6,16.3,.55]]){k.planta(t,x,z,s,g);if(t==='pinote'){const y=G(x,z);k.cyl(x,y-.4,z,.48*s,.375*s,4.9*s,14,{lay:16,g:.7,cap:0});k.cyl(x,y-.4+4.88*s,z,.375*s,.10*s,8.2*s,10,{lay:16,g:.8,cap:0});k.cyl(x,y-.4,z,.66*s,.49*s,.62,14,{lay:16,g:.55,cap:0})}}
  // boj en bola, rosales y lirios
  for(const[x,z,s]of[[9.2,6.75,.5],[11.6,6.95,.52],[17.0,6.4,.42],[22.9,6.8,.55],[27,7.6,.5],[30.8,6.6,.5],[34.6,7.1,.55],[11.2,16.4,.45],[14.3,16.3,.5],[21.8,16.4,.5],[25.0,16.4,.48],[31.8,12.8,.5],[33.2,15.9,.5]])k.planta('mata',x,z,s);
  for(const[x,z]of[[7.0,6.5],[7.9,6.95],[8.4,6.2],[10.1,6.3],[10.7,6.95],[11.2,6.2],[14.7,7.0],[15.7,6.15],[16.9,7.1],[4.6,7.6],[5.1,8.4],[6.6,11.4],[7.0,12.4],[21.9,6.4],[22.2,7.5],[23.8,6.3],[25.9,6.4],[26.4,7.5],[27.8,6.4],[29.7,7.4],[31.6,6.2],[33.9,6.5],[35.4,7.5],[13.2,16.4],[18.6,16.5],[20.8,16.4],[22.8,16.6],[30.5,12.6],[30.6,14.4],[33.6,13.6]])k.planta('rosal',x,z,.95);
  for(const[x,z]of[[4.6,5.95],[6.1,6.1],[9.5,6.0],[11.9,6.0],[14.4,6.1],[15.4,7.1],[4.4,6.9],[6.0,10.3],[8.1,14.3],[21.6,7.0],[28.3,6.2],[33.2,7.7],[15,16.6],[25.3,16.7],[30.2,15.8]])k.planta('lirio',x,z,1);
  /* fuente hexagonal con taza */
  {const[fx,fz,R]=PZF,y=G(fx,fz),f=k.sub(fx,fz,0,y),PI='#e9e0cb',h=.56,L=R;for(let i=0;i<6;i++){const a=i*60+30,q=f.sub(Math.cos(a*Math.PI/180)*(R*.866-.15),Math.sin(a*Math.PI/180)*(R*.866-.15),a-90);q.box(0,-.6,0,L-.02,.6+h,.30,{lay:18,col:PI,g:.84});q.box(0,h,.0,L+.10,.075,.40,{lay:0,col:'#efe7d5',g:1,bot:1});q.solid(0,0,L,.34,-1,h+.06,{cam:0})}
    const V=i=>{const a=i*60*Math.PI/180;return[Math.cos(a)*(R-.32),h-.14,Math.sin(a)*(R-.32)]},u=p=>[p[0]/3+.5,p[2]/3+.5];for(let i=0;i<3;i++){const a=V(i*2),b=V(i*2+1),c=V(i*2+2),o=[0,h-.14,0];f.paneQ(o,c,b,a,'g7',{id:3,uv:[u(o),u(c),u(b),u(a)]})}
    f.solid(0,0,R*1.5,R*1.5,-1,.12,{cam:0});f.cyl(0,-.2,0,.40,.34,.62,10,{lay:18,col:PI});f.cyl(0,.42,0,.20,.17,.42,10,{lay:18,col:PI});f.cyl(0,.82,0,.18,.62,.20,18,{lay:18,col:PI,cap:0,g:.7});f.cyl(0,1.02,0,.62,.645,.10,18,{lay:18,col:'#efe7d5',cap:0});f.cyl(0,1.055,0,.555,.555,.012,18,{lay:0,col:'#6f8f88'});f.cyl(0,1.12,0,.645,.56,.0,18,{lay:18,col:'#efe7d5',cap:0});for(let i=0;i<18;i++){const a=i/18*TAU,b=(i+1)/18*TAU,P=(t,r,y)=>[Math.cos(t)*r,y,Math.sin(t)*r];f.quadN(P(a,.555,1.06),P(b,.555,1.06),P(b,.645,1.12),P(a,.645,1.12),[-Math.cos(a),1,-Math.sin(a)],0,'#efe7d5')}f.solid(0,0,.8,.8,0,1.1,{cam:0})}
  /* monolito con su placa inclinada */
  {const x=12.75,z=6.35,y=G(x,z),m=k.sub(x,z,184,y),C='#cfc6b4',w=.50,d=.33,a=.60,b=.80;m.quad([-w,-.2,d],[w,-.2,d],[w,a,d],[-w,a,d],18,C);m.quad([w,-.2,-d],[-w,-.2,-d],[-w,b,-d],[w,b,-d],18,C);m.quad([w,-.2,d],[w,-.2,-d],[w,b,-d],[w,a,d],18,C);m.quad([-w,-.2,-d],[-w,-.2,d],[-w,a,d],[-w,b,-d],18,C);m.quad([-w,a,d],[w,a,d],[w,b,-d],[-w,b,-d],18,'#d9d1c0');const v=t=>lerp(a,b,(d-t)/(2*d))+.035;m.iron([-.40,v(.26),.26],[.40,v(.26),.26],[.40,v(-.26),-.26],[-.40,v(-.26),-.26],RJ.losa,'#fff','reja');m.quad([-.41,v(.27)-.04,.27],[.41,v(.27)-.04,.27],[.41,v(.27),.27],[-.41,v(.27),.27],0,'#33373a');m.solid(0,0,1,.66,-.5,.6,{cam:0})}
  /* pretil con banco corrido, pilares de piedra y verja de lanzas */
  {const PTS=[];for(let x=2.0;x<=41.6;x+=3.3)PTS.push([x,Math.min(bordePlaza(x)-1.35,20.9+x*.022)]);PTS[0][0]=2.15;const PI='#e3d6ba';
    PTS.forEach((p,i)=>{const y=G(p[0],p[1]-.4),q=k.sub(p[0],p[1],i<PTS.length-1?Math.atan2(PTS[i+1][1]-p[1],PTS[i+1][0]-p[0])*57.29578:0,y);q.box(0,-2.6,0,.52,4.35,.52,{lay:2,col:PI,g:.8});q.box(0,1.75,0,.66,.12,.66,{lay:0,col:'#eadfc8',g:1,bot:1});q.pyr(0,1.87,0,.6,.6,.18,{lay:0,col:'#e6dabf'});q.solid(0,0,.5,.5,-2,1.8,{no:1});
      if(i){const a=PTS[i-1],L=dist2(...a,...p),ya=G(a[0],a[1]-.4),m=k.sub((a[0]+p[0])/2,(a[1]+p[1])/2,Math.atan2(p[1]-a[1],p[0]-a[0])*57.29578,0),lo=Math.min(y,ya),yb=(y+ya)/2;m.box(0,lo-3,0,L-.5,3.44+yb-lo,.42,{lay:2,col:PI,g:.75});m.box(0,yb+.42,-.09,L-.5,.09,.62,{lay:18,col:'#eee4cf',g:1,bot:1});m.quadN([-L/2,ya+.03,-1.15],[L/2,y+.03,-1.15],[L/2,y+.03,-.1],[-L/2,ya+.03,-.1],[0,1,0],18,'#ddd2bd');m.quadN([-L/2,ya-.5,-1.15],[L/2,y-.5,-1.15],[L/2,y+.03,-1.15],[-L/2,ya+.03,-1.15],[0,0,-1],18,'#cfc3ac');m.iron([-L/2+.24,yb+.5,.06],[L/2-.24,yb+.5,.06],[L/2-.24,yb+1.86,.06],[-L/2+.24,yb+1.86,.06],[0,.7075,Math.min(1,(L-.5)/2.95),.9995],'#fff','reja');m.solid(0,0,L,.62,lo-3,yb+.5,{cam:0});m.solid(0,.05,L,.16,yb,yb+1.8,{no:1,cam:0})}});
    // cierre contra la casa del portón
    const a=PTS[0],c=fCh(.0);k.muro(c[0]-.1,c[1]-.1,a[0],a[1],1.5,{teja:0,col:BLAN})}
  // bolardos en el paso, farolas y bancos del paseo
  for(const[x,z]of[[16.6,16.0],[27.7,16.2]]){const y=G(x,z);k.cyl(x,y,z,.13,.10,.14,8,{lay:0,col:'#2a2d30'});k.cyl(x,y+.14,z,.075,.06,.62,8,{lay:0,col:'#2f3336'});k.cyl(x,y+.76,z,.10,.02,.16,8,{lay:0,col:'#2a2d30'});k.solid(x,z,.24,.24,y,y+.9,{no:1,cam:0})}
  for(const[x,z]of[[17.95,4.75],[8.0,15.9],[27.9,11.2],[38.3,8.4],[38.6,17.4],[17.0,14.4]]){const y=G(x,z);k.lamp(x,y+3.5,z,{post:3.5,i:1.35})}
  for(const[x,z,g]of[[20.2,13.9,180],[24.0,14.0,180],[13.2,14.5,180],[24.6,9.4,0],[31.5,9.6,0]])k.bench(x,z,g);
  // tapa de registro y sumideros del empedrado
  for(const[x,z,r]of[[6.6,1.9,.36],[22.4,1.6,.36]]){const P=(a,b)=>[x+a*r,G(x+a*r,z+b*r)+.035,z+b*r];k.iron(P(-1,1),P(1,1),P(1,-1),P(-1,-1),RJ.tapa,'#fff','reja')}
  for(const[x,z,g]of[[-1.7,.4,18],[1.8,2.55,0],[9.7,1.3,0]]){const q=k.sub(x,z,g,G(x,z));q.box(0,-.06,0,.62,.085,.36,{lay:0,col:'#4b4a46',g:1});for(let i=0;i<6;i++)q.box(-.24+i*.096,.024,0,.035,.006,.28,{lay:0,col:'#1b1b1a',g:1})}
  // cartel del camino que baja al Tajo
  {const x=43.4,z=13.6,y=G(x,z),q=k.sub(x,z,-120,y);for(const s of[-.8,.8])q.box(s,-.3,0,.09,2.5,.09,{lay:6,col:'#8a5f3a'});q.box(0,1.62,0,1.75,.46,.05,{lay:6,col:'#8a5f3a',g:1});q.rotulo(0,1.63,.035,1.7,.44,'tajo');q.iron([.85,1.63,-.035],[-.85,1.63,-.035],[-.85,2.07,-.035],[.85,2.07,-.035],RJ.tajo,'#fff','reja');q.solid(0,0,1.7,.15,0,2.1,{cam:0})}
  // cables de la calle
  for(const[a,b,y]of[[[-5.6,.9],[-4.6,-3.8],6.4],[[-14,.3],[-12,-4.6],6.0]]){const N=8,P=t=>[lerp(a[0],b[0],t),y-Math.sin(t*Math.PI)*.22,lerp(a[1],b[1],t)];for(let i=0;i<N;i++){const u=P(i/N),v=P((i+1)/N),e=.012,s=(p,x,y)=>[p[0]+x,p[1]+y,p[2]];for(const[x,y]of[[0,e],[e,0]]){k.quad(s(u,-x,-y),s(v,-x,-y),s(v,x,y),s(u,x,y),0,'#33302c');k.quad(s(v,-x,-y),s(u,-x,-y),s(u,x,y),s(v,x,y),0,'#33302c')}}}
}
/* ───── jardín de la Casa de Don Bosco, asomado al Tajo ───── */
function jardinBosco(k,G){const cx=-40.2,cz=13.9,W=(x,z)=>[cx+x,cz+z],ring=(r0,r1,l,c,dy,n=36,a0=0,a1=TAU)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,P=(t,r)=>{const x=cx+Math.cos(t)*r,z=cz+Math.sin(t)*r;return[x,G(x,z)+dy,z]};k.quadN(P(a,r0),P(b,r0),P(b,r1),P(a,r1),[0,1,0],l,c,{u0:a*r0,v0:r0})}};
  k.tapiz(-39.9,12.8,17.2,16.6,0,15,'#e9dcc4',.035);
  for(const[a,b,l,c]of[[1.5,2.1,8,'#efe7d6'],[2.1,2.6,17,'#8d8f92'],[2.6,3.5,8,'#f3ecdc'],[3.5,3.9,17,'#a4683f'],[3.9,4.5,8,'#efe7d6'],[4.5,4.8,17,'#8d8f92']])ring(a,b,l,c,.07);for(let i=0;i<16;i+=2)ring(2.62,3.48,17,'#8d8f92',.085,3,i/16*TAU,(i+1)/16*TAU);
  {const y=G(cx,cz);k.cyl(cx,y-.3,cz,1.42,1.36,.80,20,{lay:14,g:.85,cap:0});for(let i=0;i<20;i++){const a=i/20*TAU,b=(i+1)/20*TAU,P=(t,r)=>[cx+Math.cos(t)*r,y+.51,cz+Math.sin(t)*r];k.quadN(P(a,1.18),P(b,1.18),P(b,1.46),P(a,1.46),[0,1,0],0,'#efe7d5')}for(let i=0;i<6;i++){const a=i/6*TAU,b=(i+.5)/6*TAU,c=(i+1)/6*TAU,P=t=>[cx+Math.cos(t)*1.2,y+.42,cz+Math.sin(t)*1.2],u=p=>[(p[0]-cx)/2.4+.5,(p[2]-cz)/2.4+.5],o=[cx,y+.42,cz];k.paneQ(o,P(c),P(b),P(a),'g7',{id:3,uv:[u(o),u(P(c)),u(P(b)),u(P(a))]})}k.cyl(cx,y,cz,.16,.13,.95,8,{lay:18,col:'#efe7d5'});k.dome(cx,y+.93,cz,.24,.22,10,{lay:0,col:'#caa24a'});k.solidP(Array.from({length:12},(_,i)=>[cx+Math.cos(i/12*TAU)*1.42,cz+Math.sin(i/12*TAU)*1.42]),y-1,y+.5,{cam:0})}
  // setos en corona con cuatro pasos, flores y palmeras
  for(let q=0;q<4;q++)for(let i=0;i<4;i++){const a=(q*90+20+i*12.5)*Math.PI/180,b=(q*90+20+(i+1)*12.5)*Math.PI/180,R=6.0;k.seto(...W(Math.cos(a)*R,Math.sin(a)*R),...W(Math.cos(b)*R,Math.sin(b)*R),.5);const m=(a+b)/2;k.planta(i&1?'rosal':'lirio',...W(Math.cos(m)*6.9,Math.sin(m)*6.9),.95)}
  for(const[x,z,s]of[[-46.6,6.6,1.0],[-33.8,6.9,.92],[-46.9,19.6,.95],[-33.6,19.4,1.05]])k.planta('palmera',x,z,s);for(const[t,x,z,s]of[['naranjo',-48,13,.95],['cipres',-31.4,17,.8],['cipres',-31.4,11,.75],['naranjo',-24,14,1],['naranjo',-17,15.5,1],['ciruelo',-20.5,18,.8],['mata',-27,17.5,1],['mata',-13,17.5,1]])k.planta(t,x,z,s);
  for(const[x,z,g]of[[-40.2,19.9,180],[-47.2,16.2,90]])k.bench(x,z,g);k.lamp(-36.4,G(-36.4,20)+3.4,20,{post:3.4,i:1.2});
  // tapia a la calle con cancela abierta
  const w={zoc:.5,col:BLAN};k.muro(-49,3.1,-42.1,3.3,2.3,w);k.muro(-38.3,3.4,-31,3.7,2.3,w);k.muro(-30.6,13,-30.6,15.2,2.2,w);k.muro(-30.6,17.4,-30.6,21.2,2.2,w);k.muro(-49,3.1,-49,12,2.3,{...w,teja:1});
  for(const[x,z,g]of[[-42.1,3.3,-78],[-38.3,3.4,-102]]){const y=G(x,z);k.box(x,y-.6,z,.56,3.5,.56,{lay:4,col:'#e2dcc8'});k.box(x,y+2.9,z,.74,.14,.74,{lay:18,col:'#f3ecdc',g:1,bot:1});k.dome(x,y+3.04,z,.2,.3,8,{lay:0,col:'#efe7d5'});k.solid(x,z,.56,.56,y-1,y+2.9);const q=k.sub(x,z,g,y);q.iron([.1,.05,0],[1.75,.05,0],[1.75,2.2,0],[.1,2.2,0],[.01,.51,.40,.985]);q.solid(.9,0,1.7,.1,0,2.2,{no:1,cam:0})}
}
const BLAN='#fbf9f2';
