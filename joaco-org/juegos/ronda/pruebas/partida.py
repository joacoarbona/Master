"""Karts: pantalla partida y girar inclinando. Antes: npm run ronda. CHROME=/usr/bin/google-chrome
   python3 partida.py [trozos | mandos | carrera | epocas | inclina]   sin nada, todo"""
import json
from banco import *
URL='file://'+str(AQUI.parents[2]/'public/ronda-karts/index.html'); que=sys.argv[1] if len(sys.argv)>1 else ''
ok=0; mal=[]
def ver(n,c,x=''):
    global ok
    if c: ok+=1; print('  bien ',n)
    else: mal.append(n); print('  MAL  ',n,x)
# cada jugador conduce con la cabeza de un rival
LLEVA="PAR.lee=(l=>function(v,dt){l.call(PAR,v,dt);const k=v.k;if(!k.fin&&!k.para){k.bA=k.bA||nuevoBot(.95);k.bot=k.bA;const b=piensa(k,CIRC,dt),c=v.c;k.bot=null;c.g=b.g;c.a=1;c.h=b.h;c.hp=b.hp;c.f=0}if(k.para){v.c.a=0;v.c.g=0;k.vx=k.vz=0}})(PAR.lee);0"
PON="window.EMPIEZA=(n,cir='puentes',sit=0,bots=1)=>{if(PAN.p!=='portada')PAN.alMenu();AJ.nj=n;AJ.cir=cir;AJ.sit=sit;AJ.jbots=bots;PAN.modo='juntos';PAN.serie=null;PAN.sola();PAN.salta=1;tick(1/30,33,false);tick(1/30,33,false)};window.VA=(s,d=false)=>{for(let t=0;t<s;t+=1/30)tick(1/30,33,d)};0"
PADS="window.BOT=[0,1].map(()=>({axes:[0,0,0,0],b:{}}));navigator.getGamepads=()=>BOT.map((p,i)=>({index:i,connected:true,axes:p.axes,buttons:Array.from({length:17},(_,n)=>({pressed:!!p.b[n],value:p.b[n]?1:0}))}));0"
def clic(pg,f): pg.evaluate("f=>{const b=document.querySelector('[data-f='+f+']');if(!b)throw Error('sin botón '+f);b.click()}",f)
def abre(f,w,h,touch):
    def g(pg):
        err=[]; pg.on('pageerror',lambda e:err.append(str(e)[:300])); pg.evaluate("tick(1/30,33,false);0"); pg.evaluate(PON); f(pg); ver(f'sin errores a {w}×{h}',not err,err[:3])
    session(g,w,h,url=URL,touch=touch)
# los trozos llenan la pantalla sin pisarse, y los botones de cada uno caben dentro y nada los tapa
TROZOS="""()=>{const r=e=>{const q=e.getBoundingClientRect();return[q.left,q.top,q.right,q.bottom]},pisa=(a,b,m=1)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>m&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>m,o=[],P=[...document.querySelectorAll('.pn,.cuarto')].map(r);let s=0;
 P.forEach((p,i)=>{s+=(p[2]-p[0])*(p[3]-p[1]);P.slice(i+1).forEach(q=>pisa(p,q)&&o.push('trozos'))});if(Math.abs(s-innerWidth*innerHeight)>2)o.push('no llenan '+s);
 const C=['mini','bPausa'].map(i=>[i,r(document.getElementById(i))]);for(const[n,c]of C)if(c[0]<0||c[1]<0||c[2]>innerWidth+1||c[3]>innerHeight+1||c[2]-c[0]<20)o.push(n+' fuera');if(pisa(C[0][1],C[1][1]))o.push('mini y pausa');
 document.querySelectorAll('.pn').forEach((p,i)=>{const R=r(p),B=['.der','.fre','.obj','.pos','.dat'].map(c=>p.querySelector(c)).filter(e=>getComputedStyle(e).display!=='none').map(e=>[e.className,r(e)]);for(const[c,b]of B){if(b[0]<R[0]-1||b[1]<R[1]-1||b[2]>R[2]+1||b[3]>R[3]+1)o.push(i+' '+c+' se sale');for(const[n,q]of C)if(pisa(b,q,3))o.push(i+' '+c+' con '+n)}B.forEach((a,x)=>B.slice(x+1).forEach(b=>pisa(a[1],b[1],2)&&o.push(i+' '+a[0]+' y '+b[0])))});return o}"""
