/* ───────── tierra, paredes del Tajo, río y sierras ───────── */
function buildAO(){const st=6,t=TER,nx=Math.ceil((t.nx-1)*t.st/st)+1,nz=Math.ceil((t.nz-1)*t.st/st)+1,a=new Float32Array(nx*nz),ds=[5,10,18,30,48,74];
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=t.x0+i*st,z=t.z0+j*st,h=hAt(x,z)+1;let v=0;for(let k=0;k<8;k++){const c=Math.cos(k*Math.PI/4),s=Math.sin(k*Math.PI/4);let m=0;for(const d of ds){const g=(hAt(x+c*d,z+s*d)-h)/d;if(g>m)m=g}v+=1-m/Math.sqrt(1+m*m)}a[j*nx+i]=v/8}
  t.ao={a,nx,nz,st}}
function aoAt(x,z){const A=TER.ao;let u=(x-TER.x0)/A.st,v=(z-TER.z0)/A.st;u=clamp(u,0,A.nx-1.001);v=clamp(v,0,A.nz-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,o=j*A.nx+i,a=A.a;return lerp(lerp(a[o],a[o+1],f),lerp(a[o+A.nx],a[o+A.nx+1],f),g)}
function terGeo(P,N,A,I){const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setAttribute('aux',new THREE.BufferAttribute(new Float32Array(A),3));g.setIndex(I);g.computeBoundingSphere();return g}
/* detalle según distancia: [malla, índices cerca, índices lejos, metros] */
const LODS=[];let _lt=0;function updateLOD(c,q=1){if(--_lt>0)return;_lt=9;for(const[m,a,b,d]of LODS){const s=m.geometry.boundingSphere,r=Math.hypot(s.center.x-c.x,s.center.z-c.z)-s.radius;if(r<d*q)m.geometry.setDrawRange(0,a);else m.geometry.setDrawRange(a,b)}}
function buildLand(scene){buildAO();const G=new THREE.Group;scene.add(G);const t=TER,ts=48,x1=t.x0+(t.nx-1)*t.st,z1=t.z0+(t.nz-1)*t.st;let tris=0;
const SUP=new Map;
  for(let zz=t.z0;zz<z1-1;zz+=ts)for(let xx=t.x0;xx<x1-1;xx+=ts){const X1=Math.min(xx+ts,x1),Z1=Math.min(zz+ts,z1);let cliff=false,det=false,mn=1e9;
    for(let j=0;j<=6;j++)for(let i=0;i<=6;i++){const x=lerp(xx,X1,i/6),z=lerp(zz,Z1,j/6),s=sdAt(x,z);if(s<3&&s>-26)cliff=true;if(rdAt(x,z)<24)det=true;if(s>=0)mn=Math.min(mn,s)}
    for(const n in t.paths)if(!det&&!cliff)for(const p of t.paths[n])if(p[0]>xx-10&&p[0]<X1+10&&p[1]>zz-10&&p[1]<Z1+10){det=true;break}
    const sk=Math.floor((xx-t.x0)/96)+'|'+Math.floor((zz-t.z0)/96);let S=SUP.get(sk);if(!S)SUP.set(sk,S={P:[],N:[],A:[],I:[],J:[],c:false});S.c=S.c||cliff;const{P,N,A,I}=S,o0=P.length/3;const st=cliff||det?2:4,nx=Math.round((X1-xx)/st),nz=Math.round((Z1-zz)/st),n=[0,1,0];
    const add=(x,y,z)=>{nrmAt(x,z,n,st*.8);P.push(x,y,z);N.push(n[0],n[1],n[2]);A.push(Math.min(30,rdAt(x,z)),aoAt(x,z),clamp(sdAt(x,z),-40,40));return P.length/3-1};
    for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=xx+(X1-xx)*i/nx,z=zz+(Z1-zz)*j/nz;add(x,hAt(x,z),z)}
    const w=nx+1;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=o0+j*w+i,b=a+1,c=a+w,d=c+1;I.push(a,c,b,b,c,d)}
    // versión lejana: una de cada dos filas
    const cs=nx%2||nz%2?1:2;for(let j=0;j<nz;j+=cs)for(let i=0;i<nx;i+=cs){const a=o0+j*w+i,b=a+cs,c=a+w*cs,d=c+cs;S.J.push(a,c,b,b,c,d)}const i0=I.length;
    const skirt=ids=>{let pq=-1,po=-1;for(const q of ids){const o=add(P[q*3],P[q*3+1]-(cliff?12:2.2),P[q*3+2]);if(pq>=0)I.push(pq,po,q,q,po,o);pq=q;po=o}};
    const row=(f,n)=>Array.from({length:n+1},(_,i)=>f(i));skirt(row(i=>o0+nx-i,nx));skirt(row(i=>o0+nz*w+i,nx));skirt(row(j=>o0+j*w,nz));skirt(row(j=>o0+(nz-j)*w+nx,nz));for(let q=i0;q<I.length;q++)S.J.push(I[q])}
  for(const S of SUP.values()){const m=new THREE.Mesh(terGeo(S.P,S.N,S.A,S.I.concat(S.J)),mats.terrain);LODS.push([m,S.I.length,S.J.length,250]);m.receiveShadow=true;m.castShadow=S.c;m.matrixAutoUpdate=false;G.add(m);tris+=S.I.length/3}
  // paredes de roca con relieve de verdad
  for(const e of t.edges){const n=e.length;let run=[];const runs=[];for(let i=0;i<=n;i++){const p=e[i%n];if(p[2]<=10.2&&i<n)run.push(p);else{if(run.length>2)runs.push(run);run=[]}}
    if(runs.length>1&&e[0][2]<=10.2&&e[n-1][2]<=10.2){const l=runs.pop();runs[0]=l.concat(runs[0])}
    for(const R of runs)tris+=cliffRibbon(G,R,e)}
  return tris}
