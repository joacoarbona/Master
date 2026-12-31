/* ───────── texturas hechas a mano con lienzo y ruido ───────── */
const TN=512;
function pnoise(n,f,seed){const a=new Float32Array(n*n),g=new Float32Array(f*f);for(let i=0;i<f*f;i++)g[i]=h2(i%f,i/f|0,seed);
  const ix=new Int32Array(n),jx=new Int32Array(n),w=new Float32Array(n);for(let x=0;x<n;x++){const u=x/n*f,i=u|0,t=u-i;ix[x]=i%f;jx[x]=(i+1)%f;w[x]=t*t*(3-2*t)}
  for(let y=0,o=0;y<n;y++){const r0=ix[y]*f,r1=jx[y]*f,v=w[y];for(let x=0;x<n;x++,o++){const A=g[r0+ix[x]],B=g[r0+jx[x]],C=g[r1+ix[x]],D=g[r1+jx[x]],u=w[x];a[o]=A+(B-A)*u+(C-A)*v+(A-B-C+D)*u*v}}return a}
function pfbm(n,f,o,seed){const r=new Float32Array(n*n);let a=.5,s=0;for(let i=0;i<o&&f<=n;i++,f*=2){const p=pnoise(n,f,seed+i*7);for(let q=0;q<r.length;q++)r[q]+=p[q]*a;s+=a;a*=.5}for(let q=0;q<r.length;q++)r[q]/=s;return r}
function voronoiT(n,c,seed,jit=.8,cy=c){ // devuelve borde (F2-F1), id y distancia, periódico
  const e=new Float32Array(n*n),id=new Float32Array(n*n),d1=new Float32Array(n*n);const px=[],py=[];for(let j=0;j<cy;j++)for(let i=0;i<c;i++){px.push(i+.5+(h2(i,j,seed)-.5)*jit);py.push(j+.5+(h2(i,j,seed+1)-.5)*jit)}
  for(let y=0,o=0;y<n;y++){const v=y/n*cy,cj=v|0;for(let x=0;x<n;x++,o++){const u=x/n*c,ci=u|0;let a=9,b=9,k=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const ii=(ci+i+c)%c,jj=(cj+j+cy)%cy,q=jj*c+ii;const dx=px[q]+(ci+i-ii)-u,dy=py[q]+(cj+j-jj)-v,d=dx*dx+dy*dy;if(d<a){b=a;a=d;k=q}else if(d<b)b=d}
    a=Math.sqrt(a);b=Math.sqrt(b);e[o]=b-a;d1[o]=a;id[o]=h2(k,3,seed+5)}}return{e,id,d:d1}}