def trozos():
    for w,h,t in ((844,390,1),(390,844,1),(667,375,1),(1180,820,1),(820,1180,1),(1440,900,0)):
        def f(pg):
            if not t: pg.evaluate(PADS)
            for n in (2,3,4):
                for s in ((0,1) if t else (0,)):
                    pg.evaluate("([n,s])=>{EMPIEZA(n,'puentes',s);VA(.2)}",[n,s]); r=pg.evaluate(TROZOS); ver(f'{w}×{h}, {n} jugadores'+(', enfrente' if s else ''),pg.evaluate("PAR.ya&&PAR.V.length")==n and not r,r)
            if t and w==1180:
                pg.set_viewport_size({'width':820,'height':1180}); pg.evaluate("dispatchEvent(new Event('resize'));VA(.1)"); r=pg.evaluate(TROZOS); ver('al girar la tableta se recoloca',not r and pg.evaluate("Math.abs(cam.aspect-PAR.V[0].r.w/PAR.V[0].r.h)<.01"),r)
            pg.evaluate("PAN.alMenu();VA(.1)"); ver('al salir vuelve la pantalla entera',pg.evaluate("!PAR.ya&&!QL.vis&&document.getElementById('partida').hidden&&!document.body.classList.contains('partida')&&VEG.types===BOSQUE.S[0].t&&BOSQUE.S[0].t[0].hi.visible&&Math.abs(cam.aspect-innerWidth/innerHeight)<.01"))
        abre(f,w,h,bool(t))