function cliffRibbon(G,R,poly){const pts=[];let L=0;const seg=[];for(let i=1;i<R.length;i++){const l=dist2(R[i-1][0],R[i-1][1],R[i][0],R[i][1]);seg.push([L,l]);L+=l}
  const N=Math.max(4,Math.round(L/1.7));let k=0;for(let i=0;i<=N;i++){const s=L*i/N;while(k<seg.length-1&&s>seg[k][0]+seg[k][1])k++;const f=clamp((s-seg[k][0])/(seg[k][1]||1),0,1),a=R[k],b=R[k+1];pts.push([lerp(a[0],b[0],f),lerp(a[1],b[1],f),lerp(a[2],b[2],f),s])}
  const nr=pts.map((p,i)=>{const a=pts[Math.max(0,i-2)],b=pts[Math.min(N,i+2)];let nx=b[1]-a[1],nz=a[0]-b[0],l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;if(inPoly(p[0]+nx*1.2,p[1]+nz*1.2,poly)){nx=-nx;nz=-nz}return[nx,nz]});
  const flip=(()=>{const p=pts[1],q=pts[2],m=nr[1];return(q[0]-p[0])*m[1]-(q[1]-p[1])*m[0]<0})();
  const RW=44,Q=[];const parts=Math.ceil(N/38);let tris=0;
  for(let i=0;i<=N;i++){const p=pts[i],m=nr[i],w=p[2],U=hAt(p[0]-m[0]*1.6,p[1]-m[1]*1.6),fx=p[0]+m[0]*(w+3.4),fz=p[1]+m[1]*(w+3.4),Lo=hAt(fx,fz),dep=Math.max(.5,U-Lo),amp=clamp(dep/26,.15,1)*Math.min(1,Math.min(i,N-i)/3),aof=aoAt(fx,fz);
    let nk=0;for(const q of NOROCK)nk=Math.max(nk,1-sst(q[2]*.75,q[2]*1.25,dist2(p[0]+OX,p[1]+OZ,q[0],q[1])));
    let lk=0;for(const q of LOWROCK)lk=Math.max(lk,q[3]*(1-sst(q[2]*.7,q[2]*1.2,dist2(p[0]+OX,p[1]+OZ,q[0],q[1]))));
    // repisas: donde pasa un camino la roca se retira
    const ben=[];for(const n in TER.paths){const P=TER.paths[n],W=PATHS[n].w+.7;let bo=99,by=0;for(let q=1;q<P.length;q++){const A=P[q-1],B=P[q];if(segD(p[0],p[1],A[0],A[1],B[0],B[1])>400)continue;for(let o=1;o<16&&o<bo;o+=.6)if(segD(p[0]+m[0]*o,p[1]+m[1]*o,A[0],A[1],B[0],B[1])<W*W){bo=o;by=lerp(A[2],B[2],_st);break}}if(bo<99)ben.push([bo-.5,by])}
    const col=[];for(let j=0;j<=RW;j++){const v=j/RW,f=1-Math.pow(v,.92),y=Lo-.9+(dep+.9)*f;let o=f>.24?lerp(.15,3.9,sst(0,1,(1-f)/.76)):lerp(3.9,w+2.9,(.24-f)/.24);
      const s=p[3],env=sst(0,.05,v)*sst(1.02,.84,v)*amp*(1-nk)*(1-lk);const ct=(q,k)=>clamp((q-.5)*k+.5,0,1),big=ct(fbm(s*.030,y*.017,3,31),2.6),mid=ct(fbm(s*.13+9,y*.15,3,37),1.7);
      // bloques fracturados: cada celda sobresale lo suyo
      const cell=(sx,sy,sd)=>{const u=s/sx+(vn(s*.05,y*.06,sd+3)-.5)*.9,w=y/sy+(vn(s*.07,y*.05,sd+5)-.5)*.8,i=Math.floor(u),j=Math.floor(w),fu=u-i,fw=w-j;const e=.16,h=(a,b)=>h2(a,b,sd);const kx=sst(1-e,1,fu),ky=sst(1-e,1,fw);return lerp(lerp(h(i,j),h(i+1,j),kx),lerp(h(i,j+1),h(i+1,j+1),kx),ky)};
      const b1=cell(13,8.5,46),b2=cell(5.2,3.6,47);
      o=lerp(o,.5,nk);o+=env*(big*5.4+b1*3.6+b2*1.55+mid*.9)+.12*amp;for(const b of ben)if(y>b[1]-2.5&&y<b[1]+5.5)o=Math.min(o,lerp(b[0],o,sst(3.4,5.5,y-b[1])));const dr=j===0?-.5:0;
      col.push([p[0]+m[0]*(o+dr),j===0?U-.02:y+env*(mid-.5)*.8,p[1]+m[1]*(o+dr),lerp(aof*.86,1,Math.pow(f,.8)),o])}Q.push(col)}
  // sombra propia de grietas y repisas
  for(let i=0;i<=N;i++)for(let j=1;j<=RW;j++){let a=0,n=0;for(const[di,dj,w]of[[-1,0,1],[1,0,1],[0,-1,2.2],[0,1,.5],[-3,0,.8],[3,0,.8],[0,-3,1.2]]){const q=Q[clamp(i+di,0,N)][clamp(j+dj,0,RW)];a+=q[4]*w;n+=w}const base=Q[i][j];base[5]=clamp(1-(a/n-base[4])*.30,.42,1.16)}for(const c of Q)c[0][5]=1;if(typeof RISCO!=='undefined')RISCO.mete(Q,nr)
  for(let q=0;q<parts;q++){const i0=Math.floor(N*q/parts),i1=Math.floor(N*(q+1)/parts),P=[],Nn=[],A=[],I=[],w=RW+1;for(let i=i0;i<=i1;i++)for(let j=0;j<=RW;j++){const c=Q[i][j],a=Q[Math.max(0,i-1)][j],b=Q[Math.min(N,i+1)][j],u=Q[i][Math.max(0,j-1)],d=Q[i][Math.min(RW,j+1)];
      let ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=d[0]-u[0],by=d[1]-u[1],bz=d[2]-u[2],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const l=Math.hypot(nx,ny,nz)||1,sg=(nx*nr[i][0]+nz*nr[i][1])<0?-1:1;P.push(c[0],c[1],c[2]);let Nx=nx/l*sg,Ny=ny/l*sg,Nz=nz/l*sg;if(j===0){Ny+=.35;const q=Math.hypot(Nx,Ny,Nz);Nx/=q;Ny/=q;Nz/=q}Nn.push(Nx,Ny,Nz);A.push(Math.min(30,rdAt(c[0],c[2])+Math.max(0,c[1]-hAt(c[0],c[2]))*.6),c[3]*c[5],-20)}
    for(let i=0;i<i1-i0;i++)for(let j=0;j<RW;j++){const a=i*w+j,b=a+w,c=a+1,d=b+1;flip?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}
    const J=[],ci=i1-i0;for(let i=0;i<ci;i+=2)for(let j=0;j<RW;j+=2){const e=Math.min(2,ci-i),a=i*w+j,b=a+w*e,c=a+2,d=b+2;flip?J.push(a,b,c,b,d,c):J.push(a,c,b,b,c,d)}
    const m=new THREE.Mesh(terGeo(P,Nn,A,I.concat(J)),mats.terrain);LODS.push([m,I.length,J.length,210]);m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false;G.add(m);tris+=I.length/3}
  // salientes donde agarran arbustos
  for(let i=3;i<N-3;i+=2)for(let j=2;j<RW-3;j+=3){const up=Q[i][j-1],dn=Q[i][j+1],lg=dist2(up[0],up[2],Q[i][j][0],Q[i][j][2]);if(h2(i,j,Math.round(pts[0][0]))<(lg>1?.26:.05)+.05*(j<6)+.24*vn(i*.2,j*.2,88)**3){const jj=clamp(j+((h2(i,j,93)*9|0)-4),2,RW-3),c=Q[i][jj],dn=Q[i][jj+1],u=h2(i,j,91),w=h2(i,j,92),e=Q[Math.min(N,i+2)][jj];CLIFFSPOTS.push([lerp(lerp(c[0],dn[0],u*.9),e[0],w*.45),lerp(lerp(c[1],dn[1],u*.9),e[1],w*.45),lerp(lerp(c[2],dn[2],u*.9),e[2],w*.45),nr[i][0],nr[i][1]])}}
  return tris}
