/* ───────── circuitos: salen de las calles del plano y se ajustan solos al hueco que hay entre muros ───────── */
/* tr = tramos {e: época, p: puntos de paso en el plano, w: ancho máximo a cada lado}
   punto [X,Y] va por las calles desde el anterior; [X,Y,1] en línea recta; {c:'vega',a:i,b:j} sigue un camino del terreno; [X,Y,2,h] se cruza volando a la altura h */
const PV=[[771.5,868.5,1],[746.6,846.6,1],[740,838.5,1]]; // Puente Viejo, de la Ciudad al Mercadillo
const CIR=[
 {id:'puentes',h:17.2,n:'Los dos puentes',d:'Cruza el Puente Nuevo a cien metros de altura y vuelve por el Puente Viejo.',v:3,w:4.8,tr:[{e:1,p:[[560,1012.5],[666,1020],[672,976],[724,912],[764,892],...PV,[692,852],[616,880],[548,900],[540,1008],[560,1012.5,1]]}]},
 {id:'ciudad',h:11.2,n:'La Ciudad',d:'Callejeo por el casco antiguo, con vuelta en la plaza de María Auxiliadora.',v:3,w:4.6,tr:[{e:1,p:[[948,1104],[876,1110],[802,1163],[785,1178],[766,1159],[724,1116],[668,1020],[764,1022],[824,1036],[900,1032],[992,1072],[948,1104]]}]},
 {id:'medina',h:18.7,n:'La medina',d:'Siglo XV: por el adarve de la muralla, el arrabal y las calles de la medina.',v:2,w:4.6,tr:[{e:2,p:[[668,1020],[764,1024],[824,1038],[900,1032],[996,1066],[1024,1062],[948,996],[860,960],[800,928],[740,896],[668,1020]]}]},
 {id:'vega',h:9.3,n:'El salto de la vega',d:'Te lanzas al vacío desde la plaza con las alas de Ibn Firnás y vuelves por el campo.',v:2,w:4.6,tr:[{e:1,p:[[948,1104],[878,1158],[802,1163],[788.5,1176,1],[780,1190,1],[776,1197,1],[770,1211,2,99.5],[760,1238,2,90],[756,1266,2,70],[772,1292,2,52],[803,1304,2,41.5],{c:'vega',a:10,b:99},[1201,1163],[1206,1138],[1185,1131],[1117,1074],[1024,1062],[992,1072],[948,1104]]}]},
 {id:'tiempos',h:19.8,n:'Dos tiempos',d:'Media vuelta en la ciudad de hoy y media en la del siglo XV: al cruzar el arco cambia el siglo.',v:2,w:4.7,tr:[{e:1,p:[[669.5,1006],[666,1020],[540,1008],[548,900],[616,880],[692,852],[732,830],[740,838.5,1],[746.6,846.6,1],[771.5,868.5,1],[764,892,1],[724,912],[672,976],[669.5,1006]]},{e:2,p:[[669.5,1006],[668,1020],[764,1024],[824,1038],[900,1032],[996,1066],[1024,1062],[948,996],[860,960],[800,928],[740,896],[669.5,1006]]}]},
];
const GRF=[null,null,null];
function grafo(e){if(GRF[e])return GRF[e];const L=e===1?DATA.graphA:DATA.graphB,N=new Map,A=new Map;L.forEach(([a,b,p],i)=>{let l=0;for(let k=1;k<p.length;k++)l+=dist2(...p[k-1],...p[k]);N.set(a,p[0]);N.set(b,p[p.length-1]);for(const[u,v,r]of[[a,b,0],[b,a,1]]){if(!A.has(u))A.set(u,[]);A.get(u).push([v,i,r,l])}});return GRF[e]={L,N,A}}
function camino(e,a,b){const G=grafo(e),cer=p=>{let m=1e9,k=0;for(const[i,q]of G.N){const d=dist2(q[0],q[1],p[0],p[1]);if(d<m){m=d;k=i}}return k},s=cer(a),t=cer(b),D=new Map([[s,0]]),P=new Map,V=new Set;for(;;){let u=null,m=1e9;for(const[k,d]of D)if(!V.has(k)&&d<m){m=d;u=k}if(u===null||u===t)break;V.add(u);for(const[v,i,r,l]of G.A.get(u)||[]){const d=m+l;if(d<(D.get(v)??1e9)){D.set(v,d);P.set(v,[u,i,r])}}}
  const o=[];let k=t;while(k!==s&&P.has(k)){const[u,i,r]=P.get(k),p=G.L[i][2];o.unshift(r?p.slice().reverse():p);k=u}return o.flat().map(p=>[p[0],p[1]])}