TOCA="""window.TOCA=(tipo,L)=>{const T=L.map(([id,x,y])=>{const e=window.__T=window.__T||{};if(tipo==='touchstart')e[id]=document.elementFromPoint(x,y);return new Touch({identifier:id,target:e[id],clientX:x,clientY:y})});for(const e of new Set(T.map(t=>t.target)))e.dispatchEvent(new TouchEvent(tipo,{bubbles:true,cancelable:true,changedTouches:T.filter(t=>t.target===e),touches:tipo==='touchend'?[]:T}))};
window.EN=(i,fx,fy)=>{const v=PAR.V[i],r=v.r;return v.gira?[r.x+r.w*(1-fx),v.t+r.h*(1-fy)]:[r.x+r.w*fx,v.t+r.h*fy]};window.BOTON=(i,c)=>{const q=document.querySelectorAll('.pn')[i].querySelector(c).getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2]};0"""
def mandos():
    def dedos(pg):
        pg.evaluate(TOCA)
        for s in (0,1):
            pg.evaluate("s=>{EMPIEZA(4,'puentes',s);VA(5)}",s); t='enfrente: ' if s else ''
            r=pg.evaluate("""()=>{const a=EN(0,.3,.7),b=EN(1,.3,.7),c=EN(2,.3,.7),d=EN(3,.3,.7),q=(p,i,k)=>[p[0]+(PAR.V[i].gira?-k:k),p[1]];TOCA('touchstart',[[1,...a],[2,...b],[3,...c],[4,...d]]);TOCA('touchmove',[[1,...q(a,0,40)],[2,...q(b,1,-40)],[3,...q(c,2,40)],[4,...q(d,3,-40)]]);VA(.1);const o=PAR.V.map(v=>Math.sign(v.c.g));TOCA('touchend',[[1,...a],[2,...b],[3,...c],[4,...d]]);return[o,PAR.V.map(v=>v.tx)]}"""); ver(t+'cuatro dedos, cada uno gira el suyo',r[0]==[1,-1,1,-1] and r[1]==[0,0,0,0],r)
            r=pg.evaluate("""()=>{const o=[];PAR.V.forEach((v,i)=>{TOCA('touchstart',[[7,...BOTON(i,'.der')]]);o.push(PAR.V.map(v=>v.bh).join(''));TOCA('touchend',[[7,...BOTON(i,'.der')]]);TOCA('touchstart',[[8,...BOTON(i,'.fre')]]);o.push(PAR.V.map(v=>v.bf).join(''));TOCA('touchend',[[8,...BOTON(i,'.fre')]])});return[o,PAR.V.map(v=>v.bh+v.bf).join('')]}"""); ver(t+'derrapar y frenar son de cada uno',r[0]==['1000','1000','0100','0100','0010','0010','0001','0001'] and r[1]=='0000',r)
            r=pg.evaluate("""()=>{const o=[];PAR.V.forEach((v,i)=>{for(const q of PAR.V){q.k.obj='guindilla';q.k.objN=1;q.k.objT=0;q.k.golpe=0}TOCA('touchstart',[[9,...BOTON(i,'.obj')]]);TOCA('touchend',[[9,...BOTON(i,'.obj')]]);VA(.05);o.push(PAR.V.map(q=>q.k.obj?0:1).join(''))});return o}"""); ver(t+'el objeto lo usa quien lo toca',r==['1000','0100','0010','0001'],r)
        pg.evaluate("document.getElementById('bPausa').click()"); ver('la pausa para a todos',pg.evaluate("CAR.est==='pausa'&&!document.getElementById('pausa').hidden")); a=pg.evaluate("CAR.reloj"); pg.evaluate("VA(1,true)"); ver('y sigue donde estaba',pg.evaluate("CAR.reloj")==a); clic(pg,'seguir'); pg.evaluate("VA(1)"); ver('al seguir, corre',pg.evaluate("CAR.est==='corre'&&CAR.reloj")>a)
    abre(dedos,1180,820,True)
    def teclas(pg):
        clic(pg,'juntos'); pg.evaluate("document.querySelector('[data-g=nj] [data-v=\"3\"]').click()"); ver('sin mandos no cabe el tercero',pg.evaluate("document.querySelector('[data-f=parte]').disabled&&PAR.reparte().join()")=='wasd,flechas,'); pg.evaluate(PADS); pg.evaluate("dispatchEvent(new Event('gamepadconnected'));0"); ver('al conectar un mando, sí',pg.evaluate("!document.querySelector('[data-f=parte]').disabled&&PAR.reparte().join()")=='wasd,flechas,m0')
        pg.evaluate("document.querySelector('[data-fu=\"0\"]').click()"); ver('se puede cambiar con qué juega cada uno',pg.evaluate("PAR.reparte().join()")=='flechas,wasd,m0'); pg.evaluate("document.querySelector('[data-fu=\"0\"]').click();0"); r=pg.evaluate("PAR.reparte().join()"); ver('y dar la vuelta entera',r=='m0,wasd,flechas' or r=='m1,wasd,m0',r); pg.evaluate("PAR.con=[];0")
        pg.evaluate("document.querySelector('[data-pj=\"1\"]').click()"); ver('no se puede repetir piloto',pg.evaluate("[...document.querySelectorAll('[data-pil]:disabled')].map(b=>+b.dataset.pil).join()===[AJ.pil,AJ.jug[1].pil].join()")); pg.evaluate("document.querySelector('[data-pil=\"6\"]').click()"); clic(pg,'listo'); ver('cada uno elige el suyo',pg.evaluate("PAN.p==='juntos'&&AJ.jug[0].pil")==6)
        pg.evaluate("EMPIEZA(4);VA(5)"); ver('cuatro: teclado para dos y dos mandos',pg.evaluate("PAR.V.map(v=>v.src).join()")=='wasd,flechas,m0,m1'); K=pg.keyboard
        K.down('d'); K.down('ArrowLeft'); K.down('Shift'); pg.evaluate("BOT[0].axes=[.9,0,0,0];BOT[1].b={14:1,5:1};VA(.4)"); r=pg.evaluate("PAR.V.map(v=>[Math.sign(v.c.g),v.c.h])"); ver('cada mando mueve lo suyo',[q[0] for q in r]==[1,-1,1,-1] and r[3][1]==1 and r[2][1]==0,r); K.up('d'); K.up('ArrowLeft'); K.up('Shift'); pg.evaluate("BOT[0].axes=[0,0,0,0];BOT[1].b={};VA(.4)")
        for t,i in (('e',0),('Enter',1)): pg.evaluate("for(const q of PAR.V){q.k.obj='guindilla';q.k.objN=1;q.k.objT=0;q.k.golpe=0};0"); K.press(t); pg.evaluate("VA(.05)"); r=pg.evaluate("PAR.V.map(q=>q.k.obj?0:1)"); ver(f'la tecla {t} usa el objeto de su jugador',r==[int(j==i) for j in range(4)],r)
        pg.evaluate("for(const q of PAR.V){q.k.obj='guindilla';q.k.objN=1;q.k.objT=0;q.k.golpe=0}BOT[1].b={2:1};VA(.05);BOT[1].b={};0"); r=pg.evaluate("PAR.V.map(q=>q.k.obj?0:1)"); ver('y el botón del mando, el del suyo',r==[0,0,0,1],r)
        pg.evaluate("BOT[1].b={9:1};VA(.1)"); a=pg.evaluate("CAR.est"); pg.evaluate("BOT[1].b={};VA(.1);BOT[1].b={9:1};VA(.1);BOT[1].b={};VA(.1)"); ver('cualquier mando pausa y sigue',a=='pausa' and pg.evaluate("CAR.est")=='corre',(a,pg.evaluate("CAR.est")))
    abre(teclas,1440,900,False)
