"""Un robot va andando desde la entrada hasta cada lugar numerado y cada personaje, en las dos épocas.
   Si no llega, dice dónde se queda y qué bloques tiene alrededor."""
from banco import *
JS='''()=>{window.R0=0;window.walk=(era,X0,Z0,x1,z1,y0)=>{PL.era=era;eraNow(era);PL.mode='pie';PL.wings=false;const a=freeSpot(era,X0,Z0,hAt(X0,Z0),12)||[X0,Z0];placeSafe(a[0],a[1],y0);PL.busy=0;let P=TRAIL.path(era,PL.x,PL.z,x1,z1).slice(1),i=0,t=0,lx=PL.x,lz=PL.z,st=0,side=0,sd=1,falls=0,mx=0;const dt=.033;let L=0;for(let k=1;k<P.length;k++)L+=dist2(...P[k-1],...P[k]);const lim=L/3.4+25;
 while(t<lim){const q=P[i];let dx=q[0]-PL.x,dz=q[1]-PL.z,d=Math.hypot(dx,dz);if(i===P.length-1&&dist2(PL.x,PL.z,x1,z1)<(R0||1.6))return{ok:1,t:+t.toFixed(0),L:Math.round(L)};if(d<1.3){i++;if(i>=P.length)return{ok:1,t:+t.toFixed(0),L:Math.round(L)};continue}
  CAM.yaw=Math.atan2(dx,dz)+(side>0?sd*1.25:0);IN.tx=0;IN.ty=-1;const y=PL.y;stepPlayer(dt);t+=dt;side-=dt;st+=dt;if(st>1.1){if(dist2(lx,lz,PL.x,PL.z)<1.4){side=.75;sd=-sd;mx++;if(mx>9)return{ok:0,sol:(()=>{const a=[];for(const e of[0,era]){for(const c of [[0,0],[-1,0],[1,0],[0,1],[0,-1]]){const g=PH.G[e].get((Math.floor(PL.x/9)+c[0])*4096+Math.floor(PL.z/9)+c[1])||[];for(const s of g){if(PL.x>s.x0-1&&PL.x<s.x1+1&&PL.z>s.z0-1&&PL.z<s.z1+1&&s.y1>PL.y+.5&&s.y0<PL.y+1.7&&a.length<4)a.push([+(s.x0+OX).toFixed(0),+(s.z0+OZ).toFixed(0),+(s.x1-s.x0).toFixed(1),+(s.z1-s.z0).toFixed(1),+s.y0.toFixed(0),+s.y1.toFixed(1),s.tag||''].join('/'))}}}return a})(),at:[+(PL.x+OX).toFixed(1),+(PL.z+OZ).toFixed(1),+PL.y.toFixed(1)],to:[+(q[0]+OX).toFixed(1),+(q[1]+OZ).toFixed(1)],d:+d.toFixed(1),i,n:P.length}}st=0;lx=PL.x;lz=PL.z}
  if(PL.y<y-3)falls++;}
 return{ok:0,tiempo:1,at:[+(PL.x+OX).toFixed(1),+(PL.z+OZ).toFixed(1),+PL.y.toFixed(1)],i,n:P.length}};
 Game.fall=()=>{};0}'''
def f(pg):
    pg.evaluate(JS); pg.evaluate('()=>{Game.S=DEF();Game.on=true;UI.modal=false;CAM.cine=null;0}')
    R=pg.evaluate('''()=>{const o=[];const s=M2(796,897);for(const q of SELLOS){R0=q[4]*.8;const r=walk(1,s[0],s[1],q[2]-OX,q[3]-OZ);o.push([q[0],q[1],r])}return o}''')
    bad=[r for r in R if not r[2]['ok']]; print('HOY ok',len(R)-len(bad),'de',len(R)); 
    for b in bad: print('  ',b)
    R=pg.evaluate('''()=>{const o=[];const s=M2(848,872);for(const q of SELLOS.filter(q=>q[5]===0)){R0=q[4]*.8;const r=walk(2,s[0],s[1],q[2]-OX,q[3]-OZ);o.push([q[0],q[1],r])}for(const q of SELLOS2){const r=walk(2,s[0],s[1],q[2]-OX,q[3]-OZ);o.push([q[0],q[1],r])}R0=2.4;for(const f of NPC.F){if(f.era===2&&!f.casa)o.push(['npc',f.name,walk(2,s[0],s[1],f.x,f.z)])}return o}''')
    bad=[r for r in R if not r[2]['ok']]; print('AYER ok',len(R)-len(bad),'de',len(R)); 
    for b in bad: print('  ',b)
session(f,w=320,h=200)
