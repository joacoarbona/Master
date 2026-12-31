/* ───────── núcleo: números, ruido, polígonos ───────── */
const OX=590, OZ=1012;                       // el Puente Nuevo es el (0,0) del mundo; 1 unidad = 1 m de juego
const clamp=(x,a,b)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, TAU=Math.PI*2;
const sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const dist2=(ax,az,bx,bz)=>Math.hypot(ax-bx,az-bz);
function RNG(s){let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function h2(x,y,s=0){let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s|0,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vn(x,y,s=0){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const a=h2(xi,yi,s),b=h2(xi+1,yi,s),c=h2(xi,yi+1,s),d=h2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,o=4,s=0){let a=.5,r=0,n=0;for(let i=0;i<o;i++){r+=a*vn(x,y,s+i*17);n+=a;x=x*2.03+11.3;y=y*2.03+5.7;a*=.5}return r/n}
/* polilínea suavizada (Chaikin) conservando atributos extra */
function chaikin(p,it=1,closed=false){for(let k=0;k<it;k++){const q=[],n=p.length;if(!closed)q.push(p[0]);
  for(let i=0;i<(closed?n:n-1);i++){const a=p[i],b=p[(i+1)%n];q.push(a.map((v,j)=>v*.75+b[j]*.25),a.map((v,j)=>v*.25+b[j]*.75))}
  if(!closed)q.push(p[n-1]);p=q}return p}
function inPoly(x,z,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function polyArea(p){let a=0;for(let i=0,j=p.length-1;i<p.length;j=i++)a+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return a/2}
/* distancia a segmento: devuelve [d2,t] */
let _sd=0,_st=0;
function segD(px,pz,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz;let t=l?((px-ax)*dx+(pz-az)*dz)/l:0;t=t<0?0:t>1?1:t;const ex=px-ax-dx*t,ez=pz-az-dz*t;_st=t;return _sd=ex*ex+ez*ez}
/* los juegos de coches despejan sus calles: función (época,x,z,margen) que dice dónde no se pone mobiliario ni árboles */
let DESPEJA=null;
