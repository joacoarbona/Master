/* ───────── el caserío: 3.061 casas de hoy y 928 de entonces, sacadas del plano ───────── */
const b64=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
const WALLS=['#fdfbf5','#fbf8ef','#fdfcf8','#f8f3e6','#fbf6e8'],WCOL=['#f3dfb4','#e9c98d','#f3e7cf','#f0d5c3','#e8d9c0','#f6ecd8'];
const WPAST=['#f3ebda','#ece0c6','#f6efe0','#dfcba6','#e9dcc2'];
const HOUSES=[[],[],[]];
function decodeParcels(D){const V=b64(D.v,Int16Array),M=b64(D.m,Uint8Array),E=b64(D.e,Uint8Array),o=[];let k=0;for(let i=0;i<D.n;i++){const n=M[i*4],p=[],e=[];for(let j=0;j<n;j++,k++){p.push([V[k*2]/10,V[k*2+1]/10]);e.push(E[k])}o.push({p,e,z:M[i*4+1],f:M[i*4+2],l:M[i*4+3]})}return o}
function buildHouse(h,i,era){const{p,e}=h,n=p.length,r=RNG(i*7919+era*131),past=era===2;let cx=0,cz=0;for(const q of p){cx+=q[0];cz+=q[1]}cx/=n;cz/=n;
  const B=buf(era,'fac',cx,cz),K=buf(era,'kit',cx,cz),I=buf(era,'iron',cx,cz);
  // fachada principal: el lado a calle más largo
  let main=-1,ml=0,lm=0,la=0;for(let j=0;j<n;j++){const a=p[j],b=p[(j+1)%n],L=dist2(a[0],a[1],b[0],b[1]);if(L>la){la=L;lm=j}if(e[j]===1&&L>ml){ml=L;main=j}}const streetless=main<0;if(streetless)main=lm;
  const a=p[main],b=p[(main+1)%n],L=dist2(a[0],a[1],b[0],b[1])||1,dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,ix=dz,iz=-dx; // hacia dentro
  let gmin=1e9,gmax=-1e9;for(const q of p){const g=hAt(q[0],q[1]);gmin=Math.min(gmin,g);gmax=Math.max(gmax,g)}
  const g0=Math.max(hAt(a[0]-ix*.6,a[1]-iz*.6),hAt(b[0]-ix*.6,b[1]-iz*.6)),base=clamp(g0,gmin,gmax)+.04;
  const modern=!past&&h.z===2,shopSt=!past&&h.z===1&&cx>-330&&cx<-40,F=h.f,H1=past?2.9:modern?3.3:3.4,HF=past?2.6:3.0,eave=base+H1+(F-1)*HF;
  const wc=rgb(past?WPAST[r()*5|0]:(r()<(modern?.45:h.z===1?.32:.16)?WCOL[r()*6|0]:WALLS[r()*5|0])),id=i%997;
  // cubierta
  let T=0;for(const q of p)T=Math.max(T,(q[0]-a[0])*ix+(q[1]-a[1])*iz);
  const flat=r()<(past?.26:modern?.5:.2)||T>19||T<2.6,sl=past?.36:.42,rt=T/2,dep=q=>(q[0]-a[0])*ix+(q[1]-a[1])*iz,ry=t=>eave+sl*Math.max(0,Math.min(t,T-t));
  const par=flat?.95:0,put=(B,x,y,z,nx,ny,nz,u,v,l,k,d)=>B.v(x,y,z,nx,ny,nz,u,v,l,wc[0]*k,wc[1]*k,wc[2]*k,d);
  const doorBay=r();let pots=r()<.4;
  for(let j=0;j<n;j++){const A=p[j],C=p[(j+1)%n],l=dist2(A[0],A[1],C[0],C[1]);if(l<.05)continue;const ex=(C[0]-A[0])/l,ez=(C[1]-A[1])/l,nx=-ez,nz=ex,f=e[j];
    const lowA=Math.min(hAt(A[0],A[1]),hAt(A[0]+nx,A[1]+nz)),lowC=Math.min(hAt(C[0],C[1]),hAt(C[0]+nx,C[1]+nz)),low=Math.min(lowA,lowC)-.7;
    const wq=(x0,x1,y0,y1,k0,k1,lay=1)=>{const s=LSCALE[lay],P=t=>[A[0]+ex*t,A[1]+ez*t],a=P(x0),b=P(x1);const q=put(K,a[0],y0,a[1],nx,0,nz,x0/s,y0/s,lay,k0,0);put(K,b[0],y0,b[1],nx,0,nz,x1/s,y0/s,lay,k0,0);put(K,b[0],y1,b[1],nx,0,nz,x1/s,y1/s,lay,k1,0);put(K,a[0],y1,a[1],nx,0,nz,x0/s,y1/s,lay,k1,0);K.i.push(q,q+1,q+2,q,q+2,q+3)};
    const front=f===1||(f===2&&!streetless&&r()<.75)||(streetless&&j===main);
    if(!front||l<2){wq(0,l,low,eave+par,.8,1)}
    else{ // vanos de ~3 m
      if(low<base-.02)wq(0,l,low,base,.62,.78);
      const nb=Math.max(1,Math.round(l/3)),bw=l/nb,isM=j===main,db=Math.min(nb-1,Math.floor(doorBay*nb)),balc=r();
      for(let q=0;q<nb;q++){for(let s=0;s<F;s++){const y0=s?base+H1+(s-1)*HF:base,y1=s?y0+HF:base+H1,h1=h2(i*13+j,q*7+s,era);let c;
          if(past){if(!s)c=isM&&q===db?(h1<.4?'d0':'d1'):h1<.24?'d2':h1<.36?'d6':h1<.5?'d7':'d3';else c=h1<.2?'d4':h1<.32&&f===1?'d5':h1<.62?'d2':h1<.72?'d7':'d3'}
          else if(modern){if(!s)c=isM&&q===db?'c4':f===1&&h1<.16?'c3':h1<.28&&f===1?'c5':h1<.75?'c0':'a6';else c=balc<.45?(q%2?'c1':'c0'):h1<.4?'c0':h1<.7?'c2':h1<.85?'c1':'b5'}
          else{if(!s)c=isM&&q===db?(h1<.62?'a0':h1<.86?'a1':'a7'):shopSt&&f===1&&h1<.42?(h1<.2?'a4':h1<.32?'c3':'c5'):h1<.42?'a2':h1<.66?'a3':h1<.72?'a5':'a6';else c=f===2?(h1<.4?'b2':h1<.6?'b4':'b5'):h1<.24?'b0':h1<.44?'b1':h1<.5?'b6':h1<.66?'b2':h1<.78?'b3':h1<.84?'b7':h1<.9?'b4':'b5'}
          const lay=FAC[c],x0=q*bw,x1=x0+bw,ax=A[0]+ex*x0,az=A[1]+ez*x0,bx=A[0]+ex*x1,bz=A[1]+ez*x1,k0=s?1:.8,k1=s===F-1&&!flat?.86:1,di=id*31+q*7+s*3+j;
          const o=put(B,ax,y0,az,nx,0,nz,0,0,lay,k0,di);put(B,bx,y0,bz,nx,0,nz,1,0,lay,k0,di);put(B,bx,y1,bz,nx,0,nz,1,1,lay,k1,di);put(B,ax,y1,az,nx,0,nz,0,1,lay,k1,di);B.i.push(o,o+1,o+2,o,o+2,o+3);
          if(f===1){const mx=(ax+bx)/2,mz=(az+bz)/2;
            const box=(w,d,y,hh,cc,ly)=>{const s2=LSCALE[ly],hx=ex*w/2,hz=ez*w/2,ox=nx*d,oz=nz*d,Q=(P,N,uv)=>{const t=K.v(P[0][0],P[0][1],P[0][2],N[0],N[1],N[2],uv[0],uv[1],ly,cc[0],cc[1],cc[2]);K.v(P[1][0],P[1][1],P[1][2],N[0],N[1],N[2],uv[2],uv[1],ly,cc[0],cc[1],cc[2]);K.v(P[2][0],P[2][1],P[2][2],N[0],N[1],N[2],uv[2],uv[3],ly,cc[0],cc[1],cc[2]);K.v(P[3][0],P[3][1],P[3][2],N[0],N[1],N[2],uv[0],uv[3],ly,cc[0],cc[1],cc[2]);K.i.push(t,t+1,t+2,t,t+2,t+3)};
              const a0=[mx-hx,y,mz-hz],b0=[mx+hx,y,mz+hz],a1=[a0[0]+ox,y,a0[2]+oz],b1=[b0[0]+ox,y,b0[2]+oz],u=t=>[t[0],y+hh,t[2]];Q([a1,b1,u(b1),u(a1)],[nx,0,nz],[0,0,w/s2,hh/s2]);Q([u(a1),u(b1),u(b0),u(a0)],[0,1,0],[0,0,w/s2,d/s2]);Q([a0,b0,b1,a1],[0,-1,0],[0,0,w/s2,d/s2]);Q([a0,a1,u(a1),u(a0)],[-ex,0,-ez],[0,0,d/s2,hh/s2]);Q([b1,b0,u(b0),u(b1)],[ex,0,ez],[0,0,d/s2,hh/s2])};
            const ir=(P,N,R,cc=[1,1,1])=>{const t=I.v(P[0][0],P[0][1],P[0][2],N[0],N[1],N[2],R[0],R[1],0,...cc);I.v(P[1][0],P[1][1],P[1][2],N[0],N[1],N[2],R[2],R[1],0,...cc);I.v(P[2][0],P[2][1],P[2][2],N[0],N[1],N[2],R[2],R[3],0,...cc);I.v(P[3][0],P[3][1],P[3][2],N[0],N[1],N[2],R[0],R[3],0,...cc);I.i.push(t,t+1,t+2,t,t+2,t+3)};
            const cage=(w,d,y,hh,R)=>{const hx=ex*w/2,hz=ez*w/2,a0=[mx-hx,y,mz-hz],b0=[mx+hx,y,mz+hz],a1=[a0[0]+nx*d,y,a0[2]+nz*d],b1=[b0[0]+nx*d,y,b0[2]+nz*d],u=t=>[t[0],y+hh,t[2]],su=R[0]+(R[2]-R[0])*Math.min(1,d/w);ir([a1,b1,u(b1),u(a1)],[nx,0,nz],R);ir([a0,a1,u(a1),u(a0)],[-ex,0,-ez],[R[0],R[1],su,R[3]]);ir([b1,b0,u(b0),u(b1)],[ex,0,ez],[R[0],R[1],su,R[3]])};
            if(!past&&s&&(c==='b0'||c==='b1'||c==='b6'||c==='c1')){const w=c==='c1'?2.5:1.75;box(w,.62,y0-.1,.13,c==='b6'?[.78,.68,.5]:[.86,.84,.8],0);cage(w,.6,y0+.03,1.02,[.005,.51,.495,.99]);if(h1*97%1<.45||pots){const hx=ex*w*.46,hz=ez*w*.46,d=.52;ir([[mx-hx+nx*d,y0+.05,mz-hz+nz*d],[mx+hx+nx*d,y0+.05,mz+hz+nz*d],[mx+hx+nx*d,y0+.92,mz+hz+nz*d],[mx-hx+nx*d,y0+.92,mz-hz+nz*d]],[nx,.3,nz],[.01,.01,.49,.45])}}
            else if(!past&&!s&&(c==='a2')){cage(1.35,.24,y0+.7,1.85,[.505,.505,.995,.995]);box(1.5,.3,y0+.58,.1,[.8,.77,.7],0)}
            if(!s&&q===db&&isM&&h2(i,5,era)<.34){const t=bw*.5-.25,lx=mx+ex*t+nx*.05,lz=mz+ez*t+nz*.05,y=y0+2.75;if(!past){ir([[lx,y,lz],[lx+nx*.72,y,lz+nz*.72],[lx+nx*.72,y+.75,lz+nz*.72],[lx,y+.75,lz]],[ex,0,ez],[.51,.13,.89,.5]);GLOWS.push([lx+nx*.5,y+.42,lz+nz*.5,era])}else GLOWS.push([lx+nx*.12,y-.5,lz+nz*.12,era]);LAMPS.push([lx+nx*.6,y+.2,lz+nz*.6,era,.9])}}}}
      if(flat)wq(0,l,eave,eave+par,1,1)}
    // piñones y aleros
    if(!flat){const ta=dep(A),tc=dep(C),ya=ry(ta),yc=ry(tc),cr=(ta-rt)*(tc-rt)<-1e-4;const s=LSCALE[1];if(ya>eave+.03||yc>eave+.03||cr){const pts=[[A[0],eave,A[1]],[C[0],eave,C[1]]];if(yc>eave+.03)pts.push([C[0],yc,C[1]]);if(cr){const t=(rt-ta)/(tc-ta);pts.push([lerp(A[0],C[0],t),ry(rt),lerp(A[1],C[1],t)])}if(ya>eave+.03)pts.push([A[0],ya,A[1]]);let o=-1;for(const q of pts){const v=put(K,q[0],q[1],q[2],nx,0,nz,dist2(q[0],q[2],A[0],A[1])/s,q[1]/s,1,.96,0);if(o<0)o=v}for(let q=1;q<pts.length-1;q++)K.i.push(o,o+q,o+q+1)}
      if((f===1||f===2)&&Math.abs(ta-tc)<l*.5){const o=.42,yA=ya-.02,yC=yc-.02,dr=.17,tc2=past?[.62,.5,.4]:[.86,.80,.74],w=[.93,.90,.84];const v=(x,y,z,N,U,V,ly,c)=>K.v(x,y,z,N[0],N[1],N[2],U,V,ly,c[0],c[1],c[2]);const s5=LSCALE[5];
        let t=v(A[0]+nx*o,yA-dr,A[1]+nz*o,[nx*.36,.93,nz*.36],0,0,5,tc2);v(C[0]+nx*o,yC-dr,C[1]+nz*o,[nx*.36,.93,nz*.36],l/s5,0,5,tc2);v(C[0],yC+.03,C[1],[nx*.36,.93,nz*.36],l/s5,.2,5,tc2);v(A[0],yA+.03,A[1],[nx*.36,.93,nz*.36],0,.2,5,tc2);K.i.push(t,t+1,t+2,t,t+2,t+3);
        t=v(A[0]+nx*o,yA-dr-.13,A[1]+nz*o,[nx,0,nz],0,0,0,[.55,.36,.25]);v(C[0]+nx*o,yC-dr-.13,C[1]+nz*o,[nx,0,nz],1,0,0,[.55,.36,.25]);v(C[0]+nx*o,yC-dr,C[1]+nz*o,[nx,0,nz],1,.1,0,[.68,.45,.32]);v(A[0]+nx*o,yA-dr,A[1]+nz*o,[nx,0,nz],0,.1,0,[.68,.45,.32]);K.i.push(t,t+1,t+2,t,t+2,t+3);
        t=v(A[0],yA-.36,A[1],[nx*.5,-.86,nz*.5],0,0,0,w.map(q=>q*.6));v(C[0],yC-.36,C[1],[nx*.5,-.86,nz*.5],1,0,0,w.map(q=>q*.6));v(C[0]+nx*o,yC-dr-.13,C[1]+nz*o,[nx*.5,-.86,nz*.5],1,1,0,w.map(q=>q*.72));v(A[0]+nx*o,yA-dr-.13,A[1]+nz*o,[nx*.5,-.86,nz*.5],0,1,0,w.map(q=>q*.72));K.i.push(t,t+1,t+2,t,t+2,t+3)}}}
  // faldones
  const tcv=past?.62+r()*.2:.80+r()*.2,tc=past?[tcv,tcv*.86,tcv*.74]:[tcv,tcv*.97,tcv*.93],s5=LSCALE[5];
  if(flat){const sh=p.map(q=>new THREE.Vector2(q[0],q[1])),t3=THREE.ShapeUtils.triangulateShape(sh,[]),ly=past?LAY.earth:LAY.losa,s=LSCALE[ly],c=past?[.8,.72,.6]:[.80,.55,.42],o=K.n;for(const q of p)K.v(q[0],eave+.05,q[1],0,1,0,q[0]/s,q[1]/s,ly,c[0],c[1],c[2]);for(const t of t3){const A=p[t[0]],C=p[t[1]],D=p[t[2]],cc=(C[0]-A[0])*(D[1]-A[1])-(C[1]-A[1])*(D[0]-A[0])>0;cc?K.i.push(o+t[0],o+t[2],o+t[1]):K.i.push(o+t[0],o+t[1],o+t[2])}
    if(!past&&la>6&&r()<.55){const k=new Kit(era,cx,cz,Math.atan2(dz,dx)*180/Math.PI,eave,false);k.bx=cx;k.bz=cz;k.box((r()-.5)*1.5,0,(r()-.5)*1.2,2.1,2.3,2.4,{col:'#fbf8f0',tl:5,tc:'#e0c8b8'})}}
  else{for(const back of[0,1]){const P=[];for(let j=0;j<n;j++){const A=p[j],C=p[(j+1)%n],ta=dep(A),tc=dep(C),ia=back?ta>=rt:ta<=rt,ic=back?tc>=rt:tc<=rt;if(ia)P.push([A[0],A[1],ta]);if(ia!==ic){const t=(rt-ta)/(tc-ta);P.push([lerp(A[0],C[0],t),lerp(A[1],C[1],t),rt])}}if(P.length<3)continue;
      const t3=THREE.ShapeUtils.triangulateShape(P.map(q=>new THREE.Vector2(q[0],q[1])),[]),o=K.n,ny=1/Math.hypot(1,sl),nh=sl*ny*(back?1:-1);for(const q of P){const u=(q[0]-a[0])*dx+(q[1]-a[1])*dz,v=(back?T-q[2]:q[2]);K.v(q[0],eave+.03+sl*v,q[1],ix*nh,ny,iz*nh,(back?-u:u)/s5,v*1.08/s5+.2,5,tc[0],tc[1],tc[2])}
      for(const t of t3){const A=P[t[0]],C=P[t[1]],D=P[t[2]],cc=(C[0]-A[0])*(D[1]-A[1])-(C[1]-A[1])*(D[0]-A[0])>0;cc?K.i.push(o+t[0],o+t[2],o+t[1]):K.i.push(o+t[0],o+t[1],o+t[2])}}
    if(!past&&r()<.5){const t=rt*.6,u=(r()-.5)*L*.5,k=new Kit(era,cx+dx*u,cz+dz*u,Math.atan2(dz,dx)*180/Math.PI,eave+sl*rt*.4,false);k.bx=cx;k.bz=cz;k.box(0,0,0,.62,1.5,.5,{col:'#fbf8f0'});k.box(0,1.5,0,.8,.12,.68,{col:'#d9a07c',lay:0})}}
  const rh=flat?eave+.05:eave+sl*rt*.6;const s=addSolid(era,p,gmin-3,rh,{tag:'casa'});s.par=par;HOUSES[era].push({x:cx,z:cz,y:base,top:rh,dx:(a[0]+b[0])/2-ix*1.2,dz:(a[1]+b[1])/2-iz*1.2})}
