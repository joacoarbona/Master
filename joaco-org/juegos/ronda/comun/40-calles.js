/* ───────── calles: red del plano, camino más corto y sitio libre entre muros ───────── */
/* grafo(e) → {L: tramos [nudoA,nudoB,puntos], N: nudo → punto, A: nudo → [vecino,tramo,al revés,largo]}; camino(e,a,b) va de punto a punto por las calles */
const GRF=[null,null,null];
function grafo(e){if(GRF[e])return GRF[e];const L=e===1?DATA.graphA:DATA.graphB,N=new Map,A=new Map;L.forEach(([a,b,p],i)=>{let l=0;for(let k=1;k<p.length;k++)l+=dist2(...p[k-1],...p[k]);N.set(a,p[0]);N.set(b,p[p.length-1]);for(const[u,v,r]of[[a,b,0],[b,a,1]]){if(!A.has(u))A.set(u,[]);A.get(u).push([v,i,r,l])}});return GRF[e]={L,N,A}}
function camino(e,a,b){const G=grafo(e),cer=p=>{let m=1e9,k=0;for(const[i,q]of G.N){const d=dist2(q[0],q[1],p[0],p[1]);if(d<m){m=d;k=i}}return k},s=cer(a),t=cer(b),D=new Map([[s,0]]),P=new Map,V=new Set;for(;;){let u=null,m=1e9;for(const[k,d]of D)if(!V.has(k)&&d<m){m=d;u=k}if(u===null||u===t)break;V.add(u);for(const[v,i,r,l]of G.A.get(u)||[]){const d=m+l;if(d<(D.get(v)??1e9)){D.set(v,d);P.set(v,[u,i,r])}}}
  const o=[];let k=t;while(k!==s&&P.has(k)){const[u,i,r]=P.get(k),p=G.L[i][2];o.unshift(r?p.slice().reverse():p);k=u}return o.flat().map(p=>[p[0],p[1]])}
/* sitio libre hacia un lado: hasta pared (1), escalón o vacío (2) o el máximo (0) */
function hueco(e,x,z,y,dx,dz,max){let h=y;for(let d=.3;d<=max;d+=.3){const X=x+dx*d,Z=z+dz*d,g=groundY(e,X,Z,h+.5,.2);if(insideSolid(e,X,Z,g,1.4))return[d-.3,1];if(Math.abs(g-h)>.40)return[d-.3,2];h=g}return[max,0]}