def corre(pg,lim=420): return pg.evaluate("""lim=>{let t=0;while(t<lim&&CAR.est!=='tabla'){if(CAR.est==='presenta')PAN.salta=1;tick(1/30,33,false);t+=1/30}tick(1/30,33,false);return[CAR.est,document.querySelector('#hoja h2').textContent,CAR.orden.map(k=>[k.nom,k.hum,+k.fin.toFixed(1),k.pts||0]),PAR.ya]}""",lim)
def carrera():
    def f(pg):
        pg.evaluate(LLEVA); clic(pg,'juntos'); pg.evaluate("document.querySelector('[data-g=nj] [data-v=\"3\"]').click();document.querySelector('[data-cir=medina]').click();document.querySelector('[data-g=jgp] [data-v=\"0\"]').click()"); clic(pg,'parte'); pg.evaluate("window.MS={};const m=PAR.mensaje;PAR.mensaje=function(k,t,...a){const n=k?k.nom:'todos';(MS[n]=MS[n]||[]).push(t);return m.call(this,k,t,...a)};0")
        r=corre(pg); ver('tres corren una carrera entera hasta la tabla',r[0]=='tabla' and len(r[2])==8 and sum(q[1] for q in r[2])==3 and not r[3],r); L=[q[0] for q in r[2] if q[1]]; ver('el título habla del mejor de ellos',L[0] in r[1],r[1]); ver('salen marcados en la tabla',pg.evaluate("document.querySelectorAll('.orden .yo').length")==3); m=pg.evaluate("MS"); ver('a cada uno le llega lo suyo',all(any('Última' in t for t in m.get(n,[])) for n in L) and '¡Ya!' in m['todos'],m)
        # uno se para: a los cuarenta segundos de llegar el primero se acaba
        clic(pg,'repite'); pg.evaluate("CAR.vueltas=1;PAN.salta=1;VA(6);PAR.V[1].k.para=1;0"); r=corre(pg); ver('si uno se queda parado, la carrera acaba sola',r[0]=='tabla' and all(q[2]>0 for q in r[2]),r)
        clic(pg,'otros'); ver('«Cambiar» vuelve a la página',pg.evaluate("PAN.p==='juntos'&&CAR.modo==='demo'&&!PAR.on")); pg.evaluate("document.querySelector('[data-g=nj] [data-v=\"2\"]').click();document.querySelector('[data-g=jgp] [data-v=\"1\"]').click();document.querySelector('[data-g=jbots] [data-v=\"0\"]').click()"); clic(pg,'parte'); pg.evaluate("CAR.vueltas=1;0"); S=[]
        for i in range(5): r=corre(pg); S.append(r); clic(pg,'sigue'); pg.evaluate("if(CAR.est!=='tabla')CAR.vueltas=1;tick(1/30,33,false);0")
        ver('Gran Premio de dos, solos: suma puntos',all(len(r[2])==2 for r in S) and sum(q[3] for q in S[-1][2])==27*5,[r[2] for r in S]); ver('y acaba en el podio sin tocar tus copas',pg.evaluate("PAN.p==='podio'&&Object.keys(AJ.copas).length")==0,pg.evaluate("[PAN.p,AJ.copas]")); clic(pg,'menu'); pg.evaluate("VA(.2)"); ver('y vuelve a la portada',pg.evaluate("PAN.p==='portada'&&!PAR.on&&CAR.modo==='demo'"))
        clic(pg,'suelta'); clic(pg,'listo'); pg.evaluate("document.querySelector('[data-cir=ciudad]').click()"); clic(pg,'corre'); pg.evaluate("PAN.salta=1;VA(6)"); ver('la carrera de uno sigue igual',pg.evaluate("!PAR.ya&&CAR.est==='corre'&&CAR.mios.length===1&&!CAR.yo.cm&&CAR.yo.v>0"))
    abre(f,1180,820,True)
