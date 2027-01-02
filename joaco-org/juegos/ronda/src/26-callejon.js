/* ───────── la casa blanca de la plaza, con su piscina en la azotea, y el callejón que sube a su lado: rehechos con fotos como referencia ───────── */
/* alturas desde la esquina del callejón; el resto, en los ejes de la plaza */
Object.assign(RJ,{moct:[.2656,.1133,.5586,.3047],holg:[.5742,.1133,.8672,.3047],vado:[.8789,.1133,.9883,.3047],rejon:[0,.0005,.2471,.3120]});
const AZO={y:7.95,d:8.35,p:5.45,z:1.09}; // suelos: terraza, orilla de la piscina, patio alto y zaguán
function casaPiscina(k0,G){
  const k=k0.sub(0,0,0,G(8.8,0)),W='#fcfcfa',CZ='#f3eee0',TE='#dc9672',BA='#f2f1ec',GR='#5d6266',pie={lay:18,col:CZ,b:1.6,g:.9},c=t=>[8.8,-t],{y:YT,d:YD,p:YP,z:YZ}=AZO;
  // lienzo de pared entre dos alturas; huecos [de, a, abajo, arriba, clase]: sótano, ventana de madera, al cielo o cristalera
  const pa=(P,Q,y0,y1,v=[],o={})=>k.fach(P,Q,y0,y1-y0,v.map(([a,b,l,h,t])=>({x:(a+b)/2,y:l-y0,w:b-a,h:h-l,...({so:{k:'sot',r:'cua',z:-.16,pc:'#6d7371'},ve:{k:'mod',r:'cua',z:-.2,c:'g4'},ci:{k:'hueco',r:'cua'},vi:{k:'mod',z:-.2,c:'g1'}}[t])})),{b:0,col:W,...o});
  const alb=(a,b,y,s=-.16)=>{const L=dist2(...a,...b),q=k.sub((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(b[1]-a[1],b[0]-a[0])*57.29578);q.box(0,y,s,L+.05,.07,.44,{lay:0,col:BA,g:1,bot:1})};
  const R=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],sol=(x0,x1,z0,z1,y0,y1,o)=>k.solidP(R(x0,x1,z0,z1),y0,y1,o),su=(x0,x1,z0,z1,y,l,c,o)=>k.quadN([x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],[0,1,0],l,c,o);
  /* ── fachada a la plaza y costado de Tenorio ── */
  {const o=pa([0,0],[8.8,0],0,2.2,[[1.55,2.2,.40,1.14,'so'],[2.7,3.3,.36,1.1,'so'],[3.85,4.5,.32,1.06,'so'],[5.05,5.7,.28,1.02,'so'],[7.73,8.46,.2,.78,'so']],pie);o.box(6.5-4.4,.75,.03,.24,.34,.03,{lay:0,col:'#d9c9a2',g:1});
    pa([0,0],[8.8,0],2.2,9.05,[[2.75,3.4,2.3,4.15,'ve'],[3.95,4.6,2.3,4.15,'ve'],[7.73,8.46,2.201,3.95,'ve'],[.42,1.12,5.7,7.8,'ci']]);alb([0,0],[8.8,0],9.05);
    const q=pa([0,-4.8],[0,0],0,2.2,[],pie);q.box(.95,1.0,.02,.62,.82,.03,{lay:18,col:'#fff6e2',g:1});pa([0,-4.8],[0,0],2.2,9.05,[[3.35,4.5,5.7,7.8,'ci']]);alb([0,-4.8],[0,0],9.05)}
  /* ── lado del callejón: el zócalo sube con la cuesta y el pretil va a escalones ── */
  {pa(c(0),c(5),0,2.2,[[.55,1.83,.16,.66,'so']],pie);const z=pa(c(5),c(13.85),.4,3.3,[[1.2,1.75,2.22,3.18,'ve']],{...pie,b:2});for(let i=0;i<5;i++)z.box(4.55+i*.24-z.L/2,2.42,.005,.1,.36,.02,{lay:0,col:'#3b3a37',g:1});
    pa(c(0),c(3.9),2.2,9.05,[[.52,1.78,2.201,3.95,'ve']]);pa(c(3.9),c(5),2.2,9.45);pa(c(5),c(9),3.3,9.45,[[.9,1.5,4.75,6.45,'ve']]);pa(c(9),c(13.85),3.3,9.8);pa(c(13.85),c(14.3),3.69,9.8);
    alb(c(0),c(3.9),9.05);alb(c(3.9),c(9),9.45);alb(c(9),c(14.5),9.8);for(const[t,a,b]of[[3.9,9.05,9.45],[9,9.45,9.8]])k.quad([8.44,a,-t],[8.8,a,-t],[8.8,b+.06,-t],[8.44,b+.06,-t],1,W);
    k.box(8.8,-.5,0,.10,1.9,.10,{lay:0,col:'#3c3533',g:1})}
  /* ── cubo de la ventana de madera, en la esquina ── */
  {const p=.74,L=2.85,M=2.45,y0=4.5,y1=8.2,a0=8.8-L,a1=8.8+p,V='#fbfaf6',mad='#5a3527';for(const[q,h]of[[y0,.27],[y1-.24,.24]]){k.box((a0+a1)/2,q,p/2,a1-a0,h,p,{lay:0,col:V,g:1,bot:1});k.box(8.8+p/2,q,-M/2,p,h,M,{lay:0,col:V,g:1,bot:1})}k.box(a0+.08,y0,p/2,.16,y1-y0,p,{lay:0,col:V,g:1});k.box(8.8+p/2,y0,-M+.08,p,y1-y0,.16,{lay:0,col:V,g:1});
    const gz=.36,ga=8.8+gz,yb=y0+.27,yt=y1-.24,h=yt-yb,q1=k.sub((a0+.16+ga)/2,gz,0),l1=ga-a0-.16,q2=k.sub(ga,(gz-M+.16)/2,-90),l2=gz+M-.16;for(const[q,l,m]of[[q1,l1,-.12],[q2,l2,.18]]){q.pane(0,yb,0,l,h,'g0',{col:'#dfe6e2'});for(const Y of[0,h*.36,h-.12])q.box(0,yb+Y,.03,l,.13,.10,{lay:6,col:mad,g:1});for(const X of[-l/2+.06,l*m,l/2-.06])q.box(X,yb,.03,.13,h,.10,{lay:6,col:mad,g:1})}k.box(ga,yb,gz,.17,h,.17,{lay:6,col:mad,g:1});
    k.solidP([[a0,0],[a0,p],[a1,p],[a1,-M],[8.8,-M],[8.8,0]],y0,y1)}
  /* ── testero del portón: pilar de piedra, rejas correderas y el zaguán ── */
  {const P=[8.8,-14.52],Q=[5.9,-14.52],u=pa(P,Q,3.69,9.8,[[.55,1.58,5.25,7.05,'ve']]);u.box(.3-u.L/2,3.9,.03,.05,.34,.05,{lay:0,col:'#2a2c2e'});u.box(.3-u.L/2,3.86,.07,.16,.05,.05,{lay:0,col:'#2a2c2e',bot:1});alb(P,Q,9.8);
    k.quad([8.8,3.69,-14.3],[8.8,3.69,-14.52],[8.8,9.8,-14.52],[8.8,9.8,-14.3],1,W);k.quadN([5.9,3.69,-14.52],[8.8,3.69,-14.52],[8.8,3.69,-14.2],[5.9,3.69,-14.2],[0,-1,0],0,'#d8d5cc');
    k.box(8.575,-.6,-14.075,.45,4.29,.45,{lay:18,col:CZ,g:.9});k.solidP([[8.35,-14.3],[8.8,-14.3],[8.8,-10.2],[8.44,-10.2],[8.44,-13.85],[8.35,-13.85]],-2,3.74);
    const x0=5.95,x1=8.42,z0=-14.3,z1=-10.2,y1=3.72,ao={ao:[.62,.62,.8,.8]};su(x0,x1,z0,z1,YZ,4,'#d8b79d');su(x0,x1,z0,z0-.5,YZ-.02,18,'#cfc3ac');
    k.quadN([x0,YZ,z0],[x0,YZ,z1],[x0,y1,z1],[x0,y1,z0],[1,0,0],1,W,ao);k.quadN([x1,YZ,z0],[x1,YZ,z1],[x1,y1,z1],[x1,y1,z0],[-1,0,0],1,W,ao);k.quadN([x0,YZ,z1],[x1,YZ,z1],[x1,y1,z1],[x0,y1,z1],[0,0,-1],1,W,ao);k.quadN([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],[0,-1,0],0,'#fffdf6',{ao:[.95,.95,.8,.8]});
    sol(x0,x1,z0-.05,z1,-3,YZ,{tag:'casa'});sol(x0-.4,x0,z0,z1,-2,y1,{cam:0});const d=k.sub(6.95,z1-.02,180,YZ);d.pane(0,0,.02,1.02,2.12,'g5');for(const s of[-1,1])d.box(s*.56,0,.03,.1,2.2,.08,{lay:6,col:'#5b3a26',g:1});d.box(0,2.12,.03,1.22,.1,.08,{lay:6,col:'#5b3a26',g:1});
    k.box(x0+.03,YZ,-11.6,.05,2.2,1.5,{lay:0,col:'#7b4b41',g:1});k.box(8.16,YZ+.40,-12.2,.44,.07,1.7,{lay:6,col:'#c68a4e',g:1,bot:1});for(const z of[-12.9,-11.5])k.box(8.16,YZ,z,.38,.4,.07,{lay:6,col:'#a86f3c'});k.lamp(7.2,3.3,-12.2,{bare:1,i:.8});
    // las dos hojas: la de la derecha, abierta hacia dentro
    for(const[x,z,g,s]of[[8.34,-14.24,180,.95],[5.98,-14.2,88,0]]){const q=k.sub(x,z,g,YZ-.02);q.box(.595,.04,0,1.19,.60,.05,{lay:0,col:GR,g:1});for(const[a,b,w,h]of[[.03,.04,.06,2.5],[1.16,.04,.06,2.5],[.595,2.48,1.19,.07],[.595,.62,1.19,.05]])q.box(a,b,0,w,h,.07,{lay:0,col:'#6c7276',g:1,bot:1});q.iron([.06,.66,0],[1.13,.66,0],[1.13,2.48,0],[.06,2.48,0],RJ.rejon,'#c3c8cb','reja');if(s)q.solid(s/2,0,s,.08,0,2.5,{no:1,cam:0})}
    k.box(7.13,3.60,-14.2,2.45,.10,.12,{lay:0,col:GR,g:1,bot:1})}
  /* ── lo que da al jardín de dentro y asoma sobre los tejados vecinos ── */
  {pa([3.9,-4.8],[0,-4.8],.3,9.05,[[.7,2.3,.76,2.9,'vi'],[.9,1.9,4.4,6.1,'vi']]);alb([3.9,-4.8],[0,-4.8],9.05);pa([3.9,-11.4],[3.9,-4.8],.3,9.2,[[2.4,3.8,.76,2.9,'vi'],[4.4,5.8,.76,2.9,'vi'],[2.6,3.6,4.4,6.1,'vi'],[4.6,5.6,4.4,6.1,'vi']]);alb([3.9,-11.4],[3.9,-4.8],9.2);
    pa([5.9,-11.4],[3.9,-11.4],6,9.2);alb([5.9,-11.4],[3.9,-11.4],9.2);pa([5.9,-14.3],[5.9,-11.4],6,9.8);alb([5.9,-14.5],[5.9,-11.4],9.8);k.quad([6.26,9.2,-11.4],[5.9,9.2,-11.4],[5.9,9.86,-11.4],[6.26,9.86,-11.4],1,W);k.quad([5.9,9.2,-11.4],[6.26,9.2,-11.4],[6.26,9.86,-11.4],[5.9,9.86,-11.4],1,W)}
  /* ── azotea: patio alto con su adelfa, terraza, orilla y piscina ── */
  su(.36,2.9,-.36,-4.44,YP,8,TE);su(2.9,8.44,-.36,-3.56,YT,8,TE,{u0:3});su(3.36,8.44,-3.56,-4.8,YT,8,TE,{u0:3.46,v0:3.2});k.quad([2.9,YP,-3.56],[2.9,YP,-.36],[2.9,YT,-.36],[2.9,YT,-3.56],1,W);k.quad([3.36,6.4,-3.56],[2.9,6.4,-3.56],[2.9,YT,-3.56],[3.36,YT,-3.56],1,W);k.box(2.95,YT,-1.97,.12,.34,3.2,{lay:0,col:BA,g:1});
  // del patio alto a la terraza: rellano y tramo pegado a la pared del jardín
  k.stair(.84,-2.0,.94,1.55,YP,YP+1.05,{ry:180,n:6,lay:8,col:TE,sl:1,sc2:W,cam:0});k.box(.84,YP,-4.0,.94,1.05,.9,{col:W,tl:8,tc:TE});sol(.36,1.31,-3.55,-4.44,YP,YP+1.05,{cam:0});k.stair(1.3,-4.0,.88,2.06,YP+1.05,YT,{ry:-90,n:8,lay:8,col:TE,sl:1,sc2:W,cam:0});
  // salida acristalada, con su vierteaguas de vidrio
  {const q=k.sub(2.25,-1.95,90,YP);q.pane(0,0,.02,2.0,2.1,'g4');q.box(0,2.1,-.02,2.1,.08,.1,{lay:0,col:'#4b4f53',g:1,bot:1});k.quadN([2.2,YP+2.15,-.9],[2.2,YP+2.15,-3.0],[2.95,YT+.36,-3.0],[2.95,YT+.36,-.9],[-.7,.7,0],0,'#7f9fb4');for(const s of[-.9,-3.0])k.quadN([2.25,YP,s],[2.9,YP,s],[2.9,YT+.3,s],[2.25,YP+2.15,s],[0,0,s<-1?-1:1],1,W);sol(2.2,2.9,-3.0,-.9,YP,YT+.3,{cam:0})}
  // dos peldaños hasta la orilla y la fila de ocho lucernas
  k.stair(5.02,-4.42,2.2,.38,YT,YD,{ry:180,n:2,lay:8,col:TE,sl:1,sc2:W,cam:0});su(3.9,6.05,-4.8,-11.4,YD,8,TE,{u0:5});
  {const n=8,z0=-5.0,z1=-11.2,d=(z1-z0)/n;k.quadN([5.0,YD+.04,z0],[5.0,YD+.04,z1],[4.12,9.12,z1],[4.12,9.12,z0],[.6,.8,0],0,'#f6f5f0');for(let i=0;i<n;i++){const a=z0+d*(i+.10),b=z0+d*(i+.90),t=(s,z)=>[lerp(5.0,4.12,s)+.012,lerp(YD+.04,9.12,s)+.014,z];k.paneQ(t(.1,a),t(.1,b),t(.9,b),t(.9,a),'g0',{col:'#8ea6c4',id:5})}for(const z of[z0,z1])k.quadN([5.0,YD,z],[4.1,YD,z],[4.1,9.12,z],[5.0,YD+.04,z],[0,0,z===z0?1:-1],1,W);k.box(4.0,YD,(z0+z1)/2,.2,.9,z0-z1+.4,{col:W,g:1});k.solidP(R(3.9,5.0,-4.8,-11.4),YD,9.15,{cam:0})}
  // la piscina: vaso de gresite, borde de piedra y agua azul
  {const{x0,x1,z0,z1,y,f}=PCI,CE='#86cfe8',PB='#f4ecd9',p=(a,b,n)=>k.quadN([a[0],f,a[1]],[b[0],f,b[1]],[b[0],YD,b[1]],[a[0],YD,a[1]],n,0,CE);p([x0,z0],[x0,z1],[1,0,0]);p([x1,z0],[x1,z1],[-1,0,0]);p([x0,z1],[x1,z1],[0,0,1]);p([x0,z0],[x1,z0],[0,0,-1]);
    for(let i=0;i<7;i++)for(let j=0;j<2;j++){const a=lerp(x0,x1,j/2),b=lerp(x0,x1,(j+1)/2),c0=lerp(z0,z1,i/7),c1=lerp(z0,z1,(i+1)/7),C=j?'#2a97e4':'#43b0ee';k.iron([a,y,c0],[b,y,c0],[b,y,c1],[a,y,c1],[0,0,1,1],C,'agu')}
    k.box(x0-.06,YD-.1,(z0+z1)/2,.24,.14,z0-z1+.2,{lay:18,col:PB,g:1});k.box((x0+x1)/2,YD-.1,z0+.1,x1-x0,.14,.24,{lay:18,col:PB,g:1});k.box((x0+x1)/2,YD-.1,z1-.02,x1-x0,.14,.12,{lay:18,col:PB,g:1});
    // pared y canal entre la terraza y la piscina; peldaños de obra dentro del agua
    k.quad([6.1,YT,-4.8],[8.44,YT,-4.8],[8.44,YD+.04,-4.8],[6.1,YD+.04,-4.8],1,W);k.box(7.27,YT,-4.88,2.34,YD-YT+.04,.16,{col:W,g:1});su(6.1,8.44,-4.96,-5.2,YD-.16,17,'#8d8f92');
    sol(3.9,6.15,-4.8,-10.2,-3,YD,{tag:'casa'});sol(3.9,5.95,-10.2,-11.4,-3,YD,{tag:'casa'});sol(5.95,6.15,-10.2,-11.4,3.74,YD);sol(6.1,8.8,-4.8,-5.3,-3,YD,{cam:0});sol(6.15,8.8,-4.8,-10.2,-3,f,{tag:'casa'});sol(5.95,8.8,-10.2,-14.3,3.74,f,{tag:'casa'});sol(6.1,8.8,-14.05,-14.52,3.74,9.8);[.51,.26].forEach((h,i)=>sol(x0,x1,z0,z0-.42*(i+1),f,f+h,{cam:0}));
    sol(5.9,6.15,-11.4,-14.5,3.74,9.8,{cam:0});sol(3.9,6.15,-11.2,-11.4,YD,9.25,{cam:0})}
  // macizos y pretiles
  sol(0,2.9,0,-4.8,-3,YP,{tag:'casa'});sol(2.9,8.8,0,-3.56,-3,YT,{tag:'casa'});sol(3.36,8.8,-3.56,-4.8,-3,YT,{tag:'casa'});sol(2.9,3.36,-3.56,-4.8,-3,YP,{tag:'casa'});for(const q of[[0,8.8,0,-.36,9.1],[0,.36,-.36,-4.8,9.1],[0,3.9,-4.44,-4.8,9.1],[8.44,8.8,-.36,-3.9,9.1],[8.44,8.8,-3.9,-9,9.5],[8.44,8.8,-9,-14.3,9.85]])sol(...q.slice(0,4),YP-.1,q[4],{cam:0});
  /* ── lo que hay arriba: hamacas, sombrilla, macetas y un flotador ── */
  {const q=k.sub(0,0,0,YT);q.h=()=>0;q.sombrilla(7.25,-1.35,2.1,'#f7f4ea',12);for(const[x,z,g,c]of[[6.45,-2.35,8,'#3fa9c9'],[7.72,-2.45,-5,'#f2b134']]){const t=q.sub(x,z,g);t.box(0,.26,0,.62,.06,1.3,{lay:6,col:'#e9dcc2',g:1,bot:1});t.box(0,.32,0,.56,.07,1.26,{lay:0,col:c,g:1});t.quadN([-.3,.34,-.62],[.3,.34,-.62],[.3,.82,-1.1],[-.3,.82,-1.1],[0,.7,.7],0,c);t.quadN([-.3,.32,-.64],[.3,.32,-.64],[.3,.80,-1.12],[-.3,.80,-1.12],[0,-.7,-.7],0,'#e9dcc2');for(const a of[-.26,.26])for(const b of[-.55,.55])t.box(a,0,b,.05,.26,.05,{lay:6,col:'#b98d5e'});t.solid(0,-.1,.64,1.5,0,.4,{cam:0})}
    const ma=(x,z,Y,s,t,r=.2)=>{k.cyl(x,Y,z,r*.72,r,.36,10,{lay:4,col:'#c9764c'});const p=k.W(x,z);VEG.list.push([VK.indexOf(t),p[0],k.y+Y+.3,p[1],s,h2(Math.round(x*9),Math.round(z*9),3)*TAU,1,.5])};ma(8.05,-.75,YT,.72,'mata',.26);ma(3.3,-.75,YT,.9,'rosal');ma(8.1,-4.35,YT,.9,'rosal');ma(5.55,-11.1,YD,.66,'mata',.24);
    for(const[x,z,s,g]of[[1.0,-.86,.42,.4],[.66,-1.32,.34,2.2]]){const p=k.W(x,z);k.cyl(x,YP,z,.24,.32,.46,10,{lay:4,col:'#c9764c'});VEG.list.push([VK.indexOf('bignonia'),p[0],k.y+YP+.25,p[1],s,g,1,.5])}
    const f=k.sub(7.35,-9.4,20,PCI.y);for(let i=0;i<16;i++){const a=i/16*TAU,b=(i+1)/16*TAU,P=(t,u)=>{const r=.40+.13*Math.cos(u);return[Math.cos(t)*r,.05+.13*Math.sin(u),Math.sin(t)*r]};for(let j=0;j<8;j++){const u=j/8*TAU,v=(j+1)/8*TAU,m=(a+b)/2,w=(u+v)/2;f.quadN(P(a,u),P(b,u),P(b,v),P(a,v),[Math.cos(m)*Math.cos(w),Math.sin(w),Math.sin(m)*Math.cos(w)],0,(i>>1)&1?'#f4f1ea':'#e5463c')}}}
  /* ── jardín de dentro ── */
  {const Y=.76;su(.02,3.9,-4.8,-6.1,Y,8,'#e7d8bd');su(.02,3.9,-6.1,-10,Y-.02,10,'#b7d98f');sol(0,3.9,-4.8,-10.1,-3,Y);for(const[t,x,z,s]of[['naranjo',1.5,-7.9,.86],['mata',3.2,-9,.8],['rosal',.6,-6.6,1],['rosal',.6,-9.2,1],['lirio',2.9,-6.7,1]]){const p=k.W(x,z);VEG.list.push([VK.indexOf(t),p[0],k.y+Y,p[1],s,h2(Math.round(x*9),Math.round(z*9),3)*TAU,1,.5])}
    const q=k.sub(0,0,0,Y);q.h=()=>0;q.mesa(2.7,-5.55,20,3)}
  if(abierta())azotea(k)}
