/* ───────── cuerpos sólidos: prismas de base poligonal ───────── */
const PH={S:[[],[],[]],G:[new Map,new Map,new Map],cell:9};
/* poly en mundo [[x,z]…]; o.sl=[ax,az,c] cubierta inclinada: y=ax*x+az*z+c; o.no=1 no pisable */
function addSolid(era,poly,y0,y1,o={}){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of poly){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}
  const s={p:poly,y0,y1,x0,x1,z0,z1,sl:o.sl||null,no:o.no||0,cam:o.cam===undefined?1:o.cam,tag:o.tag||null,q:0};PH.S[era].push(s);const c=PH.cell,g=PH.G[era];
  for(let i=Math.floor((x0-1)/c);i<=Math.floor((x1+1)/c);i++)for(let j=Math.floor((z0-1)/c);j<=Math.floor((z1+1)/c);j++){const k=i*4096+j;let a=g.get(k);if(!a)g.set(k,a=[]);a.push(s)}return s}
const topOf=(s,x,z)=>s.sl?Math.min(s.y1,s.sl[0]*x+s.sl[1]*z+s.sl[2]):s.y1;
/* tablero de puente bajo un punto, si lo hay (el Puente Nuevo solo existe hoy) */
function deckY(era,x,z){for(let i=era===1?0:1;i<DECKS.length;i++){const c=DECKS[i],a=c[4]*Math.PI/180,C=Math.cos(a),S=Math.sin(a),u=x+OX-c[0],v=z+OZ-c[1];if(Math.abs(u*C+v*S)<c[2]/2&&Math.abs(-u*S+v*C)<c[3]/2)return c[5]+.1}return null}
let _qn=1;
function near(era,x,z,f){const c=PH.cell,k=Math.floor(x/c)*4096+Math.floor(z/c);let a=PH.G[0].get(k);if(a)for(const s of a)f(s);a=PH.G[era].get(k);if(a)for(const s of a)f(s)}
/* suelo bajo los pies */
let _gs=null;
function groundY(era,x,z,y,step=.55){let g=hAt(x,z);_gs=null;near(era,x,z,s=>{if(s.no||x<s.x0||x>s.x1||z<s.z0||z>s.z1)return;const t=topOf(s,x,z);if(t>g&&t<=y+step&&inPoly(x,z,s.p)){g=t;_gs=s}});return g}
function ceilY(era,x,z,y){let c=1e9;near(era,x,z,s=>{if(s.y0>y&&s.y0<c&&x>=s.x0&&x<=s.x1&&z>=s.z0&&z<=s.z1&&inPoly(x,z,s.p))c=s.y0});return c}
/* empuja un círculo fuera de los prismas */
const _pt=[0,0];
function pushOut(era,x,z,y,r,h=1.7,step=.55){for(let it=0;it<3;it++){let mv=false;const c=PH.cell;const i0=Math.floor((x-r)/c),i1=Math.floor((x+r)/c),j0=Math.floor((z-r)/c),j1=Math.floor((z+r)/c);const q=++_qn;
    for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)for(const e of[0,era]){const a=PH.G[e].get(i*4096+j);if(!a)continue;for(const s of a){if(s.q===q)continue;s.q=q;
      if(x<s.x0-r||x>s.x1+r||z<s.z0-r||z>s.z1+r||s.y0>=y+h)continue;const ty=topOf(s,clamp(x,s.x0,s.x1),clamp(z,s.z0,s.z1));if(ty<=y+step)continue;
      const p=s.p;let b=1e9,bx=0,bz=0,nx=0,nz=0;for(let m=0,n=p.length-1;m<p.length;n=m++){const A=p[n],B=p[m],d=segD(x,z,A[0],A[1],B[0],B[1]);if(d<b){b=d;bx=A[0]+(B[0]-A[0])*_st;bz=A[1]+(B[1]-A[1])*_st;nx=B[1]-A[1];nz=A[0]-B[0]}}
      const ins=inPoly(x,z,p),d=Math.sqrt(b);if(!ins&&d>=r)continue;let ux=x-bx,uz=z-bz,l=d;if(l<1e-4){l=Math.hypot(nx,nz)||1;ux=nx;uz=nz;if(inPoly(bx+ux/l*.05,bz+uz/l*.05,p)){ux=-ux;uz=-uz}ux/=l;uz/=l}else{ux/=l;uz/=l;if(ins){ux=-ux;uz=-uz}}
      x=bx+ux*(r+.002);z=bz+uz*(r+.002);mv=true}}
    if(!mv)break}_pt[0]=x;_pt[1]=z;return _pt}
function insideSolid(era,x,z,y,h=1.6){let r=false;near(era,x,z,s=>{if(!r&&s.y0<y+h&&topOf(s,x,z)>y+.6&&x>=s.x0&&x<=s.x1&&z>=s.z0&&z<=s.z1&&inPoly(x,z,s.p))r=true});return r}
/* rayo para la cámara: devuelve distancia libre */
function camRay(era,ox,oy,oz,dx,dy,dz,max){let t=.35;const st=.34;while(t<max){const x=ox+dx*t,y=oy+dy*t,z=oz+dz*t;if(y<hAt(x,z)+.25)return Math.max(.4,t-st);let hit=false;near(era,x,z,s=>{if(!hit&&s.cam&&y>s.y0-.1&&y<topOf(s,x,z)+.12&&x>s.x0-.15&&x<s.x1+.15&&z>s.z0-.15&&z<s.z1+.15&&inPoly(x,z,s.p))hit=true});if(hit)return Math.max(.4,t-st);t+=st}return max}