const LAY={plain:0,cal:1,sillar:2,mamp:3,brick:4,teja:5,wood:6,cobble:7,losa:8,asph:9,grass:10,earth:11,rock:12,leaf:13,zellige:14,sand:15,corteza:16,canto:17,placa:18,boj:19};
const LSCALE=[4,5,4,3.2,2,2.4,2,2.6,2.8,5,5,6,11,3,1.6,8,1.5,2,2.4,1.1]; // metros por repetición
function buildKitTex(tick){
  const n=TN,L=20,buf=new Uint8Array(n*n*4*L),N1=pfbm(n,4,6,1),N2=pfbm(n,16,5,2),N3=pfbm(n,64,3,3),N4=pfbm(n,3,4,4);
  const put=(l,f)=>{let o=l*n*n*4;const c=[0,0,0,0];for(let y=0,q=0;y<n;y++)for(let x=0;x<n;x++,q++){f(x,y,q,c);buf[o++]=clamp(c[0],0,255);buf[o++]=clamp(c[1],0,255);buf[o++]=clamp(c[2],0,255);buf[o++]=clamp(c[3]*255,1,255)}};
  put(0,(x,y,q,c)=>{const v=246+N3[q]*9;c[0]=v;c[1]=v;c[2]=v;c[3]=.5});
  put(1,(x,y,q,c)=>{const s=sst(.52,.8,N1[q])*13,v=253-s-(N3[q])*9;c[0]=v;c[1]=v-1-s*.12;c[2]=v-3-s*.35;c[3]=.45+N2[q]*.12+N3[q]*.06});
  // sillar: hiladas de 0,5 m
  {const R=8,rows=[];for(let r=0;r<R;r++){const cuts=[];let p=h2(r,1,9)*.5;while(p<4){cuts.push(p);p+=.72+h2(r,cuts.length,10)*.62}rows.push(cuts)}
   put(2,(x,y,q,c)=>{const v=y/n*R,r=v|0,fy=(v-r)*.5,u=x/n*4,cu=rows[r];let k=0;while(k<cu.length&&cu[k]<=u)k++;const a=k?cu[k-1]:cu[cu.length-1]-4,b=k<cu.length?cu[k]:cu[0]+4;const id=h2(r,k%cu.length,11),e=Math.min(u-a,b-u,fy,.5-fy),m=sst(.004,.026,e+(N3[q]-.5)*.02);
     const t=.87+id*.13+(N2[q]-.5)*.18,pit=sst(.63,.75,N3[q])*.1;const w=m*(t-pit)+(1-m)*.55;c[0]=242*w;c[1]=(231-id*6)*w;c[2]=(210-id*14)*w;c[3]=.12+m*(.52+N2[q]*.28-pit)})}
  {const V=voronoiT(n,13,21,.92);put(3,(x,y,q,c)=>{const m=sst(.03,.16,V.e[q]+(N3[q]-.5)*.09),t=.84+V.id[q]*.16+(N2[q]-.5)*.16,w=m*t+(1-m)*.80;const g=m*(V.id[q]-.5)*14;c[0]=(240+g*.3)*w;c[1]=(226)*w;c[2]=(202-g)*w;c[3]=.1+m*(.5+N2[q]*.35)})}
  put(4,(x,y,q,c)=>{const R=26,v=y/n*R,r=v|0,fy=v-r,u=x/n*7+(r&1)*.5,k=Math.floor(u),fx=u-k,m=Math.min(sst(.0,.12,Math.min(fy,1-fy)-.06),sst(0,.04,Math.min(fx,1-fx)-.018)),id=h2((k+7)%7,r,31);const t=.78+id*.26+(N2[q]-.5)*.2;c[0]=lerp(214,234*t,m);c[1]=lerp(202,(186+id*14)*t,m);c[2]=lerp(184,(152+id*8)*t,m);c[3]=.2+m*.55+N3[q]*.12});
  // teja árabe
  put(5,(x,y,q,c)=>{const C=11,R=7,u=x/n*C,k=u|0,fx=u-k,off=h2(k,0,41)*.22,v=y/n*R+off,r=Math.floor(v),fy=v-r;const hump=Math.sin(fx*Math.PI),id=h2(k,(r+R)%R,42);const lip=sst(.0,.13,fy),sh=.42+.62*Math.pow(hump,.75);let t=sh*(.62+.38*lip)*(.84+id*.26)*(1+(N2[q]-.5)*.3);const li=sst(.6,.78,N1[q])*.45;c[0]=lerp(226,196,li)*t;c[1]=lerp(152+id*22,170,li)*t;c[2]=lerp(108+id*20,132,li)*t;c[3]=hump*.8*(.75+.25*fy)});
  put(6,(x,y,q,c)=>{const C=8,u=x/n*C,k=u|0,fx=u-k,id=h2(k,0,51),e=Math.min(fx,1-fx),m=sst(.0,.05,e);const gr=pick(N2,x*4,y>>1,n),t=(.74+id*.24+(gr-.5)*.42)*(.35+.65*m);c[0]=205*t;c[1]=158*t;c[2]=112*t;c[3]=.2+m*.6});
  {const V=voronoiT(n,24,61,.75);put(7,(x,y,q,c)=>{const m=sst(.05,.3,V.e[q]),t=.66+V.id[q]*.34+(N2[q]-.5)*.15,w=m*t+(1-m)*.42;c[0]=214*w;c[1]=(203-V.id[q]*8)*w;c[2]=(186-V.id[q]*16)*w;c[3]=m*(.9-V.d[q]*.5)})}
  put(8,(x,y,q,c)=>{const R=6,v=y/n*R,r=v|0,fy=v-r,u=x/n*4+(r&1)*.5+h2(r,2,71)*.3,k=Math.floor(u),fx=u-k,id=h2((k+4)%4,r,72),m=Math.min(sst(0,.035,Math.min(fy,1-fy)),sst(0,.025,Math.min(fx,1-fx)));const t=.83+id*.15+(N2[q]-.5)*.14;const w=m*t+(1-m)*.62;c[0]=222*w;c[1]=(212)*w;c[2]=(196-id*10)*w;c[3]=.2+m*.6+N3[q]*.1});
  put(9,(x,y,q,c)=>{const t=.8+(N3[q]-.5)*.5+(N1[q]-.5)*.22;c[0]=128*t;c[1]=127*t;c[2]=130*t;c[3]=N3[q]});
  put(10,(x,y,q,c)=>{const b=pick(N3,x*2,y,n),t=.70+(b-.4)*.72+(N2[q]-.5)*.30,d=sst(.4,.8,N2[(q+9000)%(n*n)])*.6;c[0]=lerp(146,190,d)*t;c[1]=lerp(166,180,d)*t;c[2]=lerp(88,108,d)*t;c[3]=b});
  put(11,(x,y,q,c)=>{const p=sst(.66,.74,N3[q])*.12,t=.88+(N2[q]-.5)*.24+(N3[q]-.5)*.10-p;c[0]=232*t;c[1]=202*t;c[2]=152*t;c[3]=N2[q]*.6+N3[q]*.3});
  // roca del Tajo: estratos casi horizontales con fisuras
  {const S=pfbm(n,3,5,81),Q=pfbm(n,8,5,83),V=voronoiT(n,13,85,.95);put(12,(x,y,q,c)=>{const yy=(y+S[q]*46)/n,fine=.5+.5*Math.sin(yy*TAU*17+N2[q]*5),band=.5+.5*Math.sin(yy*TAU*5+Q[q]*4),ck=sst(.10,.0,V.e[q]+(N3[q]-.5)*.14)*.30,cl=sst(.03,.0,Math.abs(Q[q]-.5))*.22;const v=.82+(N2[q]-.5)*.44+(N3[q]-.5)*.24+(fine-.5)*.035+(band-.5)*.05-ck*sst(.35,.6,S[q])*1.2-cl;c[0]=236*v;c[1]=222*v;c[2]=200*v;c[3]=clamp(.5+(N2[q]-.5)*1.0+(fine-.5)*.06+(band-.5)*.1-ck*1.2-cl*1.2,0,1)})}
  {const V=voronoiT(n,20,91,1);put(13,(x,y,q,c)=>{const t=.45+V.id[q]*.4+(1-V.d[q])*.25+(N3[q]-.5)*.3;c[0]=150*t;c[1]=182*t;c[2]=92*t;c[3]=1-V.d[q]})}
  // alicatado de estrellas
  put(14,(x,y,q,c)=>{const G=4,u=x/n*G%1-.5,v=y/n*G%1-.5,a=Math.abs(u),b=Math.abs(v),sq=Math.max(a,b),di=(a+b)*.7071,star=Math.min(Math.max(sq,di*.0+sq),1),s8=Math.min(Math.max(a,b)*1,9),in8=Math.max(sq,di)<.2||0;const st=Math.min(sq,di)<.215&&Math.max(sq,di)<.305;const k=((x/n*G|0)+(y/n*G|0))&1;let col=[238,232,216];if(st)col=k?[34,92,146]:[30,120,92];if(Math.max(sq,di)<.13)col=[232,176,64];if(sq>.44)col=[40,64,84];if(!st&&di>.52)col=[176,72,44];const e=.93+N3[q]*.1;const jo=(Math.abs(sq-.44)<.012||Math.abs(Math.max(sq,di)-.13)<.01)?.8:1;c[0]=col[0]*e*jo;c[1]=col[1]*e*jo;c[2]=col[2]*e*jo;c[3]=.6});
  put(15,(x,y,q,c)=>{const rk=.5+.5*Math.sin((y+N1[q]*40)/n*TAU*34),t=.9+(N2[q]-.5)*.12+(rk-.5)*.045+(N1[q]-.5)*.12;c[0]=240*t;c[1]=200*t;c[2]=136*t;c[3]=N2[q]});
  // corteza de pino: placas largas y estrechas, grietas poco profundas
  {const V=voronoiT(n,19,131,1,5),S=pfbm(n,32,3,133);put(16,(x,y,q,c)=>{const f=pick(S,x*2,y>>1,n)-.5,m=sst(.0,.34,V.e[q]+f*.30),t=.66+V.id[q]*.20+f*.55+(N2[q]-.5)*.24,w=m*t+(1-m)*(.40+f*.2);c[0]=182*w;c[1]=(148+V.id[q]*12)*w;c[2]=(122+V.id[q]*16)*w;c[3]=clamp(m*.7+f*.4,0,1)})}
  // empedrado de canto rodado: piedras en hiladas algo irregulares
  {const V=voronoiT(n,31,171,.62,21);put(17,(x,y,q,c)=>{const id=V.id[q],i2=(id*37.7)%1,m=sst(.05,.30,V.e[q]+(N3[q]-.5)*.10),d=V.d[q],g=(150+id*66)*(1.05-.24*d*d+(N3[q]-.5)*.16)*(.94+N1[q]*.12),T=i2<.34?[.965,.995,1.03]:i2>.80?[1.07,.985,.88]:[1.02,1,.955],e=(118+(N3[q]-.5)*60);c[0]=lerp(e*1.08,g*T[0],m);c[1]=lerp(e*1.02,g*T[1],m);c[2]=lerp(e*.90,g*T[2],m);c[3]=m*clamp(1.0-.75*d*d,0,1)*.95+.03})}
  // aplacado de caliza: losas grandes, juntas finas y vetas
  put(18,(x,y,q,c)=>{const R=4,v=y/n*R,r=v|0,fy=v-r,u=x/n*2+(r&1)*.5,k=Math.floor(u),fx=u-k,id=h2(k&1,r,151),m=Math.min(sst(0,.012,Math.min(fy,1-fy)),sst(0,.006,Math.min(fx,1-fx))),ve=pick(N2,x>>1,y*3+(id*200|0),n)-.5,t=.93+id*.05+ve*.12+(N1[q]-.5)*.10;const w=m*t+(1-m)*.74;c[0]=236*w;c[1]=230*w;c[2]=216*w;c[3]=.3+m*.45+ve*.1});
  // boj recortado: hojitas apretadas
  {const V=voronoiT(n,34,161,1),V2=voronoiT(n,17,163,1);put(19,(x,y,q,c)=>{const hi=sst(.55,.05,V.d[q]),t=.50+V.id[q]*.34+hi*.26+(V2.id[q]-.5)*.18-sst(.12,.0,V.e[q])*.30+(N2[q]-.5)*.2;c[0]=(148+V.id[q]*36)*t;c[1]=(186+V.id[q]*14)*t;c[2]=(84+V.id[q]*10)*t;c[3]=clamp(hi*.8+V.id[q]*.2,0,1)})}
  const T=new THREE.DataArrayTexture(buf,n,n,L);T.format=THREE.RGBAFormat;T.type=THREE.UnsignedByteType;T.colorSpace=THREE.SRGBColorSpace;T.wrapS=T.wrapT=THREE.RepeatWrapping;T.minFilter=THREE.LinearMipmapLinearFilter;T.magFilter=THREE.LinearFilter;T.generateMipmaps=true;T.anisotropy=ANISO;T.needsUpdate=true;return T}
