"""Banco de pruebas de los juegos de coches, sobre banco.py. Antes: npm run ronda. Chrome propio: CHROME=/usr/bin/google-chrome
   python3 karts.py rivales [circuito…]      100 s de carrera solo con pilotos del juego: vueltas, golpes con muros y rescates
   python3 karts.py copa                     un Gran Premio entero y un contrarreloj, pulsando los botones como una persona
   python3 karts.py vista puentes 20 [60…]   fotos desde la calle, en esas muestras de un circuito (una cada 2 m)
   python3 karts.py cenital 776 1172 90 1    foto desde arriba con cuadrícula del plano: X Y ancho época
   Las fotos van a capturas/. Para otro juego: JUEGO=ronda-libre python3 karts.py cenital …"""
import math
from banco import *
URL='file://'+str(AQUI.parents[2]/'public'/os.environ.get('JUEGO','ronda-karts')/'index.html')
VISTA='''window.vista=(o)=>{const e=o.era||1;eraNow(e);PL.era=e;if(o.h!==undefined)setHour(o.h,true);cam.up.set(...(o.up||[0,1,0]));cam.fov=o.fov||62;cam.clearViewOffset();cam.updateProjectionMatrix();UN.uT.value=5;cam.position.set(...o.p);cam.lookAt(...o.t);const d=cam.getWorldDirection(V3());sunFollow(V3(o.t[0],o.t[1],o.t[2]),o.ext||60,2048);updateVeg(o.up?V3(...o.t):cam.position,e,true,QL.hi,QL.far);_lt=0;updateLOD(cam.position,1.2);updateLamps(cam.position,e);
 for(const m of eraG[e].children)if(m.userData.m==='iron'||m.userData.m==='reja'){const s=m.geometry.boundingSphere;m.visible=dist2(s.center.x,s.center.z,o.t[0],o.t[2])-s.radius<150}if(window.vistaMas)vistaMas(o);POST.render()};0'''
MAS='''window.vistaMas=o=>{pintaPremios(CIRC,0,o.p[0],o.p[2],o.era||1);pintaPublico(CIRC,o.p[0],o.p[2],o.era||1,true);karIni();for(const k of o.k||[])karPinta(k);karFin()};0'''
def paso(pg,s,d=1/30): pg.evaluate('([s,d])=>{for(let t=0;t<s-1e-6;t+=d)tick(d,33,false);tick(.0001,33,true)}',[s,d])
def foto(pg,n): pg.screenshot(path=str(CAPTURAS/f'{n}.jpg'),type='jpeg',quality=86); print('foto',n)
def clic(pg,f): pg.evaluate("f=>{const b=document.querySelector('[data-f='+f+']');if(!b)throw Error('sin botón '+f);b.click()}",f)
# quien juega conduce con la cabeza de un rival
SOLO="MD.lee=((l)=>(d,k,T)=>{const c=l(d,k,T);if(k&&T&&!k.fin){k.bA=k.bA||nuevoBot(.95);k.bot=k.bA;const b=piensa(k,T,d);k.bot=null;c.g=b.g;c.a=1;c.h=b.h;c.hp=b.hp;c.f=0}return c})(MD.lee.bind(MD));0"
def rivales(ids):
    def f(pg):
        for id in ids or pg.evaluate('CIR.map(c=>c.id)'):
            r=pg.evaluate('''id=>{const n={};EV=(q,k)=>{n[q]=(n[q]||0)+1};CAR.monta({cir:id,ritmo:1,modo:'demo',est:'cuenta',K:PIL.map((p,i)=>({nom:p.n,pil:i,tipo:i%4,col:i,bot:nuevoBot(.55+i*.06)}))});CAR.luz=.1;for(let t=0;t<100;t+=1/60)CAR.paso(1/60);EV=avisos;return{m:CIRC.L,vueltas:CAR.orden.map(k=>k.nom+' '+k.marcas.map(m=>m.toFixed(1)).join('/')),muros:n.muro||0,rescates:n.rescate||0,golpes:n.golpe||0,monedas:n.moneda||0}}''',id); print(id,json.dumps(r,ensure_ascii=False))
    session(f,320,200,url=URL)