const CLIFFSPOTS=[];
/* pedruscos al pie de las paredes y en el cauce */
function buildRocks(scene){const r=RNG(55),g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,q=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.74+.5*fbm(x*1.3+5+y*.9,z*1.3+9-y*.7,3,91)+.13*Math.sign(Math.sin(y*5));p.setXYZ(i,x*k,y*k*.82,z*k);q.push(20,1,-20)}g.computeVertexNormals();g.setAttribute('aux',new THREE.Float32BufferAttribute(q,3));
  const L=[];for(const e of TER.edges){let ac=0;for(let i=0;i<e.length;i++){const a=e[i],b=e[(i+1)%e.length];if(a[2]>10.2)continue;const l=dist2(...a,...b);for(let t=ac;t<l;t+=3.1){ac=t+3.1-l;const x=lerp(a[0],b[0],t/l),z=lerp(a[1],b[1],t/l);let nx=b[1]-a[1],nz=a[0]-b[0];const m=Math.hypot(nx,nz)||1;nx/=m;nz/=m;if(inPoly(x+nx,z+nz,e)){nx=-nx;nz=-nz}if(NOROCK.some(q=>dist2(x+OX,z+OZ,q[0],q[1])<q[2]+3))continue;const d=a[2]+1.5+r()*r()*13,X=x+nx*d,Z=z+nz*d;if(r()<.8)L.push([X,Z,.7+r()*r()*3.4]);if(t+3.1>=l){ac=t+3.1-l;break}}if(l<=ac&&0)ac-=l}}
  let ac=0;for(let i=6;i<TER.river.length-2;i++){const a=TER.river[i],b=TER.river[i+1],l=dist2(a[0],a[1],b[0],b[1]);for(;ac<l;ac+=2.4){const t=ac;const x=lerp(a[0],b[0],t/l),z=lerp(a[1],b[1],t/l),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,s=r()<.5?-1:1,d=(r()<.16?r()*a[3]*.8:a[3]+.3+r()*3.2)*s;if(r()<.8)L.push([x+nx*d,z+nz*d,.3+r()*r()*1.5])}ac-=l}
  const P=TER.paths,ok=L.filter(([x,z,s])=>{for(const k in P)for(const p of P[k])if(dist2(x,z,p[0],p[1])<3.2+s)return false;return sdAt(x,z)<-2&&dist2(x+OX,z+OZ,701,905)>9&&dist2(x+OX,z+OZ,758,855)>7&&dist2(x+OX,z+OZ,794,839)>7});
  const Q=new THREE.Quaternion,E=new THREE.Euler;ROCKS.l=ok.map(([x,z,s])=>{E.set((r()-.5)*.7,r()*TAU,(r()-.5)*.7);Q.setFromEuler(E);const sy=s*(.6+r()*.5),M=new THREE.Matrix4().compose(V3(x,hAt(x,z)+sy*.18,z),Q,V3(s*(.8+r()*.7),sy,s*(.8+r()*.7)));if(s>1)addSolid(0,Array.from({length:6},(_,k)=>[x+Math.cos(k*1.047)*s*.72,z+Math.sin(k*1.047)*s*.72]),hAt(x,z)-2,hAt(x,z)+sy*.75);return[x,z,s,M]});
  const m=ROCKS.m=new THREE.InstancedMesh(g,mats.terrain,420);m.count=0;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}