const pick=(a,x,y,n)=>a[((y%n+n)%n)*n+((x%n+n)%n)];
let ANISO=4;
/* ───── fachadas: cada capa es un vano de 3 × 3,1 m; el canal alfa marca los cristales ───── */
const FN=256,FAC={};
function buildFacadeTex(){
  const names=[],draws=[];const add=(k,f)=>{FAC[k]=names.length;names.push(k);draws.push(f)};
  const cv=document.createElement('canvas');cv.width=cv.height=FN;const g=cv.getContext('2d',{willReadFrequently:true});
  const mc=document.createElement('canvas');mc.width=mc.height=FN;const mk=mc.getContext('2d',{willReadFrequently:true});
  const M=FN/3; // px por metro
  const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const sh=(x,y,w,h,a=.28,b=7)=>{g.save();g.shadowColor=`rgba(60,40,20,${a})`;g.shadowBlur=b;g.shadowOffsetX=3;g.shadowOffsetY=5;g.fillStyle='#d8d0c4';g.fillRect(x,y,w,h);g.restore()};
  const glass=(x,y,w,h,nx=2,ny=3,fr='#e9e4da',dark=.0)=>{const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#5b7482');q.addColorStop(.45,'#2c3b45');q.addColorStop(.55,'#6f8b98');q.addColorStop(.62,'#33434e');q.addColorStop(1,'#1f2a31');g.fillStyle=q;g.fillRect(x,y,w,h);mk.fillStyle='#fff';mk.fillRect(x,y,w,h);
    // visillo
    g.fillStyle='rgba(240,236,225,.30)';g.fillRect(x,y,w*.32,h);g.fillRect(x+w*.68,y,w*.32,h);
    g.fillStyle=fr;mk.fillStyle='#000';const t=3.4;for(let i=0;i<=nx;i++){const X=x+i*(w-t)/nx;g.fillRect(X,y,t,h);mk.fillRect(X,y,t,h)}for(let j=0;j<=ny;j++){const Y=y+j*(h-t)/ny;g.fillRect(x,Y,w,t);mk.fillRect(x,Y,w,t)}};
  const jamb=(x,y,w,h,c='#d9c7a4',t=11,arch=0)=>{g.save();g.shadowColor='rgba(70,50,30,.35)';g.shadowBlur=6;g.shadowOffsetY=3;g.shadowOffsetX=2;g.fillStyle=c;g.beginPath();if(arch){g.moveTo(x-t,y+h);g.lineTo(x-t,y+w/2);g.arc(x+w/2,y+w/2,w/2+t,Math.PI,0);g.lineTo(x+w+t,y+h)}else g.rect(x-t,y-t,w+2*t,h+t);g.fill();g.restore();
    g.strokeStyle='rgba(90,66,40,.35)';g.lineWidth=1.4;const n=Math.round(h/22);for(let i=1;i<n;i++){const Y=y+i*h/n;if(arch&&Y<y+w/2)continue;g.beginPath();g.moveTo(x-t,Y);g.lineTo(x,Y);g.moveTo(x+w,Y);g.lineTo(x+w+t,Y);g.stroke()}
    if(arch){for(let i=0;i<=8;i++){const a=Math.PI+i*Math.PI/8;g.beginPath();g.moveTo(x+w/2+Math.cos(a)*w/2,y+w/2+Math.sin(a)*w/2);g.lineTo(x+w/2+Math.cos(a)*(w/2+t),y+w/2+Math.sin(a)*(w/2+t));g.stroke()}}};
  const woodDoor=(x,y,w,h,c='#6d4526',arch=0,panels=1)=>{g.save();g.beginPath();if(arch){g.moveTo(x,y+h);g.lineTo(x,y+w/2);g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.lineTo(x+w,y+h)}else g.rect(x,y,w,h);g.clip();R(c,x,y,w,h);for(let i=0;i<9;i++){g.fillStyle=`rgba(${i&1?'255,220,170':'20,8,0'},.07)`;g.fillRect(x+i*w/9,y,w/9,h)}
    const q=g.createLinearGradient(0,y,0,y+h*.35);q.addColorStop(0,'rgba(0,0,0,.5)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x,y,w,h);
    R('rgba(0,0,0,.55)',x+w/2-1.2,y,2.4,h);
    if(panels)for(let s=0;s<2;s++)for(let r=0;r<3;r++){const px=x+(s?w/2+w*.06:w*.06),pw=w*.38,ph=h*.23,py=y+h*.12+r*h*.285;g.strokeStyle='rgba(255,215,160,.28)';g.lineWidth=2;g.strokeRect(px,py,pw,ph);g.strokeStyle='rgba(0,0,0,.45)';g.strokeRect(px+2.4,py+2.4,pw-4,ph-4)}
    else{g.fillStyle='#caa86a';for(let r=0;r<9;r++)for(let s=0;s<6;s++){g.beginPath();g.arc(x+w*(s+.5)/6,y+h*.12+r*h*.1,2.1,0,7);g.fill()}}
    g.fillStyle='#d9b25a';g.beginPath();g.arc(x+w*.43,y+h*.55,3.2,0,7);g.arc(x+w*.57,y+h*.55,3.2,0,7);g.fill();g.restore()};
  const step=(x,w)=>{R('#b9ab94',x-14,FN-7,w+28,7)};
  const zoc=(c='#cfc5b4',h=70)=>{R(c,0,FN-h,FN,h);R('rgba(90,70,50,.35)',0,FN-h,FN,2);g.fillStyle='rgba(120,100,80,.10)';for(let i=0;i<60;i++)g.fillRect(h2(i,1,5)*FN,FN-h2(i,2,5)*h,14,3)};
  const reja=(x,y,w,h,c='#22252a')=>{g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=3;g.shadowOffsetX=5;g.shadowOffsetY=4;g.strokeStyle=c;g.lineWidth=3;const n=Math.round(w/13);for(let i=0;i<=n;i++){g.beginPath();g.moveTo(x+i*w/n,y);g.lineTo(x+i*w/n,y+h);g.stroke()}for(const t of[0,.33,.66,1]){g.beginPath();g.moveTo(x,y+h*t);g.lineTo(x+w,y+h*t);g.stroke()}g.restore()};
  const pers=(x,y,w,h,c='#3f6b4a')=>{R(c,x,y,w,h);for(let j=0;j<h;j+=5){R('rgba(0,0,0,.26)',x,y+j,w,1.6);R('rgba(255,255,255,.10)',x,y+j+1.6,w,1.4)}};
  const shut=(x,y,w,h,c='#7a4f2c')=>{R(c,x,y,w,h);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=2;g.strokeRect(x+3,y+3,w-6,h-6);for(let j=8;j<h-8;j+=5)R('rgba(0,0,0,.25)',x+6,y+j,w-12,2)};
  const flowers=(x,y,w)=>{for(let i=0;i<w/17;i++){const px=x+8+i*17;R('#b5603a',px-5,y-9,11,10);for(let k=0;k<12;k++){g.fillStyle=['#3f7a35','#4f8f3d','#d6304a','#e85a7a','#2f6a2c'][k%5];g.beginPath();g.arc(px+(h2(i,k,8)-.5)*17,y-13-h2(i,k,9)*13,3.4,0,7);g.fill()}}};
  const lintel=(x,y,w)=>{g.save();g.shadowColor='rgba(60,40,20,.4)';g.shadowBlur=5;g.shadowOffsetY=4;R('#dccbab',x-16,y-20,w+32,9);g.restore();R('#e6d8bc',x-11,y-12,w+22,12)};
  /* bajos de casa vieja */
  add('a0',()=>{zoc();const w=1.25*M,h=2.35*M,x=(FN-w)/2,y=FN-h-6;jamb(x,y,w,h);woodDoor(x,y,w,h);step(x,w);R('#f4f1e6',x+w+22,y+44,17,17);R('#2b5b93',x+w+24,y+46,13,13)});
  add('a1',()=>{zoc('#d8c8a8',80);const w=1.75*M,h=2.65*M,x=(FN-w)/2,y=FN-h-4;jamb(x,y,w,h,'#d6c096',16,1);woodDoor(x,y,w,h,'#5b3a20',1);step(x,w)});
  add('a2',()=>{zoc();const w=1.15*M,h=1.6*M,x=(FN-w)/2,y=.72*M;sh(x-6,y-6,w+12,h+12);glass(x,y,w,h);R('#d8ccb6',x-14,y+h+4,w+28,9)});
  add('a3',()=>{zoc('#c9a35a',62);const w=1.0*M,h=1.45*M,x=(FN-w)/2,y=.8*M;jamb(x,y,w,h,'#e8dcc4',9);glass(x,y,w,h);R('#d8ccb6',x-14,y+h,w+28,9);flowers(x-4,y+h,w+8)});
  add('a4',()=>{R('#6a5442',14,.55*M,FN-28,FN-.55*M);glass(24,.8*M,FN*.5-30,FN-1.25*M,1,1,'#4a3728');glass(FN*.5+6,.8*M,FN*.5-30,FN-.86*M,1,1,'#4a3728');R('#3b2b1f',14,FN-.42*M,FN*.5-14,.42*M);R('#2f4a3c',10,.36*M,FN-20,.34*M);g.fillStyle='#efe2bd';for(let i=0;i<7;i++)g.fillRect(52+i*22,.36*M+9,i%3==1?9:14,10)});
  add('a5',()=>{zoc('#d3c9b9',58);const w=2.1*M,h=2.4*M,x=(FN-w)/2,y=FN-h;jamb(x,y,w,h,'#cdbb98',10);woodDoor(x,y,w,h,'#3f5e47',0,1)});
  add('a6',()=>{zoc()});
  add('a7',()=>{R('#2f6596',0,FN-92,FN,92);for(let i=0;i<13;i++)for(let j=0;j<5;j++){g.fillStyle=(i+j)&1?'#f1eddd':'#2b5d8f';g.save();g.translate(i*20+8,FN-92+j*19+9);g.rotate(.785);g.fillRect(-6,-6,12,12);g.restore()}R('#e4b84a',0,FN-96,FN,5);const w=1.2*M,h=2.25*M,x=(FN-w)/2,y=FN-h;jamb(x,y,w,h,'#e8dcc4',9);woodDoor(x,y,w,h,'#2f5d53')});
  /* plantas altas */
  add('b0',()=>{const w=1.05*M,h=2.25*M,x=(FN-w)/2,y=FN-h-4;jamb(x,y,w,h,'#efe6d3',9);glass(x,y,w,h,2,4);pers(x,y,w,h*.42);lintel(x,y,w)});
  add('b1',()=>{const w=1.0*M,h=2.2*M,x=(FN-w)/2,y=FN-h-4;jamb(x,y,w,h,'#e3d3b3',9);glass(x,y,w,h,2,4);shut(x-34,y,32,h);shut(x+w+2,y,32,h)});
  add('b2',()=>{const w=.95*M,h=1.35*M,x=(FN-w)/2,y=.72*M;sh(x-5,y-5,w+10,h+10);glass(x,y,w,h);shut(x-34,y,32,h,'#6b4a2e');shut(x+w+2,y,32,h,'#6b4a2e');R('#ddd0b8',x-12,y+h,w+24,8)});
  add('b3',()=>{const w=.9*M,h=1.3*M,x=(FN-w)/2,y=.75*M;jamb(x,y,w,h,'#e9dfca',8);glass(x,y,w,h);reja(x-2,y,w+4,h);flowers(x-2,y+h,w+4)});
  add('b4',()=>{const w=.6*M,h=.75*M,x=(FN-w)/2,y=.95*M;sh(x-4,y-4,w+8,h+8);glass(x,y,w,h,1,2);reja(x,y,w,h)});
  add('b5',()=>{});
  add('b6',()=>{const w=1.1*M,h=2.3*M,x=(FN-w)/2,y=FN-h-2;jamb(x,y,w,h,'#d2bb8f',15);glass(x,y,w,h,2,4,'#7a5232');g.save();g.shadowColor='rgba(60,40,20,.4)';g.shadowBlur=5;g.shadowOffsetY=4;g.fillStyle='#d9c59c';g.beginPath();g.moveTo(x-26,y-17);g.lineTo(x+w/2,y-46);g.lineTo(x+w+26,y-17);g.fill();g.restore();R('#e2d0aa',x-24,y-19,w+48,8)});
  add('b7',()=>{for(const X of[.42*M,1.75*M]){const w=.82*M,h=1.3*M,y=.72*M;sh(X-4,y-4,w+8,h+8);glass(X,y,w,h,1,2);R('#ddd0b8',X-8,y+h,w+16,7)}});
  /* ensanche del siglo XX */
  add('c0',()=>{const w=1.5*M,h=1.3*M,x=(FN-w)/2,y=.75*M;sh(x-5,y-5,w+10,h+10);glass(x,y,w,h,2,1,'#f5f5f2');pers(x,y,w,h*.36,'#c9c3b5')});
  add('c1',()=>{const w=1.9*M,h=2.2*M,x=(FN-w)/2,y=FN-h-4;sh(x-5,y-5,w+10,h+5);glass(x,y,w,h,2,1,'#f5f5f2');pers(x,y,w,h*.22,'#b9b2a3')});
  add('c2',()=>{for(const X of[.35*M,1.7*M]){const w=.95*M,h=1.2*M,y=.8*M;sh(X-4,y-4,w+8,h+8);glass(X,y,w,h,1,1,'#f2f2ee');pers(X,y,w,h*.3,'#8d6a48')}});
  add('c3',()=>{R('#8b8478',0,.42*M,FN,FN);glass(12,.72*M,FN-24,FN-1.05*M,3,1,'#3a3d40');R('#8a2342',8,.3*M,FN-16,.4*M);g.fillStyle='#fff6df';g.font='bold 21px sans-serif';g.textAlign='center';g.fillText('BAR · TAPAS',FN/2,.3*M+24)});
  add('c4',()=>{R('#a89c88',0,FN-52,FN,52);const w=1.4*M,h=2.3*M,x=(FN-w)/2,y=FN-h;jamb(x,y,w,h,'#b7ab97',10);glass(x,y,w,h,2,2,'#5a4a38')});
  add('c5',()=>{R('#8b8478',0,.42*M,FN,FN);glass(12,.72*M,FN-24,FN-1.05*M,2,1,'#3a3d40');R('#2f6a4c',8,.3*M,FN-16,.4*M);g.fillStyle='#fffdf0';g.font='bold 21px sans-serif';g.textAlign='center';g.fillText('PANADERÍA',FN/2,.3*M+24)});
  /* casas andalusíes */
  const rough=()=>{for(let i=0;i<26;i++){const x=h2(i,1,3)*FN,y=h2(i,2,3)*FN,r=22+h2(i,3,3)*52,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(170,136,92,.15)');q.addColorStop(1,'rgba(170,136,92,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}const q=g.createLinearGradient(0,FN-46,0,FN);q.addColorStop(0,'rgba(140,102,64,0)');q.addColorStop(1,'rgba(140,102,64,.34)');g.fillStyle=q;g.fillRect(0,FN-46,FN,46)};
  const horse=(x,y,w,h)=>{const r=w/2*1.1,cx=x+w/2,cy=y+r;g.beginPath();g.moveTo(x+w*.06,y+h);g.lineTo(x+w*.06,cy+r*.52);g.arc(cx,cy,r,Math.PI-.55,.55+TAU);g.lineTo(x+w*.94,y+h);g.closePath()};
  add('d0',()=>{rough();const w=1.25*M,h=2.35*M,x=(FN-w)/2,y=FN-h;R('#c98f62',x-24,y-18,w+48,h*.62);g.strokeStyle='#8f4f30';g.lineWidth=3;g.strokeRect(x-20,y-14,w+40,h*.6);g.save();horse(x,y,w,h);g.fillStyle='#e9dcc0';g.lineWidth=16;g.strokeStyle='#e6d5b0';g.stroke();g.clip();woodDoor(x-10,y-4,w+20,h+8,'#5d3c22',0,0);g.restore();g.strokeStyle='#9a5a36';g.lineWidth=2;for(let i=0;i<=12;i++){const a=Math.PI*.9+i*Math.PI*1.2/12,cx=x+w/2,cy=y+w*.55;g.beginPath();g.moveTo(cx+Math.cos(a)*w*.55,cy+Math.sin(a)*w*.55);g.lineTo(cx+Math.cos(a)*w*.66,cy+Math.sin(a)*w*.66);g.stroke()}});
  add('d1',()=>{rough();const w=1.1*M,h=2.05*M,x=(FN-w)/2,y=FN-h;R('#7c5836',x-14,y-13,w+28,13);woodDoor(x,y,w,h,'#6a4727',0,0)});
  add('d2',()=>{rough();const w=.62*M,h=.62*M,x=(FN-w)/2,y=.55*M;R('#4a3320',x-5,y-5,w+10,h+10);mk.fillStyle='#999';mk.fillRect(x,y,w,h);R('#2a1c12',x,y,w,h);g.strokeStyle='#8a5e36';g.lineWidth=2.4;for(let i=-6;i<12;i++){g.beginPath();g.moveTo(x+i*8,y);g.lineTo(x+i*8+h,y+h);g.moveTo(x+i*8+h,y);g.lineTo(x+i*8,y+h);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.beginPath();g.moveTo(x+i*8,y);g.lineTo(x+i*8+h,y+h);g.moveTo(x+i*8+h,y);g.lineTo(x+i*8,y+h);g.stroke();g.restore()}});
  add('d3',()=>{rough()});
  add('d4',()=>{rough();const w=.52*M,h=1.35*M,y=.75*M,x0=FN/2-w-4;R('#d9b98c',x0-14,y-20,2*w+36,h+24);for(const x of[x0,FN/2+4]){g.save();horse(x,y,w,h);g.clip();R('#2a1d15',x-9,y-9,w+18,h+9);mk.fillStyle='#bbb';mk.fillRect(x,y+8,w,h-8);g.strokeStyle='#8a5e36';g.lineWidth=2;for(let i=0;i<9;i++){g.beginPath();g.moveTo(x-20+i*11,y+h*.45);g.lineTo(x+20+i*11,y+h);g.moveTo(x+20+i*11,y+h*.45);g.lineTo(x-20+i*11,y+h);g.stroke()}g.restore()}R('#efe5d0',FN/2-4,y+w*.6,8,h-w*.6)});
  add('d5',()=>{rough();const w=1.6*M,h=1.4*M,x=(FN-w)/2,y=.7*M;g.save();g.shadowColor='rgba(40,20,0,.5)';g.shadowBlur=8;g.shadowOffsetY=8;R('#7d5230',x,y,w,h);g.restore();mk.fillStyle='#777';mk.fillRect(x+8,y+12,w-16,h-24);R('#3a2616',x+8,y+12,w-16,h-24);g.save();g.beginPath();g.rect(x+8,y+12,w-16,h-24);g.clip();g.strokeStyle='#a87444';g.lineWidth=2.6;for(let i=-14;i<26;i++){g.beginPath();g.moveTo(x+i*9,y);g.lineTo(x+i*9+h,y+h);g.moveTo(x+i*9+h,y);g.lineTo(x+i*9,y+h);g.stroke()}g.restore();R('#8f6038',x-4,y+h*.5,w+8,5);R('#6a4224',x+10,y+h,10,14);R('#6a4224',x+w-20,y+h,10,14)});
  add('d6',()=>{rough();R('#3a2a1c',FN/2-6,.5*M,12,.8*M);R('#cdb892',FN/2-14,.5*M+.8*M,28,6)});
  add('d7',()=>{rough();g.fillStyle='#c78a5e';for(let i=0;i<7;i++)for(let j=0;j<5;j++)if(h2(i,j,77)>.25)g.fillRect(54+i*17+(j&1)*8,148+j*9,15,7)});
  /* a hueco completo: cristal, ventana de madera, portón tallado, cierro, puerta y agua */
  add('g0',()=>{const q=g.createLinearGradient(0,0,FN,FN);q.addColorStop(0,'#4c5f66');q.addColorStop(.42,'#27343a');q.addColorStop(.56,'#5d757c');q.addColorStop(.64,'#2b3a40');q.addColorStop(1,'#1a2327');g.fillStyle=q;g.fillRect(0,0,FN,FN);mk.fillStyle='#fff';mk.fillRect(0,0,FN,FN)});
  const hoja=(fr,nx,ny,vis=.34)=>{const q=g.createLinearGradient(0,0,FN,FN);q.addColorStop(0,'#50666f');q.addColorStop(.5,'#26343b');q.addColorStop(.6,'#5b757f');q.addColorStop(1,'#1b262b');g.fillStyle=q;g.fillRect(0,0,FN,FN);mk.fillStyle='#fff';mk.fillRect(0,0,FN,FN);g.fillStyle=`rgba(244,240,230,${vis})`;for(let i=0;i<nx;i++){const X=i*FN/nx;g.fillRect(X,0,FN/nx*.42,FN);g.fillRect(X+FN/nx*.72,0,FN/nx*.28,FN)}const B=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);mk.fillStyle='#000';mk.fillRect(x,y,w,h)};B(0,0,FN,15,fr);B(0,FN-20,FN,20,fr);for(let i=0;i<=nx;i++){const w=i&&i<nx?26:18,x=clamp(i*FN/nx-w/2,0,FN-w);B(x,0,w,FN,fr);if(i&&i<nx)B(x+w/2-1.5,0,3,FN,'rgba(0,0,0,.45)')}for(let j=1;j<ny;j++)B(0,j*FN/ny-4,FN,8,fr);g.fillStyle='rgba(0,0,0,.34)';g.fillRect(0,0,FN,20);g.fillRect(0,0,12,FN)};
  add('g1',()=>hoja('#6e4527',2,3));add('g3',()=>hoja('#1d2523',3,4,.16));add('g4',()=>hoja('#5a3420',2,1,.42));add('g6',()=>hoja('#efece4',2,3));
  add('g2',()=>{const D='#2e211b';R(D,0,0,FN,FN);for(let s=0;s<2;s++){const X=s*FN/2;for(let r=0;r<5;r++){const y=8+r*49,h=43,x=X+12,w=FN/2-24;g.fillStyle='#3a2a22';g.fillRect(x,y,w,h);g.strokeStyle='rgba(210,170,130,.32)';g.lineWidth=2;g.strokeRect(x+3,y+3,w-6,h-6);g.strokeStyle='rgba(0,0,0,.6)';g.strokeRect(x+7,y+7,w-14,h-14);g.strokeStyle='rgba(196,154,112,.42)';g.lineWidth=2.2;const cx=x+w/2,cy=y+h/2;if(r&1){for(let a=0;a<4;a++){g.beginPath();g.arc(cx+(a-1.5)*20,cy,8,0,7);g.stroke()}}else{g.beginPath();g.moveTo(x+12,cy);g.lineTo(cx,y+9);g.lineTo(x+w-12,cy);g.lineTo(cx,y+h-9);g.closePath();g.stroke();g.beginPath();g.arc(cx,cy,7,0,7);g.stroke()}}}R('rgba(0,0,0,.8)',FN/2-2,0,4,FN);g.fillStyle='#b99a5c';for(const s of[-1,1]){g.beginPath();g.arc(FN/2+s*17,FN*.52,5,0,7);g.fill()}const q=g.createLinearGradient(0,0,0,FN*.3);q.addColorStop(0,'rgba(0,0,0,.6)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,FN,FN)});
  add('g5',()=>woodDoor(0,0,FN,FN,'#4b3122'));
  add('g7',()=>{const q=g.createLinearGradient(0,0,FN,FN);q.addColorStop(0,'#5f7f78');q.addColorStop(.5,'#3c5a55');q.addColorStop(1,'#6a8a80');g.fillStyle=q;g.fillRect(0,0,FN,FN);for(let i=0;i<70;i++){g.strokeStyle=`rgba(${i&1?'220,240,232':'20,50,48'},.10)`;g.lineWidth=2;g.beginPath();const x=h2(i,1,61)*FN,y=h2(i,2,61)*FN;g.arc(x,y,6+h2(i,3,61)*26,0,7);g.stroke()}mk.fillStyle='#c8c8c8';mk.fillRect(0,0,FN,FN)});
  const L=names.length,buf=new Uint8Array(FN*FN*4*L);
  const base=g.createImageData(FN,FN);const pl=pfbm(FN,4,6,5),p2=pfbm(FN,32,3,6);
  for(let l=0;l<L;l++){for(let i=0;i<FN*FN;i++){const s=sst(.55,.85,pl[(i+l*7919)%(FN*FN)])*9,v=252-s-p2[i]*8;base.data[i*4]=v;base.data[i*4+1]=v-1;base.data[i*4+2]=v-4-s*.3;base.data[i*4+3]=255}
    g.putImageData(base,0,0);mk.fillStyle='#000';mk.fillRect(0,0,FN,FN);draws[l]();
    const a=g.getImageData(0,0,FN,FN).data,m=mk.getImageData(0,0,FN,FN).data;let o=l*FN*FN*4;
    for(let y=FN-1;y>=0;y--)for(let x=0;x<FN;x++){const q=(y*FN+x)*4;buf[o++]=a[q];buf[o++]=a[q+1];buf[o++]=a[q+2];buf[o++]=m[q]}}
  const T=new THREE.DataArrayTexture(buf,FN,FN,L);T.format=THREE.RGBAFormat;T.type=THREE.UnsignedByteType;T.colorSpace=THREE.SRGBColorSpace;T.wrapS=T.wrapT=THREE.ClampToEdgeWrapping;T.minFilter=THREE.LinearMipmapLinearFilter;T.magFilter=THREE.LinearFilter;T.generateMipmaps=true;T.anisotropy=ANISO;T.needsUpdate=true;return T}
/* ───── hierro, macetas y hojas con transparencia ───── */
function canvasTex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
function buildIronTex(){return canvasTex(512,512,(g,W)=>{ // 4 cuartos: barandilla, reja, geranios, farol/varios
  g.clearRect(0,0,W,W);g.strokeStyle='#1c1f24';g.lineCap='round';
  g.lineWidth=7;const bar=(x,y0,y1)=>{g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.stroke()};
  for(let i=0;i<9;i++)bar(14+i*28.5,14,244);g.lineWidth=11;for(const y of[12,206,246]){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke()}
  g.lineWidth=5;for(let i=0;i<8;i++){g.beginPath();g.arc(28+i*28.5,226,8,0,7);g.stroke();g.beginPath();g.arc(28+i*28.5,70,9,0,7);g.stroke()}
  g.save();g.translate(256,0);g.lineWidth=8;for(let i=0;i<7;i++)bar(14+i*38,4,252);for(const y of[8,88,168,248]){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke()}g.restore();
  g.save();g.translate(0,256);const r=RNG(5);for(let i=0;i<5;i++){const x=28+i*50;g.fillStyle='#b9643c';g.beginPath();g.moveTo(x-17,206);g.lineTo(x+17,206);g.lineTo(x+12,250);g.lineTo(x-12,250);g.fill();g.fillStyle='#d07a4c';g.fillRect(x-20,198,40,11);
    for(let k=0;k<60;k++){const a=r()*TAU,d=Math.sqrt(r())*40;g.fillStyle=['#2f6b2b','#3f8436','#58a044','#2b5a28'][k&3];g.beginPath();g.ellipse(x+Math.cos(a)*d,160+Math.sin(a)*d*.95,8,5,a,0,7);g.fill()}
    const fc=[['#e02f4c','#ff6b81'],['#f0f0f0','#ffd9e2'],['#d6206a','#ff7ab0'],['#ff7a3d','#ffb27a'],['#e02f4c','#ff6b81']][i];for(let k=0;k<26;k++){const a=r()*TAU,d=Math.sqrt(r())*38;g.fillStyle=fc[k&1];g.beginPath();g.arc(x+Math.cos(a)*d,152+Math.sin(a)*d*.9,5.4,0,7);g.fill()}}g.restore();
  g.save();g.translate(256,256);g.fillStyle='#1c1f24';g.lineWidth=9;g.beginPath();g.moveTo(8,40);g.lineTo(120,40);g.quadraticCurveTo(150,40,150,70);g.stroke();g.beginPath();g.arc(60,72,28,-1.57,1.4);g.stroke();g.beginPath();g.moveTo(112,76);g.lineTo(188,76);g.lineTo(172,58);g.lineTo(128,58);g.fill();g.fillStyle='#ffe3a0';g.beginPath();g.moveTo(116,80);g.lineTo(184,80);g.lineTo(170,172);g.lineTo(130,172);g.fill();g.fillStyle='#1c1f24';g.fillRect(146,80,8,92);g.fillRect(126,170,48,10);g.restore()})}
/* plancha de la plaza: verja de lanzas, rejas modernas, rótulos y macizos */
function buildRejaTex(){return canvasTex(1024,1024,(g,W)=>{g.clearRect(0,0,W,W);g.lineCap='butt';const D='#24262a';
  // verja de lanzas: 0..1024 × 0..300
  g.fillStyle=D;for(const[y,h]of[[88,13],[262,14]])g.fillRect(0,y,1024,h);for(let i=0;i<20;i++){const x=25.6+i*51.2;g.fillRect(x-5,34,10,266);g.beginPath();g.moveTo(x,0);g.lineTo(x+11,30);g.lineTo(x+4,46);g.lineTo(x-4,46);g.lineTo(x-11,30);g.fill();if(i&1){g.lineWidth=6;g.strokeStyle=D;g.beginPath();g.arc(x+25.6,112,14,0,7);g.stroke()}}
  // reja de cuadrícula: 0..256 × 312..696
  g.save();g.translate(0,312);g.fillStyle='#3a3836';for(let i=0;i<9;i++)g.fillRect(i*31-(i===8?0:0),0,8,384);for(let j=0;j<13;j++)g.fillRect(0,j*31.3,256,8);g.restore();
  // rótulos de cerámica y del restaurante: 270..1014 × 312..
  const rot=(x,y,w,h,t,s)=>{g.fillStyle='#f4f2ea';g.fillRect(x,y,w,h);g.strokeStyle='#2b5b93';g.lineWidth=7;g.strokeRect(x+9,y+9,w-18,h-18);g.fillStyle='#23508a';g.font=`700 ${s}px 'Barlow Condensed',sans-serif`;g.textAlign='center';g.textBaseline='middle';t.forEach((q,i)=>g.fillText(q,x+w/2,y+h/2+(i-(t.length-1)/2)*s*1.02+3));g.strokeStyle='rgba(60,60,60,.22)';g.lineWidth=2;for(let i=1;i<w/64;i++){g.beginPath();g.moveTo(x+i*64,y);g.lineTo(x+i*64,y+h);g.stroke()}};
  rot(272,312,384,192,['PLAZA DE MARÍA','AUXILIADORA'],62);rot(664,312,350,96,['CALLE TENORIO'],56);rot(664,414,350,90,['CAMINO DEL TAJO  →'],44);
  g.fillStyle='#fbf6ea';g.beginPath();g.arc(368,608,92,0,7);g.fill();g.strokeStyle='#7a2f28';g.lineWidth=8;g.beginPath();g.arc(368,608,82,0,7);g.stroke();g.fillStyle='#7a2f28';g.font="italic 700 44px 'Barlow Condensed',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('Terraza',368,592);g.font="600 26px 'Barlow Condensed',sans-serif";g.fillText('CAFÉ · TAPAS',368,632);
  // losa inscrita del monolito y tapa de registro
  g.fillStyle='#3f4346';g.fillRect(480,520,240,176);g.strokeStyle='#5b6063';g.lineWidth=4;g.strokeRect(490,530,220,156);g.fillStyle='#8e9497';for(let i=0;i<7;i++)g.fillRect(512+(i%2)*10,552+i*17,176-(i%3)*26,5);
  g.save();g.translate(830,608);g.fillStyle='#4a4b4c';g.beginPath();g.arc(0,0,86,0,7);g.fill();g.strokeStyle='#767879';g.lineWidth=5;for(const q of[80,56,30]){g.beginPath();g.arc(0,0,q,0,7);g.stroke()}for(let i=0;i<16;i++){g.rotate(TAU/16);g.fillStyle='#6b6d6e';g.fillRect(-3,34,6,18)}g.restore()})}
/* hojas de los tipos nuevos: 4 rosal, 5 lirio, 6 palma */
function hojaTex(kind){if(kind>6)return canvasTex(512,512,(g,W)=>{const r=RNG(kind*41+3);g.clearRect(0,0,W,W); // 7 pinocha en penachos, 8 hoja menuda
  if(kind===7){g.lineCap='round';for(let i=0;i<215;i++){const a=r()*TAU,d=Math.pow(r(),.58)*215,x=256+Math.cos(a)*d,y=256+Math.sin(a)*d,l=.50+r()*.50,L=22+r()*22,t=r()*TAU;for(let k=0;k<17;k++){const b=t+(k/16-.5)*3.6+(r()-.5)*.2,v=l*(.8+r()*.3)*255|0,q=L*(.75+r()*.35);g.strokeStyle=`rgb(${v},${v},${v*.86|0})`;g.lineWidth=2.2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(b)*q*.6,y+Math.sin(b)*q*.6,x+Math.cos(b+.14)*q,y+Math.sin(b+.14)*q);g.stroke()}}}
  else for(let i=0;i<470;i++){const a=r()*TAU,d=Math.pow(r(),.60)*212,l=.58+r()*.42,v=l*255|0,s=.7+r()*.6;g.fillStyle=`rgb(${v},${v},${v*.92|0})`;g.save();g.translate(256+Math.cos(a)*d,256+Math.sin(a)*d);g.rotate(r()*TAU);g.beginPath();g.ellipse(0,0,15*s,8*s,0,0,7);g.fill();g.restore()}});
  return canvasTex(256,256,(g,W)=>{const r=RNG(kind*37+5);g.clearRect(0,0,W,W);
  if(kind===4){for(let i=0;i<130;i++){const a=r()*TAU,d=Math.pow(r(),.6)*104,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,v=.55+r()*.45;g.fillStyle=`rgb(${70*v|0},${112*v|0},${50*v|0})`;g.save();g.translate(x,y);g.rotate(r()*TAU);g.beginPath();g.ellipse(0,0,15,8.5,0,0,7);g.fill();g.restore()}const F=['#c8203c','#e0526e','#f2ece2','#d8355a','#f0a9b8'];for(let i=0;i<8;i++){const a=r()*TAU,d=34+r()*66,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,c=F[r()*5|0],s=6.5+r()*4;g.fillStyle=c;for(let k=0;k<6;k++){const b=k/6*TAU;g.beginPath();g.arc(x+Math.cos(b)*s*.55,y+Math.sin(b)*s*.55,s*.62,0,7);g.fill()}g.fillStyle='rgba(60,0,10,.35)';g.beginPath();g.arc(x,y,s*.35,0,7);g.fill()}}
  else if(kind===5){for(let i=0;i<30;i++){const x=128+(r()-.5)*70,t=(i/29-.5)*190+(r()-.5)*20,h=150+r()*90,v=.55+r()*.45,w=5.5+r()*3;g.fillStyle=`rgb(${120*v|0},${158*v|0},${92*v|0})`;g.beginPath();g.moveTo(x-w,256);g.quadraticCurveTo(x-w+t*.35,256-h*.6,x+t,256-h);g.quadraticCurveTo(x+w+t*.35,256-h*.6,x+w,256);g.fill()}}
  else{g.strokeStyle='#8a8a55';g.lineWidth=7;g.beginPath();g.moveTo(0,128);g.lineTo(256,128);g.stroke();for(let i=0;i<30;i++){const x=6+i*8.4,l=(1-Math.pow(Math.abs(x/256-.42)*1.55,2))*112+10;for(const s of[-1,1]){const v=.6+r()*.4,X=Math.min(254,x+l*.52),Y=128+s*l;g.fillStyle=`rgb(${v*235|0},${v*245|0},${v*190|0})`;g.beginPath();g.moveTo(x-2.6,128);g.quadraticCurveTo(x+l*.10,128+s*l*.62,X,Y);g.quadraticCurveTo(x+l*.26+3,128+s*l*.52,x+3.4,128);g.fill()}}}})}
function leafTex(kind){return canvasTex(256,256,(g,W)=>{const r=RNG(kind*31+7);g.clearRect(0,0,W,W);const n=[170,230,150,120][kind];for(let i=0;i<n;i++){const a=r()*TAU,d=Math.pow(r(),.62)*104,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,s=.55+r()*.6,l=.62+r()*.38,v=(l*255)|0;g.fillStyle=`rgb(${v},${v},${v*.92|0})`;g.save();g.translate(x,y);g.rotate(r()*TAU);g.beginPath();if(kind==1){g.lineWidth=2.6;g.strokeStyle=g.fillStyle;for(let k=-3;k<4;k++){g.moveTo(0,0);g.lineTo(k*4.5,24*s)}g.stroke()}else{const L=kind==2?17:kind==0?13:20,w=kind==0?4.6:kind==2?9:11;g.ellipse(0,0,L*s,w*s,0,0,7);g.fill()}g.restore()}})}
