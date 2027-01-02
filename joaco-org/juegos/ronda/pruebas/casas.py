"""Puertas abiertas: un robot llama a cada puerta, entra andando con los mandos y mira o toca todo lo que hay dentro.
   python3 casas.py [casa,casa]          en Ronda a tu aire (JUEGO=ronda, en el paseo)
   Busca el camino con las mismas reglas de choque que el jugador y luego lo anda de verdad."""
from banco import *
J=os.environ.get('JUEGO','ronda-libre'); URL='file://'+str(AQUI.parents[2]/f'public/{J}/index.html')
JS='''window.CAM2=(era,x0,z0,y0,x1,z1,y1,r)=>{ // camino por una rejilla de 35 cm, con escalones, techos y muros de verdad
  const S=.35,K=new Map,Q=[[x0,z0,y0,null]],id=(x,z,y)=>Math.round((x-x0)/S)+'|'+Math.round((z-z0)/S)+'|'+Math.round(y/.9);K.set(id(x0,z0,y0),1);let i=0;
  while(i<Q.length&&i<90000){const[x,z,y]=Q[i],n=Q[i];i++;if(dist2(x,z,x1,z1)<r&&Math.abs(y-y1)<1.1){const P=[];for(let q=n;q;q=q[3])P.unshift([q[0],q[1],q[2]]);return P}
    for(let a=0;a<8;a++){const l=a&1?S*1.4142:S,nx=x+Math.sin(a*Math.PI/4)*l,nz=z+Math.cos(a*Math.PI/4)*l;const p=pushOut(era,nx,nz,y,.40,1.7,.55);if(dist2(p[0],p[1],nx,nz)>.03)continue;const g=groundY(era,nx,nz,y,.55);if(g-y>.56||y-g>.70)continue;const k=id(nx,nz,g);if(K.has(k))continue;if(dist2(nx,nz,x1,z1)>70)continue;K.set(k,1);Q.push([nx,nz,g,n])}}
  return null};
 window.vida=(n=1)=>{for(;n>0;n--){cam.position.set(PL.x,PL.y+1.6,PL.z);CASAS.paso(1/30)}};
 window.anda2=(P,lim)=>{let i=0,t=0,q=0,lx=PL.x,lz=PL.z;const paso=()=>{stepPlayer(1/30);t+=1/30;vida()};while(t<lim){while(i<P.length-1&&dist2(PL.x,PL.z,P[i][0],P[i][1])<.55)i++;const a=P[i],d=dist2(PL.x,PL.z,a[0],a[1]);if(i===P.length-1&&d<.45){IN.ty=0;for(let k=0;k<6;k++)paso();return{ok:1,t:+t.toFixed(1)}}CAM.yaw=Math.atan2(a[0]-PL.x,a[1]-PL.z);IN.tx=0;IN.ty=-.72;paso();q+=1/30;if(q>1.5){if(dist2(lx,lz,PL.x,PL.z)<.25){IN.ty=0;return{ok:0,donde:[PL.x,PL.z,PL.y],a}}q=0;lx=PL.x;lz=PL.z}}IN.ty=0;return{ok:0,tarde:1,donde:[PL.x,PL.z,PL.y]}};
 window.PRUEBA=(c,todo)=>{const R={casa:c.n,mal:[],ok:0,seg:0};CASAS.vio[c.id]=0;if(PL.era!==c.era){PL.era=c.era;if(typeof SIGLO!=='undefined')SIGLO.pon(c.era);else eraNow(c.era)}PL.mode='pie';const D=c.puerta;placeSafe(D[0],D[2],D[1]+.05);PL.busy=0;CAM.yaw=PL.ya=D[3];for(let i=0;i<8;i++)stepPlayer(1/30);
  if(insideSolid(c.era,PL.x,PL.z,PL.y+.05))R.mal.push('la puerta está dentro de un muro');if(c.llega){c.oida=0;$('toast').classList.remove('on');vida(3);if(!c.oida||!$('toast').textContent.includes(c.llega[1]))R.mal.push('al llegar no se cuenta nada')}const L=(x,z,y)=>c.L(x,z).map(v=>+v.toFixed(1)).concat(+(y-c.k.y).toFixed(1));
  const ve=q=>{const P=CAM2(c.era,PL.x,PL.z,PL.y,q.x,q.z,q.y,Math.min(q.r,q.r-.25));if(!P)return'no hay camino desde '+L(PL.x,PL.z,PL.y);const r=anda2(P,90);R.seg+=r.t||0;if(!r.ok)return'se atasca en '+L(...r.donde);PL.ya=Math.atan2(q.x-PL.x,q.z-PL.z);const m=CASAS.mano(PL);if(m!==q)return'delante tiene «'+(m&&m.lab)+'»';return 0};
  const usa=q=>{const v=window.velo;CASAS.usa(q);CAM.cine=null};
  for(const q of c.cosas){if(q.fijo||q.si&&!q.si())continue;const e=ve(q);if(e){R.mal.push(q.t+': '+e);continue}usa(q);if(!CASAS.visto(q))R.mal.push(q.t+': no queda vista');else R.ok++;for(let i=0;i<60&&!PL.on;i++)stepPlayer(1/30);vida(4)}
  R.vistas=CASAS.ve(c)+' de '+c.total;return R};0'''