/* cómo se llama el sitio en el que estás, en la plaza, en el callejón y en la azotea */
const sitioPlaza=p=>{if(p.era!==1||p.mode==='glide')return'';const[x,z]=pzL(p.x+OX,p.z+OZ);if(x<-5||x>54||z<-25||z>24)return'';const en=P=>inPoly(x,z,P);return en(PZC.blanco)&&p.y>hAt(p.x,p.z)+3?'La casa de la piscina':en([[8.8,-.5],[11.8,-.5],[11.7,-14.4],[11.3,-17.5],[8.7,-24],[4.2,-24],[5.9,-14.4],[8.8,-14.4]])?'El callejón':enPlaza(p.x,p.z)?PZS[0][1]:''};
/* donde se puede entrar en las casas, a esta se sube por la puerta del zaguán; solo el zaguán cuenta como dentro: en la azotea se vuela */
function azotea(k){const{y:YT,d:YD,p:YP,z:YZ}=AZO,A=PCI,C=new Casa('azotea',1,'La casa de la piscina',k,[[5.95,8.44,-14.3,-10.2,YZ,3.7]],{lejos:60,sub:'Plaza de María Auxiliadora',puerta:[7.2,-15.9,0,1]}),va=(x,z,y,dx,dz)=>()=>{const p=k.W(x,z);CASAS.pasa(p[0],p[1],k.y+y+.03,C.rumbo(dx,dz));return'nada'},baja=va(7.2,-15.5,YZ,.3,-1);
  C.cosa(6.95,YZ,-10.5,'La puerta','',{lab:'Subir a la azotea',fijo:1,r:1.900,alto:2.400,f:va(4.75,-3.35,YT,2.6,-5.4)});
  C.cosa(3.45,YT,-4.0,'La escalera','',{lab:'Bajar al callejón',fijo:1,r:1.050,alto:1.900,f:baja});C.cosa(1.850,YP,-2.650,'La cristalera','',{lab:'Bajar al callejón',fijo:1,r:1.050,alto:1.700,f:baja});C.cosa(3.300,.76,-7.400,'La cristalera','',{lab:'Salir al callejón',fijo:1,r:1.500,alto:1.900,f:baja});
  C.cosa(5.900,YD,-9.300,'La piscina','Está en la azotea, a unos ocho metros de la calle. Desde la plaza nadie diría que está aquí.',{lab:'Darse un chapuzón',r:1.600,alto:1.200,f:()=>{const p=k.W(7.300,-9.900);AU.sfx('jump');placeSafe(p[0],p[1],k.y+YD+.9);PL.on=false;PL.vy=3.2}});
  C.cosa(6.500,YT,-.800,'Las vistas','Detrás de los pinos de la plaza empieza el Tajo y, al fondo, la serranía.',{r:1.600,f:()=>{const a=k.W(9.1,-12.4),b=k.W(9.9,0);AU.sfx('tick');CASAS.asoma(a[0],k.y+12.5,a[1],b[0],k.y+8.7,b[1],62,5.500)}});
  C.cosa(1.500,YP,-.900,'La ventana sin cristal','Solo tiene reja. Detrás no hay un cuarto, sino un patio con una adelfa, y desde la plaza se ve el cielo a través.',{r:1.350,alto:1.700});
  C.cosa(5.350,YD,-6.300,'Las lucernas','Ocho ventanas tumbadas que meten la luz del día en la casa.',{r:1.300,alto:1.200});
  // al meterse en el agua: salpica, frena y deja ondas
  const M=new THREE.MeshBasicMaterial({color:'#e8fbff',transparent:true,opacity:.5,depthWrite:false}),g=new THREE.RingGeometry(.86,1,26);g.rotateX(-Math.PI/2);const O=[0,1,2].map(()=>{const o=new THREE.Mesh(g,M.clone());o.visible=false;o.userData.no=1;(C.piezas=C.piezas||[]).push(o);return o});let den=0;
  C.mueve.push(dt=>{const p=PL,[x,z]=C.L(p.x,p.z),h=p.y-k.y,d=p.mode==='pie'&&x>A.x0&&x<A.x1&&z<A.z0&&z>A.z1&&h<A.y-.12?1:0;if(d&&!den){AU.sfx('splash');if(typeof estallido==='function')estallido(p.x,k.y+A.y+.1,p.z,['#8fdcf5','#ffffff','#4bb4ea'],22,4,.14,2)}den=d;if(d){const f=Math.exp(-dt*3.5);p.vx*=f;p.vz*=f}O.forEach((o,i)=>{o.visible=!!d;if(!d)return;const t=(UN.uT.value*.55+i/3)%1,r=.35+t*.95;o.position.set(p.x,k.y+A.y+.015+i*.002,p.z);o.scale.set(r,1,r);o.material.opacity=.5*(1-t)})})}