def copa(_):
    def corre(pg):
        for t in range(60):
            paso(pg,10)
            if pg.evaluate("CAR.est==='tabla'"): return
        raise SystemExit('la carrera no termina')
    def f(pg):
        err=[]; pg.on('pageerror',lambda e:err.append(str(e))); paso(pg,1); clic(pg,'gp'); clic(pg,'listo'); clic(pg,'empiezagp'); paso(pg,.3); pg.evaluate(SOLO)
        for i in range(5): corre(pg); print(pg.evaluate("CIRC.c.n+': '+CAR.orden.map(k=>k.nom+' '+k.fin.toFixed(1)+' ('+k.pts+')').join(', ')")); clic(pg,'sigue'); paso(pg,1)
        foto(pg,'podio'); clic(pg,'menu'); paso(pg,1); clic(pg,'crono'); clic(pg,'listo'); clic(pg,'corre'); corre(pg); print('contrarreloj',pg.evaluate('reloj(CAR.yo.fin)')); clic(pg,'repite'); paso(pg,20); print('sombra',pg.evaluate('!!FAN.pinta()'),'· errores',err)
    session(f,844,390,url=URL,touch=True)
def vista(a):
    def f(pg):
        pg.evaluate(VISTA); pg.evaluate(MAS); pg.evaluate("document.getElementById('menu').hidden=true")
        for i in a[1:]: pg.evaluate('''([id,i])=>{const T=ponCircuito(id),a=i%T.N,b=(i+7)%T.N;vista({p:[T.x[a],T.y[a]+1.9,T.z[a]],t:[T.x[b],T.y[b]+.9,T.z[b]],era:T.e[a],h:T.c.h})}''',[a[0],int(i)]); foto(pg,f'{a[0]}_{i}')
    session(f,960,540,url=URL)
def cenital(a):
    from PIL import Image,ImageDraw
    X,Y,W,e=float(a[0]),float(a[1]),float(a[2]),int(a[3]) if len(a)>3 else 1
    def f(pg):
        pg.evaluate(VISTA); pg.evaluate("document.querySelectorAll('#menu,#cartel,#hud').forEach(q=>q.hidden=true)")
        pg.evaluate('''([X,Y,W,e])=>{const x=X-OX,z=Y-OZ,g=hAt(x,z);vista({p:[x,g+300,z],t:[x,g,z],up:[0,0,-1],era:e,h:13,fov:2*Math.atan(W*.737/600)*57.2958,ext:W*.7});cam.up.set(0,1,0)}''',[X,Y,W,e]); n=f'cenital_{int(X)}_{int(Y)}'; foto(pg,n)
        im=Image.open(CAPTURAS/f'{n}.jpg'); d=ImageDraw.Draw(im); w,h=im.size; k=w/W; x0=X-W/2; y0=Y-h/k/2; st=10 if W<=160 else 50
        for i in range(math.ceil(x0/st),int((x0+W)/st)+1): p=(i*st-x0)*k; d.line([(p,0),(p,h)],fill=(230,60,60)); d.text((p+2,2),str(i*st),fill=(160,0,0))
        for i in range(math.ceil(y0/st),int((y0+h/k)/st)+1): p=(i*st-y0)*k; d.line([(0,p),(w,p)],fill=(60,60,230)); d.text((2,p+1),str(i*st),fill=(0,0,160))
        im.save(CAPTURAS/f'{n}.jpg',quality=88)
    session(f,1000,737,url=URL)
if __name__=='__main__': {'rivales':rivales,'copa':copa,'vista':vista,'cenital':cenital}[sys.argv[1]](sys.argv[2:])