def epocas():
    # cada trozo se dibuja en el siglo de su jugador
    def f(pg):
        pg.evaluate(LLEVA); pg.evaluate("EMPIEZA(2,'tiempos');VA(5);window.VI=[];const r=POST.vista;POST.vista=function(...a){VI.push([eraG[1].visible,eraG[2].visible,UN.uR.value]);return r.apply(this,a)};0")
        r=pg.evaluate("""()=>{for(let t=0;t<200;t+=1/30){tick(1/30,33,false);if(PAR.V[0].k.era!==PAR.V[1].k.era&&!PAR.V[0].s.on&&!PAR.V[1].s.on)break}VI.length=0;tick(1/30,33,true);return[PAR.V.map(v=>v.k.era),VI]}"""); e,v=r; ver('dos siglos a la vez, cada uno en su trozo',sorted(e)==[1,2] and len(v)==2 and all((q[0],q[1],q[2]>1e5)==((True,False,False) if k==1 else (False,True,True)) for k,q in zip(e,v)),r)
        pg.screenshot(path=str(CAPTURAS/'partida_epocas.jpg'),type='jpeg',quality=85); ver('y las plantas, también',pg.evaluate("PAR.V.every((v,i)=>{BOSQUE.usa(i);return VEG.era===v.k.era})"))
    abre(f,844,390,True)