/* tapia vieja de cal, con manchas de humedad en la propia pintura: a–b por el pie, yt la altura de la albardilla */
function tapiaVieja(k,a,b,yt,o={}){const L=dist2(...a,...b),q=k.sub((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(b[1]-a[1],b[0]-a[0])*57.29578),B=q.b(),d=.34,n=Math.max(3,Math.round(L/.42)),s=LSCALE[1],lo=rgb('#a99c84'),cr=rgb('#f3e5c8'),oc=rgb('#dcb878'),gr=rgb('#e2d3b2'),mz=(p,r,t)=>p.map((v,i)=>lerp(v,r[i],t));
  for(const c of[-1,1]){const id=[];for(let i=0;i<=n;i++){const x=lerp(-L/2,L/2,i/n),p=q.W(x,0),g=hAt(p[0],p[1])-q.y,r=j=>h2(Math.round(p[0]*5),Math.round(p[1]*5),j+c);[[g-.6,mz(lo,cr,.1)],[g+.10+r(1)*.25,mz(lo,cr,.25+r(2)*.4)],[g+.55+r(3)*.5,mz(gr,cr,r(4))],[lerp(g,yt,.55),cr],[yt-.75+r(5)*.3,mz(cr,oc,r(6)*r(6)*.55)],[yt,mz(cr,oc,.15+r(7)*.6)]].forEach(([y,C],j)=>{id.push(q._v(B,[x,y,c*d/2],[0,0,c],c*x/s,y/s,1,C))})}
    for(let i=0;i<n;i++)for(let j=0;j<5;j++){const u=id[i*6+j],v=id[i*6+j+1],w=id[i*6+6+j],z=id[i*6+7+j];c>0?B.i.push(u,w,z,u,z,v):B.i.push(w,u,v,w,v,z)}}
  q.box(0,yt,0,L+.05,.13,d+.16,{lay:4,col:'#cfae95',g:1,bot:1});for(const c of[-1,1])q.quadN([-L/2,yt+.13,c*(d/2+.10)],[L/2,yt+.13,c*(d/2+.10)],[L/2,yt+.30,0],[-L/2,yt+.30,0],[0,1,c*.6],5,o.tj||'#cbb9a6',{sc:.7});for(const x of[-L/2,L/2]){const p=q.W(x,0);q.quadN([x,yt-.9,-d/2],[x,yt-.9,d/2],[x,yt,d/2],[x,yt,-d/2],[Math.sign(x),0,0],1,'#ecdcbc')}
  q.solid(0,0,L,d,Math.min(k.h(...a),k.h(...b))-1.5,yt+.2);return q}
/* mata de hierba baja, de las que salen entre los cantos */
function hierba(k,x,z,w,d,g){const q=k.sub(x,z,g),n=Math.round(10+w*26);for(let i=0;i<n;i++){const r=j=>h2(i*3+j,Math.round((x+20)*13),Math.round((z+60)*7)),a=(r(1)-.5)*w,b=(r(2)-.5)*d,t=r(3)*TAU,h=.035+r(4)*.055,u=Math.cos(t)*.022,v=Math.sin(t)*.022,y=q.h(a,b)-.01,c=['#6f8a3c','#86a04a','#5b7733'][i%3],A=[a-u,y,b-v],B=[a+u,y,b+v],C=[a+v*1.6,y+h,b-u*1.6];q.tri(A,B,C,0,c);q.tri(B,A,C,0,c)}}
/* farol de forja grande, de los de brazo */
function farolon(q,y,s=1.45){q.iron([0,y,.02],[0,y,.02+.60*s],[0,y+.72*s,.02+.60*s],[0,y+.72*s,.02],[.51,.13,.89,.5]);const p=q.W(0,.43*s);GLOWS.push([p[0],q.y+y+.40*s,p[1],q.era]);LAMPS.push([p[0],q.y+y+.3*s,p[1],q.era,1])}
function callejon(k,G){
  // tapia del colegio: cuatro lienzos, más baja junto a la plaza, y pilar de arenisca en la esquina
  const T=TAPIA,al=[3.25,3.15,3.05];for(let i=0;i<3;i++)tapiaVieja(k,T[i],T[i+1],Math.max(G(...T[i]),G(...T[i+1]))+al[i]);
  {const x=11.72,z=-1.22,y=G(x,z);k.box(x,y-.8,z,.74,5.1,.74,{lay:2,col:'#d6c3a4',g:.75,sc:.8});k.box(x,y+4.3,z,.94,.16,.94,{lay:18,col:'#b99a6b',g:1,bot:1});k.pyr(x,y+4.46,z,.9,.9,.42,{lay:18,col:'#8d7a5f'});k.solid(x,z,.74,.74,y-1,y+4.5);k.box(x-.1,y+1.9,z+.40,.30,.44,.10,{lay:0,col:'#b9bcbb',g:1});k.box(x-.1,y+2.3,z+.38,.035,1.7,.035,{lay:0,col:'#2b2c2e'})}
  // más arriba, tapia blanca con la enredadera de trompetas rosas
  k.muro(...T[3],...T[4],3.1,{col:'#fbf9f2',zoc:.5});{const a=T[3],b=T[4],L=dist2(...a,...b),nx=(b[1]-a[1])/L,nz=-(b[0]-a[0])/L,m=-Math.atan2(b[1]-a[1],b[0]-a[0])-k.a;for(const[t,d,s]of[[.06,.5,.84],[.27,.55,1.0],[.48,.55,1.08],[.69,.55,1.02],[.90,.5,.94],[1.1,.5,.9]])k.planta('bignonia',lerp(a[0],b[0],t)+nx*d,lerp(a[1],b[1],t)+nz*d,s,m+(s>1?Math.PI:0));for(const[t,d,p,s]of[[.02,.6,'rosal',.9],[.20,.95,'mata',.42],[.38,1.0,'rosal',1],[.60,1.0,'mata',.46],[.80,.95,'rosal',.95],[1.02,.95,'mata',.42]])k.planta(p,lerp(a[0],b[0],t)+nx*d,lerp(a[1],b[1],t)+nz*d,s)}
  for(const z of[-4.4,-12.6]){const x=11.55-.19,q=k.sub(x,z,90,G(x,z));farolon(q,2.25)}
  // rótulo de la calle, bordillo de la entrada y señal de la esquina
  {const z=-2.55,q=k.sub(11.58-.19,z,90,G(11.4,z));q.rotulo(0,2.15,.02,.56,.38,'holg')}k.bordillo(8.95,-.35,11.3,-.85,{h:.09,w:.26});
  if(abierta()){const q=k.sub(-.5,.55,-10,G(-.5,.55)); // en los karts, el circuito pasa justo por aquí
    q.cyl(0,-.1,0,.032,.032,2.75,7,{lay:0,col:'#1f2124'});q.rotulo(0,2.0,.045,.40,.70,'vado');q.iron([.20,2.0,.03],[-.20,2.0,.03],[-.20,2.70,.03],[.20,2.70,.03],[RJ.vado[0]+.05,RJ.vado[1]+.01,RJ.vado[0]+.052,RJ.vado[1]+.012],'#8b8f92','reja');q.solid(0,0,.14,.14,0,2.7,{no:1,cam:0})}
  // matas de hierba entre los cantos, y una naranja caída
  for(const[x,z,w,d,g]of[[11.2,-5.6,.9,.10,89],[11.2,-10.2,1.1,.10,90],[9.1,-.75,.5,.12,-10],[9.5,-14.9,.55,.16,20],[11.1,-15.9,.5,.16,85],[9.0,-16.9,.7,.16,-15],[8.4,-18.3,.5,.18,70],[6.1,-17.4,1.1,.12,80],[5.6,-19.6,.9,.12,80],[9.6,-19.1,.45,.26,10]])hierba(k,x,z,w,d,g);
  {const x=7.7,z=-17.4,y=G(x,z);k.dome(x,y+.05,z,.055,.055,9,{lay:0,col:'#ee7d1a'});k.cyl(x,y-.01,z,.03,.055,.06,9,{lay:0,col:'#d9690f',cap:0})}
  /* ── la casa de la reja saliente, a continuación del portón ── */
  const BL='#fdfcf8',gm=P=>P.reduce((a,p)=>Math.min(a,G(p[0],p[1])),9),casa=(P,y,h,no)=>{k.prisma(P,gm(P)-1.2,y+h,{nt:1,no,col:BL,g:.95});k.solidP(P,gm(P)-3,y+h+.5,{tag:'casa'})};
  {const V=PZC.vecina,y=G(6.2,-16.5),H=7.35;casa(V,y,H,[1,2]);const per='#a4553f',f=k.fach(V[1],V[2],y,H,[{x:1.62,y:.02,w:.95,h:.62,k:'sot',r:'plana'},{x:1.5,y:1.95,w:.72,h:1.55,k:'ven',r:'vuelo',jy:1.72,jw:1.02,jh:1.98,jd:.30},{x:1.5,y:4.5,w:.86,h:2.05,k:'bal',r:'vuelo',jy:4.2,jw:1.2,jh:2.65,jd:.36},{x:3.75,y:-.02,w:.6,h:.34,k:'sot',r:'plana'},{x:4.95,y:1.5,w:1.5,h:1.5,r:'plana'},{x:4.95,y:4.75,w:1.35,h:1.4}],{col:BL}),X=x=>x-f.L/2;
    for(const[x,Y,w,h]of[[4.95,1.5,1.5,1.5],[4.95,4.75,1.35,1.4]]){for(let i=0;i<12;i++)f.box(X(x),Y+h*i/12,-.17,w,h/12-.012,.05,{lay:0,col:per,g:.8});f.box(X(x),Y-.09,.03,w+.2,.09,.28,{lay:4,col:'#dcbca4',g:1,bot:1})}f.maceta(X(1.5),1.74,.2,.8);for(const[Y,w,d]of[[1.66,1.1,.36],[4.14,1.28,.42]])f.box(X(1.5),Y,d/2,w,.07,d,{lay:4,col:'#dcbca4',g:1,bot:1});
    f.cyl(X(2.72),-.4,.08,.055,.055,H+.3,7,{lay:0,col:'#1d2023',cap:0});f.box(X(3.66),H-.10,.52,f.L,.13,.13,{lay:0,col:'#1f2225',g:1,bot:1});f.rotulo(X(.52),2.5,.03,.56,.38,'moct');f.box(X(.14),1.25,.03,.10,.20,.05,{lay:0,col:'#4c5054'});
    k.facade(...V[2],...V[3],y+.15,[['a2','a6','a2','a6'],['b2','b5','b2','b2']],{col:BL,hs:[3.6,3.4]});k.tejado(V,y+H,.36,{no:[0,5,6],col:'#eee0d4'})}
  {const P=PZC.tras,y=G(0,-10.5),H=6.2;casa(P,y,H,[0]);k.fach(P[0],P[1],y,H,[{x:9.3,y:1,w:.9,h:1.3},{x:11,y:1,w:.9,h:1.3},{x:10.1,y:3.9,w:.95,h:1.4}],{col:BL,b:1});k.tejado(P,y+H,.36,{no:[1,2,3],col:'#eee0d4'})}
}