const ROCKS={l:[],m:null};
function updateRocks(p){const n=[];for(const q of ROCKS.l){const d=dist2(q[0],q[1],p.x,p.z)/(.6+q[2]);if(d<190)n.push([d,q[3]])}n.sort((a,b)=>a[0]-b[0]);const k=Math.min(420,n.length);for(let i=0;i<k;i++)ROCKS.m.setMatrixAt(i,n[i][1]);ROCKS.m.count=k;ROCKS.m.instanceMatrix.needsUpdate=true}
/* río */
let riverMat;
function buildRiver(scene){const r=TER.river,P=[],U=[],I=[];let s=0;const M=[];for(let i=0;i<r.length;i++){if(i)s+=dist2(r[i][0],r[i][1],r[i-1][0],r[i-1][1]);const a=r[Math.max(0,i-1)],b=r[Math.min(r.length-1,i+1)];let nx=-(b[1]-a[1]),nz=b[0]-a[0];const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;const sl=clamp((a[2]-b[2])/Math.max(1,dist2(a[0],a[1],b[0],b[1])),0,.4);
    for(let k=0;k<=4;k++){const f=k/2-1,w=r[i][3]+2.6;P.push(r[i][0]+nx*f*w,r[i][2]-.18,r[i][1]+nz*f*w);U.push(f,s,sl)}}
  for(let i=0;i<r.length-1;i++)for(let k=0;k<4;k++){const a=i*5+k,b=a+1,c=a+5,d=c+1;I.push(a,b,c,b,d,c)}
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('fl',new THREE.Float32BufferAttribute(U,3));g.setIndex(I);g.computeBoundingSphere();
  riverMat=new THREE.ShaderMaterial({uniforms:{...UN,uSky:{value:COL('#9cc3e0')},uLit:{value:COL('#ffffff')}},side:THREE.DoubleSide,vertexShader:`attribute vec3 fl;varying vec3 vWp,vWn,vF;void main(){vF=fl;vWn=vec3(0.,1.,0.);vWp=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:`#include <common>
${GL_COMMON}
varying vec3 vF;uniform vec3 uSky,uLit;void main(){float t=uT;vec2 u=vec2(vF.x*5.,vF.y);float sp=1.+vF.z*9.;float a=vnoise(vec2(u.x*1.4,u.y*.5-t*1.4*sp)),b=vnoise(vec2(u.x*3.3+4.,u.y*1.25-t*2.1*sp)),c=vnoise(vec2(u.x*7.,u.y*2.6-t*2.9*sp));
 vec3 v=cameraPosition-vWp;float dd=length(v);v/=dd;float ws=1./(1.+dd*.03);vec3 n=normalize(vec3(((a-.5)*.5+(b-.5)*.5)*ws,1.,((b-.5)*.5+(c-.5)*.45)*ws));float fr=pow(1.-max(dot(n,v),0.),3.);
 vec3 deep=vec3(.045,.19,.17),sh=vec3(.26,.40,.27);float e=abs(vF.x);vec3 w=mix(deep,sh,smoothstep(.35,.95,e+ (a-.5)*.3))*(uLit*.75+.1);
 vec3 col=mix(w,uSky*(.55+uLit*.4),fr*.85);float L=sunLit();vec3 r=reflect(-v,n);col+=uFogS*pow(max(dot(r,uSun),0.),140.)*1.4*ws*L*(1.-uNight*.7);
 float fo=(.12+.88*ws)*smoothstep(.68,1.0,b*.55+c*.45+vF.z*1.7+smoothstep(.74,1.,e)*.30);col=mix(col,vec3(.93,.96,.95)*(uLit*.8+.12)*(.55+.45*L),fo*.72);
 gl_FragColor=vec4(ringGlow(aerial(col)),1.);}`});
  const m=new THREE.Mesh(g,riverMat);m.renderOrder=1;scene.add(m);return m}
/* sierras lejanas */
function farH(x,z){const t=TER,x1=t.x0+(t.nx-1)*t.st,z1=t.z0+(t.nz-1)*t.st,cx=clamp(x,t.x0+4,x1-4),cz=clamp(z,t.z0+4,z1-4),d=Math.hypot(x-cx,z-cz),e=hAt(cx,cz);if(d<1)return e;const D=Math.hypot(x,z);
  const roll=38+fbm(x*.0014+3,z*.0014,4,51)*150,rd=1-Math.abs(fbm(x*.00062+7,z*.00062,5,53)*2-1),mt=Math.pow(clamp(rd,0,1),2.1)*sst(1500,3900,D)*(560+260*vn(x*.0003,z*.0003,55));const oeste=sst(.2,.95,(-x*.55+z*.83)/D);return lerp(e,lerp(roll,roll*.62-8,oeste*.7)+mt,sst(0,620,d))}
function buildFar(scene){const S=5200,st=130,n=Math.round(2*S/st),P=[],C=[],I=[],t=TER,x1=t.x0+(t.nx-1)*t.st,z1=t.z0+(t.nz-1)*t.st;const inn=[];
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){let x=-S+i*st+(h2(i,j,61)-.5)*st*.5,z=-S+j*st+(h2(i,j,62)-.5)*st*.5;const ins=x>t.x0&&x<x1&&z>t.z0&&z<z1;let y=farH(x,z);if(ins)y=hAt(x,z)-22;inn.push(ins);P.push(x,y,z);
    const f=vn(x*.0031,z*.0031,63),g=h2(Math.floor(x/210),Math.floor(z/170),64),hi=sst(230,430,y);let c=g<.3?[.62,.56,.33]:g<.55?[.40,.43,.22]:g<.8?[.52,.46,.30]:[.33,.38,.20];c=c.map((v,k)=>lerp(v,[.27,.33,.19][k],sst(.45,.75,f)));c=c.map((v,k)=>lerp(v,[.62,.60,.56][k],hi));C.push(...c.map(v=>v*v*1.15))}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;if(!(inn[a]&&inn[b]&&inn[c]))I.push(a,c,b);if(!(inn[b]&&inn[c]&&inn[d]))I.push(b,c,d)}
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
  const m=new THREE.Mesh(g,patch(new THREE.MeshLambertMaterial({vertexColors:true}),{key:'far',def:'#define FMAX .78',map:'float fn=vnoise(vWp.xz*.03)*.5+vnoise(vWp.xz*.11)*.5;diffuseColor.rgb*=.72+fn*.56;'}));m.matrixAutoUpdate=false;scene.add(m);
  const ig=new THREE.IcosahedronGeometry(1,0),im=new THREE.InstancedMesh(ig,patch(new THREE.MeshLambertMaterial({}),{key:'fart',def:'#define FMAX .78'}),1500),M=new THREE.Matrix4,q=new THREE.Quaternion,r=RNG(77),cc=new THREE.Color;let k=0;
  while(k<1500){const a=r()*TAU,d=760+Math.pow(r(),1.5)*2300,x=Math.cos(a)*d,z=Math.sin(a)*d;if(x>t.x0-10&&x<x1+10&&z>t.z0-10&&z<z1+10)continue;const s=3.2+r()*4;q.setFromAxisAngle(V3(0,1,0),r()*6);M.compose(V3(x,farH(x,z)+s*.4,z),q,V3(s,s*.85,s));im.setMatrixAt(k,M);cc.setRGB(.13+r()*.06,.19+r()*.06,.075+r()*.03);im.setColorAt(k,cc);k++}im.frustumCulled=false;scene.add(im)}
