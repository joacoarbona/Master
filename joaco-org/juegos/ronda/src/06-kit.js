/* ───────── taller de cantería: piezas para levantar monumentos ───────── */
const CW='#fbf8f0',CS='#e6d2a8',CT='#c98a5e',CD='#8a6a48';
const _cc=new Map;function rgb(c){if(Array.isArray(c))return c;let v=_cc.get(c);if(!v){const k=new THREE.Color(c);v=[k.r,k.g,k.b];_cc.set(c,v)}return v}
const SRGB=(r,g,b)=>{const k=new THREE.Color().setRGB(r,g,b,THREE.SRGBColorSpace);return[k.r,k.g,k.b]};
class Kit{
  constructor(era,X,Y,deg=0,y=null,map=true){this.era=era;this.ox=map?X-OX:X;this.oz=map?Y-OZ:Y;const a=deg*Math.PI/180;this.a=a;this.c=Math.cos(a);this.s=Math.sin(a);this.y=y===null?hAt(this.ox,this.oz):y;this.bx=this.ox;this.bz=this.oz}
  sub(x,z,deg=0,y=0){const k=Object.create(Kit.prototype);const p=this.W(x,z);Object.assign(k,{era:this.era,ox:p[0],oz:p[1],y:this.y+y,a:this.a+deg*Math.PI/180,bx:this.bx,bz:this.bz});k.c=Math.cos(k.a);k.s=Math.sin(k.a);if(Object.hasOwn(this,'b'))k.b=this.b;return k}
  W(x,z){return[this.ox+x*this.c-z*this.s,this.oz+x*this.s+z*this.c]}
  b(m='kit'){return buf(this.era,m,this.bx,this.bz)}
  h(x,z){const p=this.W(x,z);return hAt(p[0],p[1])-this.y}
  solid(x,z,w,d,y0,y1,o={}){const r=(o.ry||0)*Math.PI/180,c=Math.cos(r),s=Math.sin(r);const P=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([a,b])=>this.W(x+a*c-b*s,z+a*s+b*c));return addSolid(this.era,P,this.y+y0,this.y+y1,o)}
  solidP(pts,y0,y1,o={}){return addSolid(this.era,pts.map(p=>this.W(p[0],p[1])),this.y+y0,this.y+y1,o)}
  /* vértice local -> búfer */
  _v(B,p,n,u,v,l,c,ao=1){const x=this.ox+p[0]*this.c-p[2]*this.s,z=this.oz+p[0]*this.s+p[2]*this.c;return B.v(x,this.y+p[1],z,n[0]*this.c-n[2]*this.s,n[1],n[0]*this.s+n[2]*this.c,u,v,l,c[0]*ao,c[1]*ao,c[2]*ao)}
  quad(a,b,c,d,lay=1,col=CW,o={}){const B=this.b(o.m),C=rgb(col),ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;const n=[nx/l,ny/l,nz/l];
    const U=Math.hypot(ux,uy,uz),V=Math.hypot(vx,vy,vz),s=LSCALE[lay]*(o.sc||1);let uv=o.uv;if(!uv){const u0=(o.u0||0)/s,v0=(o.v0!==undefined?o.v0:a[1])/s;uv=o.rot?[[v0,u0],[v0,u0+U/s],[v0+V/s,u0+U/s],[v0+V/s,u0]]:[[u0,v0],[u0+U/s,v0],[u0+U/s,v0+V/s],[u0,v0+V/s]]}
    const A=o.ao||[1,1,1,1];const i=this._v(B,a,n,uv[0][0],uv[0][1],lay,C,A[0]);this._v(B,b,n,uv[1][0],uv[1][1],lay,C,A[1]);this._v(B,c,n,uv[2][0],uv[2][1],lay,C,A[2]);this._v(B,d,n,uv[3][0],uv[3][1],lay,C,A[3]);B.i.push(i,i+1,i+2,i,i+2,i+3)}
  tri(a,b,c,lay=1,col=CW){const B=this.b(),C=rgb(col),ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz)||1,n=[nx/l,ny/l,nz/l],s=LSCALE[lay];
    const f=p=>Math.abs(n[1])>.7?[p[0]/s,p[2]/s]:Math.abs(n[0])>Math.abs(n[2])?[p[2]/s,p[1]/s]:[p[0]/s,p[1]/s];const i=this._v(B,a,n,...f(a),lay,C);this._v(B,b,n,...f(b),lay,C);this._v(B,c,n,...f(c),lay,C);B.i.push(i,i+1,i+2)}
  /* caja: centro x,z; base y */
  box(x,y,z,w,h,d,o={}){const r=(o.ry||0)*Math.PI/180,c=Math.cos(r),s=Math.sin(r),X=(a,b)=>[x+a*c-b*s,z+a*s+b*c],l=o.lay===undefined?1:o.lay,col=o.col||CW,W=w/2,D=d/2,A=X(-W,-D),B=X(W,-D),C=X(W,D),E=X(-W,D),y1=y+h,g=o.g===undefined?.82:o.g,q={ao:[g,g,1,1],sc:o.sc,v0:o.v0,rot:o.rot};
    const P=(p,h)=>[p[0],h,p[1]];this.quad(P(E,y),P(C,y),P(C,y1),P(E,y1),l,col,q);this.quad(P(C,y),P(B,y),P(B,y1),P(C,y1),l,col,q);this.quad(P(B,y),P(A,y),P(A,y1),P(B,y1),l,col,q);this.quad(P(A,y),P(E,y),P(E,y1),P(A,y1),l,col,q);
    if(!o.nt)this.quad(P(E,y1),P(C,y1),P(B,y1),P(A,y1),o.tl===undefined?l:o.tl,o.tc||col,{sc:o.sc,v0:0});if(o.bot)this.quad(P(A,y),P(B,y),P(C,y),P(E,y),l,col,{ao:[.6,.6,.6,.6],v0:0});if(o.solid)this.solid(x,z,w,d,o.sy===undefined?y:o.sy,y1,{ry:o.ry,...(o.so||{})})}
  cyl(x,y,z,r0,r1,h,n=12,o={}){const l=o.lay===undefined?1:o.lay,C=rgb(o.col||CW),B=this.b(),s=LSCALE[l]*(o.sc||1),a0=o.a0===undefined?0:o.a0,a1=o.a1===undefined?TAU:o.a1,g=o.g===undefined?.85:o.g;const ny=(r0-r1)/Math.hypot(h,r0-r1),nh=Math.sqrt(1-ny*ny);let p=-1;const R=Math.max(1,Math.round(TAU*Math.max(r0,r1)/s))*(a1-a0)/TAU;
    for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,c=Math.cos(a),q=Math.sin(a),nn=[c*nh,ny,q*nh],u=-i/n*R;const j=this._v(B,[x+c*r0,y,z+q*r0],nn,u,y/s,l,C,g);this._v(B,[x+c*r1,y+h,z+q*r1],nn,u,(y+h)/s,l,C,1);if(p>=0)B.i.push(p,p+1,j,j,p+1,j+1);p=j}
    if(o.cap!==0&&r1>.01){const m=this._v(B,[x,y+h,z],[0,1,0],0,0,l,C);let p=-1;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,c=Math.cos(a)*r1,q=Math.sin(a)*r1,j=this._v(B,[x+c,y+h,z+q],[0,1,0],c/s,q/s,l,C);if(p>=0)B.i.push(m,j,p);p=j}}
    if(o.solid){const P=[];for(let i=0;i<10;i++)P.push([x+Math.cos(i/10*TAU)*r0,z+Math.sin(i/10*TAU)*r0]);this.solidP(P,y,y+h,o.so||{})}}
  dome(x,y,z,r,h,n=14,o={}){const l=o.lay===undefined?1:o.lay,C=rgb(o.col||CW),B=this.b(),s=LSCALE[l],m=Math.max(3,Math.round(n/2.6));const id=[];for(let j=0;j<=m;j++){const f=j/m*Math.PI/2,cy=Math.sin(f),cr=Math.cos(f);for(let i=0;i<=n;i++){const a=i/n*TAU;id.push(this._v(B,[x+Math.cos(a)*cr*r,y+cy*h,z+Math.sin(a)*cr*r],[Math.cos(a)*cr,cy*r/h,Math.sin(a)*cr],-i/n*Math.max(1,Math.round(TAU*r/s)),j/m*r*1.5/s,l,C,j?1:.86))}}
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=id[j*(n+1)+i],b=id[j*(n+1)+i+1],c=id[(j+1)*(n+1)+i],d=id[(j+1)*(n+1)+i+1];B.i.push(a,c,b,b,c,d)}}
  /* tejado a dos aguas, cumbrera en x; w fondo en z */
  gable(x,y,z,w,d,h,o={}){const k=this.sub(x,z,o.ry||0),v=o.ov===undefined?.5:o.ov,l=o.lay===undefined?5:o.lay,c=o.col||'#fff',W=w/2+(o.ox===undefined?.25:o.ox),D=d/2+v,e=y-v*h/(d/2);k.quad([-W,e,D],[W,e,D],[W,y+h,0],[-W,y+h,0],l,c,{v0:0});k.quad([W,e,-D],[-W,e,-D],[-W,y+h,0],[W,y+h,0],l,c,{v0:0});
    const wl=o.wl===undefined?1:o.wl,wc=o.wc||CW,w2=w/2;k.tri([w2,y,d/2],[w2,y,-d/2],[w2,y+h-.05,0],wl,wc);k.tri([-w2,y,-d/2],[-w2,y,d/2],[-w2,y+h-.05,0],wl,wc);
    if(v>0){k.quad([-W,e-.12,D],[W,e-.12,D],[W,e,D],[-W,e,D],1,'#c9a27e');k.quad([W,e-.12,-D],[-W,e-.12,-D],[-W,e,-D],[W,e,-D],1,'#c9a27e');k.quad([-W,y-.1,d/2],[W,y-.1,d/2],[W,e-.12,D],[-W,e-.12,D],6,'#b08a66',{ao:[.5,.5,.6,.6]});k.quad([W,y-.1,-d/2],[-W,y-.1,-d/2],[-W,e-.12,-D],[W,e-.12,-D],6,'#b08a66',{ao:[.5,.5,.6,.6]})}
    k.box(0,y+h-.1,0,2*W,.2,.34,{lay:5,col:c,g:1})}
  hip(x,y,z,w,d,h,o={}){const k=this.sub(x,z,o.ry||0),v=o.ov===undefined?.5:o.ov,l=o.lay===undefined?5:o.lay,c=o.col||'#fff',W=w/2+v,D=d/2+v,e=y-(o.dr===undefined?.15:o.dr);const m=Math.min(W,D),rx=Math.max(0,W-m),rz=Math.max(0,D-m),t=y+h;
    const A=[-rx,t,-rz],B=[rx,t,-rz],C=[rx,t,rz],E=[-rx,t,rz];k.quad([-W,e,D],[W,e,D],C,E,l,c,{v0:0,uv:hipUV(W,rx,D,h,l)});k.quad([W,e,-D],[-W,e,-D],A,B,l,c,{v0:0,uv:hipUV(W,rx,D,h,l)});k.quad([W,e,D],[W,e,-D],B,C,l,c,{uv:hipUV(D,rz,W,h,l)});k.quad([-W,e,-D],[-W,e,D],E,A,l,c,{uv:hipUV(D,rz,W,h,l)});
    if(v>0){for(const[a,b]of[[[-W,D],[W,D]],[[W,D],[W,-D]],[[W,-D],[-W,-D]],[[-W,-D],[-W,D]]])k.quad([a[0],e-.14,a[1]],[b[0],e-.14,b[1]],[b[0],e,b[1]],[a[0],e,a[1]],1,'#c9a27e');k.quad([-W,e-.14,-D],[W,e-.14,-D],[W,e-.14,D],[-W,e-.14,D],6,'#a88462',{ao:[.5,.5,.5,.5]})}}
  /* muro con huecos. ops: {x,y,w,h,t:'r|a|h|p'}; frente en +z; colb, color de la cara de atrás; ring.z, lo que sobresalen las dovelas */
  wall(x,y,z,w,h,d,ops=[],o={}){const k=this.sub(x,z,o.ry||0),l=o.lay===undefined?1:o.lay,c=o.col||CW,s=LSCALE[l]*(o.sc||1);
    const out=(q)=>{const a=q.x-q.w/2,b=q.x+q.w/2,y0=q.y||0,n=q.n||10,P=[[a,y0]];const t=q.t||'a';if(t==='r')P.push([a,y0+q.h],[b,y0+q.h]);else if(t==='a'){const r=q.w/2,cy=y0+q.h-r;for(let i=0;i<=n;i++){const f=Math.PI-i/n*Math.PI;P.push([q.x+Math.cos(f)*r,cy+Math.sin(f)*r])}}
      else if(t==='h'){const r=q.w/2*1.13,cy=y0+q.h-r,f0=Math.PI+.5,f1=-.5;for(let i=0;i<=n;i++){const f=f0+(f1-f0)*i/n;P.push([q.x+Math.cos(f)*r,cy+Math.sin(f)*r])}P[0][0]=a;const e=P[1];P.splice(1,0,[a,e[1]]);P.push([b,e[1]])}
      else{const r=q.w*.86,cy=y0+q.h-Math.sqrt(r*r-(r-q.w/2)**2);for(let i=0;i<=n/2;i++){const f=Math.PI-i/(n/2)*Math.acos((r-q.w/2)/r);P.push([a+r+Math.cos(f)*r,cy+Math.sin(f)*r])}for(let i=n/2;i>=0;i--){const f=i/(n/2)*Math.acos((r-q.w/2)/r);P.push([b-r+Math.cos(f)*r,cy+Math.sin(f)*r])}}
      P.push([b,y0]);return P};
    const B0=ops.filter(q=>!(q.y>0)).sort((a,b)=>a.x-b.x),HO=ops.filter(q=>q.y>0);let P=[[-w/2,0]];for(const q of B0)P.push(...out(q));P.push([w/2,0]);if(o.top)P.push(...o.top);else P.push([w/2,h],[-w/2,h]);
    P=P.filter((p,i)=>{const q=P[(i+1)%P.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>1e-4});const H=HO.map(q=>out(q));
    const V2=p=>new THREE.Vector2(p[0],p[1]);const all=[...P,...H.flat()],T=THREE.ShapeUtils.triangulateShape(P.map(V2),H.map(a=>a.map(V2)));const B=k.b(),C=rgb(c),g=o.g===undefined?.84:o.g,ao=v=>v<1.2?lerp(g,1,clamp(v/1.2,0,1)):1;
    for(const side of[1,-1]){const zz=side*d/2,id=all.map(p=>k._v(B,[p[0],y+p[1],zz],[0,0,side],(side*p[0])/s,(y+p[1])/s,l,side<0&&o.colb?rgb(o.colb):C,ao(p[1])));for(const t of T){const a=all[t[0]],b=all[t[1]],e=all[t[2]],ccw=(b[0]-a[0])*(e[1]-a[1])-(b[1]-a[1])*(e[0]-a[0])>0;(side>0)===ccw?B.i.push(id[t[0]],id[t[1]],id[t[2]]):B.i.push(id[t[0]],id[t[2]],id[t[1]])}}
    const rim=(R,ilay,icol)=>{const n=R.length;let u=0;for(let i=0;i<n;i++){const a=R[i],b=R[(i+1)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1e-4)continue;if(Math.abs(a[1])<1e-4&&Math.abs(b[1])<1e-4){u+=L;continue}if(o.tapas===0&&Math.abs(a[0]-b[0])<1e-4&&Math.abs(Math.abs(a[0])-w/2)<1e-3)continue;k.quad([a[0],y+a[1],d/2],[a[0],y+a[1],-d/2],[b[0],y+b[1],-d/2],[b[0],y+b[1],d/2],l,c,{v0:u,ao:[.9,.9,.9,.9]});u+=L}};
    // contorno en sentido antihorario visto desde +z
    rim(P);H.forEach((r,i)=>HO[i].hueco||rim(r));
    if(o.solid!==0){const y0=o.sy===undefined?y:o.sy;let L=-w/2;for(const q of B0){if(q.x-q.w/2-L>.05)k.solid((L+q.x-q.w/2)/2,0,q.x-q.w/2-L,d,y0,y+h,o.so||{});k.solid(q.x,0,q.w,d,y+(q.y||0)+q.h*.94,y+h,o.so||{});L=q.x+q.w/2}if(w/2-L>.05)k.solid((L+w/2)/2,0,w/2-L,d,y0,y+h,o.so||{})}
    // dovelas
    if(o.ring)for(const q of ops)if(q.t==='h'||q.t==='a'||!q.t)k.ring(q,y,d/2+(o.ring.z||.06),o.ring===true?{}:o.ring);return k}
  ring(q,y,z,o){const R=out0(q),t=o.t||q.w*.13,c1=o.c1||'#e8d6b0',c2=o.c2||o.c1||'#e8d6b0',l=o.lay===undefined?0:o.lay,cx=q.x,cy=(q.y||0)+q.h-(q.t==='h'?q.w/2*1.13:q.w/2),r=q.t==='h'?q.w/2*1.13:q.w/2,f0=q.t==='h'?Math.PI+.5:Math.PI,f1=q.t==='h'?-.5:0,n=o.n||11;for(let i=0;i<n;i++){const a=f0+(f1-f0)*i/n,b=f0+(f1-f0)*(i+1)/n,C=Math.cos,S=Math.sin,P=(f,r)=>[cx+C(f)*r,y+cy+S(f)*r,z];this.quad(P(b,r),P(b,r+t),P(a,r+t),P(a,r),l,i&1?c2:c1)}}
  /* remate de almenas a lo largo de x */
  crenel(x0,z0,x1,z1,y,o={}){const L=Math.hypot(x1-x0,z1-z0),a=Math.atan2(z1-z0,x1-x0)*180/Math.PI,st=o.st||1.7,n=Math.max(1,Math.round(L/st)),w=o.w||.95,h=o.h||1.05,th=o.th||.45,l=o.lay===undefined?4:o.lay,c=o.col||CS;for(let i=0;i<n;i++){const t=(i+.5)/n,x=lerp(x0,x1,t),z=lerp(z0,z1,t);this.box(x,y,z,w,h,th,{ry:a,lay:l,col:c,g:.95});if(o.pyr)this.pyr(x,y+h,z,w,th,.42,{ry:a,lay:l,col:c})}}
  pyr(x,y,z,w,d,h,o={}){const k=this.sub(x,z,o.ry||0),l=o.lay===undefined?1:o.lay,c=o.col||CW,W=w/2,D=d/2,t=[0,y+h,0];k.tri([-W,y,D],[W,y,D],t,l,c);k.tri([W,y,D],[W,y,-D],t,l,c);k.tri([W,y,-D],[-W,y,-D],t,l,c);k.tri([-W,y,-D],[-W,y,D],t,l,c)}
  /* escalera/rampa: sube en +z de y0 a y1 */
  stair(x,z,w,run,y0,y1,o={}){const k=this.sub(x,z,o.ry||0),n=o.n||Math.max(2,Math.round(Math.abs(y1-y0)/.19)),l=o.lay===undefined?8:o.lay,c=o.col||'#e4d8c0',dy=(y1-y0)/n,dz=run/n,b=o.base===undefined?Math.min(y0,y1)-.6:o.base;
    for(let i=0;i<n;i++){const ya=y0+dy*(i+1),za=i*dz;k.quad([-w/2,ya-dy,za],[-w/2,ya,za],[w/2,ya,za],[w/2,ya-dy,za],l,c,{ao:[.75,.85,.85,.75]});k.quad([-w/2,ya,za+dz],[w/2,ya,za+dz],[w/2,ya,za],[-w/2,ya,za],l,c,{v0:0})}
    if(!o.open)for(const s of[-1,1]){const X=s*w/2;const P=[[X,b,0],[X,b,run],[X,y1,run],[X,y0,0]];s>0?k.quad(P[1],P[0],P[3],P[2],o.sl===undefined?l:o.sl,o.sc2||c):k.quad(P[0],P[1],P[2],P[3],o.sl===undefined?l:o.sl,o.sc2||c)}
    const p=[k.W(-w/2,0),k.W(w/2,0),k.W(w/2,run),k.W(-w/2,run)],g=(y1-y0)/run,ax=-k.s*g,az=k.c*g,Y0=this.y+y0;addSolid(this.era,p,o.thin?this.y+Math.min(y0,y1)-.4:this.y+b,this.y+Math.max(y0,y1)+.02,{sl:[ax,az,Y0-ax*k.ox-az*k.oz+.02],cam:o.cam});return k}
  /* placa de hierro, plantas… con transparencia. r = región [u0,v0,u1,v1] */
  iron(a,b,c,d,r,col='#fff',m='iron'){const B=this.b(m),C=rgb(col),ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz)||1,n=[nx/l,ny/l,nz/l];const i=this._v(B,a,n,r[0],r[1],0,C);this._v(B,b,n,r[2],r[1],0,C);this._v(B,c,n,r[2],r[3],0,C);this._v(B,d,n,r[0],r[3],0,C);B.i.push(i,i+1,i+2,i,i+2,i+3)}
  rail(x0,z0,x1,z1,y,h=1,y2=null){const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/2.2));if(y2===null)y2=y;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,ya=lerp(y,y2,a),yb=lerp(y,y2,b);this.iron([lerp(x0,x1,a),ya,lerp(z0,z1,a)],[lerp(x0,x1,b),yb,lerp(z0,z1,b)],[lerp(x0,x1,b),yb+h,lerp(z0,z1,b)],[lerp(x0,x1,a),ya+h,lerp(z0,z1,a)],[.01,.51,.49,.985])}}
  lamp(x,y,z,o={}){const p=this.W(x,z);if(o.post&&DESPEJA&&DESPEJA(this.era,p[0],p[1],5.6))return;LAMPS.push([p[0],this.y+y,p[1],this.era,o.i||1]);if(o.post){const h=o.post;this.cyl(x,y-h,z,.07,.05,h,7,{lay:0,col:'#23262b'});this.cyl(x,y-h-.1,z,.23,.19,.24,8,{lay:0,col:'#2b2e33'});this.cyl(x,y-h+.14,z,.13,.085,.62,8,{lay:0,col:'#2b2e33'});for(const q of[.78,h*.62,h-.1])this.cyl(x,y-h+q,z,.105,.105,.055,8,{lay:0,col:'#2b2e33'});this.solid(x,z,.26,.26,y-h-.5,y);this.lantern(x,y,z)}else if(!o.bare)this.lantern(x,y,z)}
  lantern(x,y,z){this.cyl(x,y,z,.13,.24,.46,4,{lay:0,col:'#ffe9b8',cap:0});this.cyl(x,y+.46,z,.3,.04,.24,4,{lay:0,col:'#1d2024'});this.box(x,y-.06,z,.24,.07,.24,{lay:0,col:'#1d2024'});const p=this.W(x,z);GLOWS.push([p[0],this.y+y+.24,p[1],this.era])}
}
const hipUV=(W,r,D,h,l)=>{const s=LSCALE[l],v=Math.hypot(Math.min(W,D),h)/s;return[[-W/s,0],[W/s,0],[r/s,v],[-r/s,v]]};
const out0=q=>q;
const LAMPS=[],GLOWS=[];