LADO="""window.LADO=(fi,re,giro)=>{const r=Math.PI/180;fi*=r;re*=r;const x=-Math.sin(fi)*Math.cos(re),y=Math.cos(fi)*Math.cos(re),z=Math.sin(re),u=giro===90?[y,-x,z]:giro===270?[-y,x,z]:giro===180?[-x,-y,z]:[x,y,z];let b=Math.asin(Math.max(-1,Math.min(1,u[1])));if(u[2]<0)b=(b<0?-1:1)*Math.PI-b;const k=Math.cos(b);return{alpha:0,beta:b/r,gamma:Math.abs(k)<1e-6?0:Math.atan2(-u[0]/k,u[2]/k)/r}};window.INCLINA=(fi,re=40,g=INC.giro())=>dispatchEvent(new DeviceOrientationEvent('deviceorientation',LADO(fi,re,g)));window.PIDE=r=>{DeviceOrientationEvent.requestPermission=()=>r==='granted'||r==='denied'?Promise.resolve(r):Promise.reject(new DOMException('','NotAllowedError'))};0"""
SI="document.querySelector('[data-g=inc] [data-v=\"1\"]').click();0"
def inclina():
    def f(pg):
        pg.evaluate(LADO); r=pg.evaluate("[0,90,180,270].map(g=>[-30,-10,0,10,30].map(a=>[10,45,60,-20].map(re=>{const q=LADO(a,re,g);return Math.sign(Math.round(INC.ladea(q.beta,q.gamma,g)))}).join()).join('|'))"); ver('en las cuatro posturas, a la derecha es a la derecha',r==['-1,-1,-1,-1|-1,-1,-1,-1|0,0,0,0|1,1,1,1|1,1,1,1']*4,r)
        clic(pg,'ajustes'); ver('hay ajuste y viene quitado',pg.evaluate("!!document.querySelector('[data-g=inc] [data-v=\"0\"].on')&&!INC.on"))
        pg.evaluate("PIDE('denied')"); pg.evaluate(SI); pg.wait_for_timeout(200); ver('sin permiso, lo explica y se queda en No',pg.evaluate("!INC.on&&!AJ.inc&&document.querySelector('[data-inc] small').textContent.includes('No hay permiso')"))
        pg.evaluate("PIDE('granted')"); pg.evaluate(SI); pg.wait_for_timeout(2200); ver('si el aparato no envía nada, también',pg.evaluate("!INC.on&&document.querySelector('[data-inc] small').textContent.includes('no envía')"))
        pg.evaluate(SI); pg.wait_for_timeout(100); pg.evaluate("INCLINA(0)"); pg.wait_for_timeout(2000); ver('con permiso se activa y sale cuánto hay que inclinar',pg.evaluate("INC.on&&!!document.querySelector('[data-g=incS]')&&JSON.parse(localStorage.getItem('ronda-karts')).inc")==1)
        r=pg.evaluate("[-45,-27,-12,-2,0,2,12,27,45].map(a=>{INCLINA(a,0);for(let i=0;i<30;i++)INC.paso(1/30);return+INC.paso(1/30).toFixed(2)})"); ver('sin temblor en el centro y a tope a los 27 grados',r[0]==-1 and r[1]==-1 and r[3:6]==[0,0,0] and r[7]==1 and .2<r[6]<.5,r)
        r=pg.evaluate("""()=>{PAN.modo='suelta';PAN.serie=null;AJ.cir='puentes';PAN.sola();let t=0;while(t<300&&CAR.est!=='meta'){if(CAR.est==='presenta')PAN.salta=1;const k=CAR.yo;k.bA=k.bA||nuevoBot(.7);k.bot=k.bA;const g=CAR.est==='corre'?piensa(k,CIRC,1/30).g:0;k.bot=null;INCLINA(Math.sign(g)*(2.5+Math.pow(Math.abs(g),1/1.2)*24.5),30);tick(1/30,33,false);t+=1/30}return[CAR.est,CAR.yo.vuelta,CAR.reloj]}"""); ver('un robot acaba la carrera solo inclinando',r[0]=='meta' and r[1]==3 and r[2]<170,r)
        pg.evaluate("PAN.alMenu();PAN.modo='suelta';PAN.sola();PAN.salta=1;VA(6)"); r=pg.evaluate("""()=>{const o=[],G=INC.giro;INCLINA(50,40,90);o.push(Math.round(INC.a));INC.giro=()=>180;INCLINA(70,40,90);o.push(INC.a>40,INC.base);INC.giro=()=>90;INCLINA(20,0,90);o.push(Math.round(INC.a));INC.giro=G;return o}"""); ver('si te pasas y la pantalla se pone de pie, sigue girando al mismo lado',r[1] and r[2]==90 and r[3]==20,r)
        pg.evaluate("INCLINA(20,0);MD.tx=-1;VA(.1)"); ver('el dedo manda sobre la inclinación',pg.evaluate("MD.c.g")<0); pg.evaluate("MD.tx=0;VA(.3)"); ver('y al soltarlo vuelve a mandar el móvil',pg.evaluate("MD.c.g")>.2)
        pg.evaluate("PAN.pausa();document.querySelector('#pausa [data-g=inc] [data-v=\"0\"]').click()"); ver('se quita desde la pausa',pg.evaluate("!INC.on&&!AJ.inc&&!document.querySelector('#pausa [data-g=incS]')")); pg.evaluate("PAN.pausa();VA(.2)"); ver('y deja de girar',abs(pg.evaluate("MD.gt"))<.01 and pg.evaluate("!document.body.classList.contains('inclina')"))
        # al volver a abrir el juego, el iPhone pide permiso otra vez: se pregunta con el primer toque
        pg.evaluate("PAN.alMenu();AJ.inc=1;PIDE('');INC.ini();0"); pg.wait_for_timeout(100); a=pg.evaluate("INC.on"); pg.evaluate("PIDE('granted');document.querySelector('[data-f=suelta]').click();0"); pg.wait_for_timeout(100); ver('al abrir otra vez, se pide con el primer toque',not a and pg.evaluate("INC.on"))
    abre(f,844,390,True)
    def g(pg): clic(pg,'ajustes'); ver('en un ordenador no sale el ajuste',pg.evaluate("!document.querySelector('[data-inc]')&&!!document.querySelector('[data-g=todos]')"))
    abre(g,1280,720,False)
for n,f in (('trozos',trozos),('mandos',mandos),('carrera',carrera),('epocas',epocas),('inclina',inclina)):
    if que in('',n): print(n); f()
print(ok,'de',ok+len(mal)); sys.exit(1 if mal else 0)