ok=0;mal=[]
def ver(n,c,x=''):
    global ok
    if c: ok+=1; print('  bien ',n,x if x!='' else '')
    else: mal.append(n); print('  MAL  ',n,x)
def f(pg):
    err=[]; pg.on('pageerror',lambda e:err.append(str(e)))
    if J=='ronda-libre': pg.evaluate("for(let i=0;i<6;i++)tick(1/30,33,false);document.querySelector('[data-f=entra]').click();tick(1/30,33,false);PUERTAS.paso=()=>{};0")
    else: pg.evaluate("Game.S=DEF();Game.on=true;UI.modal=false;CAM.cine=null;CASAS.vio={};0")
    # los fundidos, al momento
    pg.evaluate("velo=f=>f();0"); pg.evaluate(JS)
    ids=sys.argv[1].split(',') if len(sys.argv)>1 else pg.evaluate("CASAS.L.map(c=>c.id)")
    for i in ids:
        if i=='puente': # se baja por la caseta de la plaza
            r=pg.evaluate("()=>{const c=CASAS.V.puente,q=c.cosas.find(q=>q.lab.startsWith('Bajar')),s=c.cosas.find(q=>q.lab.startsWith('Subir'));PL.era=1;if(typeof SIGLO!=='undefined')SIGLO.pon(1);else eraNow(1);PL.mode='pie';const D=c.puerta;placeSafe(D[0],D[2],D[1]+.05);CAM.yaw=PL.ya=D[3];for(let i=0;i<8;i++)stepPlayer(1/30);const m=CASAS.mano(PL);const a=m===q;CASAS.usa(q);PL.busy=0;for(let i=0;i<10;i++)stepPlayer(1/30);const de=c.en(PL.x,PL.z,PL.y);const o={lab:m&&m.lab,a,de,y:+PL.y.toFixed(1)};window.__D=c.puerta;c.puerta=[PL.x,PL.y-.05,PL.z,PL.ya];return o}")
            ver('se baja a la sala del puente',r['a'] and r['de'],r)
        if i=='azotea': # se entra andando en el zaguán y se sube por la puerta
            r=pg.evaluate("()=>{const c=CASAS.V.azotea,q=c.cosas.find(q=>q.lab.startsWith('Subir')),D=c.puerta;PL.era=1;if(typeof SIGLO!=='undefined')SIGLO.pon(1);else eraNow(1);PL.mode='pie';placeSafe(D[0],D[2],D[1]+.05);CAM.yaw=PL.ya=D[3];for(let i=0;i<8;i++)stepPlayer(1/30);const P=CAM2(1,PL.x,PL.z,PL.y,q.x,q.z,q.y,q.r-.25);if(!P)return{no:'camino'};const an=anda2(P,30),m=CASAS.mano(PL),lab=m===q?m.lab:an,de=c.en(PL.x,PL.z,PL.y);CASAS.usa(q);PL.busy=0;for(let i=0;i<10;i++)stepPlayer(1/30);window.__D=D;c.puerta=[PL.x,PL.y-.05,PL.z,PL.ya];return{lab,de,y:+(PL.y-c.k.y).toFixed(1)}}")
            ver('se sube a la azotea',r.get('de') and r.get('y',0)>7.5,r)
        r=pg.evaluate("i=>PRUEBA(CASAS.V[i])",i); ver(r['casa'],not r['mal'] and r['vistas'].split(' de ')[0]==r['vistas'].split(' de ')[1],{k:r[k] for k in('vistas','seg','mal')})
        if i=='puente':
            r=pg.evaluate("()=>{const c=CASAS.V.puente,s=c.cosas.find(q=>q.lab.startsWith('Subir'));const P=CAM2(1,PL.x,PL.z,PL.y,s.x,s.z,s.y,s.r-.25);if(!P)return{no:'camino'};anda2(P,60);const m=CASAS.mano(PL);CASAS.usa(s);PL.busy=0;for(let i=0;i<10;i++)stepPlayer(1/30);c.puerta=window.__D;return{lab:m&&m.lab,y:+PL.y.toFixed(1),libre:!insideSolid(1,PL.x,PL.z,PL.y+.05),fuera:!c.en(PL.x,PL.z,PL.y)}}")
            ver('y se vuelve a subir',r.get('libre') and r.get('fuera') and r['y']>97,r)
        if i=='azotea': # el baño, las tres bajadas y que desde la calle no se cae nadie dentro
            r=pg.evaluate("()=>{const c=CASAS.V.azotea,o=[];for(const s of c.cosas.filter(q=>/^(Bajar|Salir)/.test(q.lab))){const P=CAM2(1,PL.x,PL.z,PL.y,s.x,s.z,s.y,s.r-.25);if(P)anda2(P,60);else{const w=c.k.W(...[c.L(s.x,s.z)].map(v=>[v[0]-.3,v[1]-.3])[0]);placeSafe(w[0],w[1],s.y+.05);for(let i=0;i<6;i++)stepPlayer(1/30)}const m=CASAS.mano(PL);CASAS.usa(s);PL.busy=0;for(let i=0;i<10;i++)stepPlayer(1/30);o.push([!!P,m===s,+(PL.y-hAt(PL.x,PL.z)).toFixed(1),!insideSolid(1,PL.x,PL.z,PL.y+.05)]);const u=c.cosas[0];CASAS.usa(u);PL.busy=0;for(let i=0;i<10;i++)stepPlayer(1/30)}c.puerta=window.__D;return o}")
            ver('y se baja por las tres puertas',len(r)==3 and r[0][0] and r[1][0] and all(q[1] and q[2]<.3 and q[3] for q in r),r)
        if i=='moro':
            r=pg.evaluate("()=>{const c=CASAS.V.moro,q=c.cosas.find(q=>q.lab==='Bajar a la Mina');vida(90);if(!q.si())return{no:'no se abre'};const P=CAM2(1,PL.x,PL.z,PL.y,q.x,q.z,q.y,1.3);if(!P)return{no:'camino'};anda2(P,60);const m=CASAS.mano(PL);CASAS.usa(q);PL.busy=0;for(let i=0;i<12;i++)stepPlayer(1/30);return{lab:m&&m.lab,d:+dist2(PL.x,PL.z,MINA.arriba[0],MINA.arriba[1]).toFixed(1),dy:+(PL.y-MINA.top).toFixed(1)}}")
            ver('el pasadizo lleva a la Mina',r.get('d',9)<3 and abs(r.get('dy',9))<1,r)
        if i=='gigante':
            r=pg.evaluate("()=>{const c=CASAS.V.gigante,b=l=>c.cosas.find(q=>q.lab===l);const o=[];const u=l=>CASAS.usa(b(l));u('Escuchar al gigante');u('Tocar el agua');const n=$('toast').textContent;u('Tocar el libro');u('Tocar el agua');u('Tocar el telar');return{fin:c.resuelto(),t:$('toast').textContent}}")
            ver('las tres adivinanzas',r['fin'],r)
        if i=='alcazaba':
            r=pg.evaluate("()=>{const c=CASAS.V.alcazaba;return{arriba:+(PL.y-c.k.y).toFixed(1),fuego:c.fuego.on}}"); ver('se sube a lo alto de la torre y se enciende la almenara',r['arriba']>19 and r['fuego'],r)
    ver('sin errores',not err,err[:3]); print(ok,'de',ok+len(mal))
session(f,320,200,url=URL)