/* trazado en bruto: puntos [x,z,época,vuelo,altura] */
function bruto(c){const o=[],mete=(x,z,e,v=0,y=0)=>{const q=o[o.length-1];if(!q||dist2(q[0],q[1],x,z)>.6)o.push([x,z,e,v,y])};
  for(const t of c.tr){let a=null;for(const p of t.p){if(p.c){const L=PATHS[p.c].p.slice(p.a,p.b+1);for(const q of L)mete(q[0]-OX,q[1]-OZ,t.e);a=[L[L.length-1][0]-OX,L[L.length-1][1]-OZ];continue}
      const b=[p[0]-OX,p[1]-OZ];if(!a||p[2])mete(b[0],b[1],t.e,p[2]===2?1:0,p[3]||0);else for(const q of camino(t.e,a,b))mete(q[0],q[1],t.e);a=b}}
  const f=o[0],l=o[o.length-1];if(dist2(f[0],f[1],l[0],l[1])<1.5)o.pop();return o}
/* reparte puntos cada st metros conservando época y vuelo */
const muestrea=(P,st)=>{const o=[];let ac=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=dist2(a[0],a[1],b[0],b[1]);if(l<1e-6)continue;let t=ac;for(;t<l;t+=st){const f=t/l;o.push([lerp(a[0],b[0],f),lerp(a[1],b[1],f),a[2],a[3]||b[3]?1:0,a[3]&&b[3]?lerp(a[4],b[4],f):a[3]?a[4]:b[4]])}ac=t-l}return o};
const suave=(P,n,k=.5)=>{for(let q=0;q<n;q++){const N=P.length;P=P.map((p,i)=>{const a=P[(i+N-1)%N],b=P[(i+1)%N];return[p[0]+((a[0]+b[0])/2-p[0])*k,p[1]+((a[1]+b[1])/2-p[1])*k,p[2],p[3],p[3]&&a[3]&&b[3]?p[4]+((a[4]+b[4])/2-p[4])*k:p[4]]})}return P};
/* calles que ocupan los circuitos: ahí no se ponen farolas, bancos ni árboles */
let BRU=null;
function enTrazado(e,x,z,m=5.4){for(const t of BRU){const B=t.b;if(x<B[0]-m||x>B[1]+m||z<B[2]-m||z>B[3]+m)continue;const p=t.p;for(let i=1;i<p.length;i++)if((!e||p[i][2]===e)&&!p[i][3]&&segD(x,z,p[i-1][0],p[i-1][1],p[i][0],p[i][1])<m*m)return true}return false}
function prepara(){BRU=CIR.map(c=>({p:bruto(c)}));for(const t of BRU){t.p.push(t.p[0]);let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of t.p){a=Math.min(a,p[0]);b=Math.max(b,p[0]);c=Math.min(c,p[1]);d=Math.max(d,p[1])}t.b=[a,b,c,d]}DESPEJA=enTrazado}
/* sitio libre hacia un lado: hasta pared (1), escalón o vacío (2) o el máximo (0) */
function hueco(e,x,z,y,dx,dz,max){let h=y;for(let d=.3;d<=max;d+=.3){const X=x+dx*d,Z=z+dz*d,g=groundY(e,X,Z,h+.5,.2);if(insideSolid(e,X,Z,g,1.4))return[d-.3,1];if(Math.abs(g-h)>.40)return[d-.3,2];h=g}return[max,0]}
const PASO=2; // metros por muestra
function trazar(c){if(c.T)return c.T;const W=c.w||4.6;let Q=suave(muestrea(bruto(c),PASO),3),Y;
  const alt=()=>{const N=Q.length,Y=new Float32Array(N);let y=hAt(Q[0][0],Q[0][1]);const d0=deckY(Q[0][2],Q[0][0],Q[0][1]);if(d0!==null)y=d0;for(let i=0;i<N;i++){const[x,z,e,v,h]=Q[i];if(v){Y[i]=y=h;continue}if(i&&Q[i-1][3])y=hAt(x,z)+.6;let g=groundY(e,x,z,y+1.2,.3);const dk=deckY(e,x,z);if(dk!==null&&dk>g)g=dk;Y[i]=y=g}return Y};
  const dir=(i,k=1)=>{const N=Q.length,a=Q[(i+N-k)%N],b=Q[(i+k)%N],l=dist2(a[0],a[1],b[0],b[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
  for(let it=0;it<7;it++){Y=alt();const N=Q.length,S=new Float32Array(N);for(let i=0;i<N;i++){const[x,z,e,v]=Q[i];if(v)continue;const[tx,tz]=dir(i,2),a=hueco(e,x,z,Y[i],tz,-tx,W+1.2)[0],b=hueco(e,x,z,Y[i],-tz,tx,W+1.2)[0];S[i]=(b-a)/2}
    const M=new Float32Array(N);for(let i=0;i<N;i++){let s=0;for(let k=-2;k<=2;k++)s+=S[(i+k+N)%N];M[i]=s/5}
    Q=Q.map((p,i)=>{const[tx,tz]=dir(i,2),s=clamp(M[i],-1.6,1.6)*.6;return[p[0]-tz*s,p[1]+tx*s,p[2],p[3],p[4]]});Q=suave(muestrea(suave(Q,it<5?4:2),PASO),1)}
  Y=alt();const N=Q.length,F=()=>new Float32Array(N),B=()=>new Uint8Array(N),T={c,N,L:N*PASO,x:F(),z:F(),y:Y,tx:F(),tz:F(),e:B(),v:B(),l:F(),r:F(),bl:B(),br:B(),k:F()};
  // x,z centro · tx,tz dirección · l,r sitio a izquierda y derecha · bl,br si ese lado necesita valla · e época · v vuelo · k curvatura
  for(let i=0;i<N;i++){const[tx,tz]=dir(i,2),[x,z,e,v]=Q[i];T.x[i]=x;T.z[i]=z;T.tx[i]=tx;T.tz[i]=tz;T.e[i]=e;T.v[i]=v;if(v){T.l[i]=T.r[i]=8;continue}const a=hueco(e,x,z,Y[i],tz,-tx,W),b=hueco(e,x,z,Y[i],-tz,tx,W);T.l[i]=a[0]-(a[1]===2?.5:0);T.r[i]=b[0]-(b[1]===2?.5:0);T.bl[i]=a[1]===1?0:1;T.br[i]=b[1]===1?0:1}
  // las vallas no dan saltos de una muestra a otra
  for(const k of['l','r'])for(let q=0;q<2;q++){const o=T[k].slice();for(let i=0;i<N;i++)T[k][i]=Math.min(o[i],(o[(i+N-1)%N]+o[(i+1)%N])/2+.35)}
  for(let i=0;i<N;i++){const a=dir((i-3+N)%N,2),b=dir((i+3)%N,2);T.k[i]=wrapA(Math.atan2(b[0],b[1])-Math.atan2(a[0],a[1]))/(6*PASO)} // curvatura: + hacia la izquierda
  return c.T=T}
