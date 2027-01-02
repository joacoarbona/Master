"""Sala de karts: crear, entrar, salir a correr, verse, tirarse cosas, llegar y volver. python3 salas_karts.py"""
import sys,json
from salas import *
def clic(g,f): g.evaluate("f=>{const b=document.querySelector('[data-f='+f+']');if(!b)throw Error('sin botón '+f);b.click()}",f)
# cerrar la pestaña: se despide y calla (Playwright no avisa al servidor de mentira cuando se cierra una página)
CIERRA='for(const c of SALA.cab)c.pub(SALA.canal,SALA.dadios);SALA.key=null;0'
ok=0; mal=[]
def ver(n,c,x=''):
    global ok
    if c: ok+=1; print('  bien ',n)
    else: mal.append(n); print('  MAL  ',n,x)
with sync_playwright() as p:
    m=Mesa(p,['Ana','Beto','Cleo']); A,B,C=m.P.values()
    clic(A,'amigos'); clic(A,'crea'); m.paso(1.5); cod=A.evaluate('SALA.cod'); ver('Ana crea la sala',len(cod)==6 and A.evaluate('SALA.viva()'))
    for g in (B,C): clic(g,'amigos'); g.evaluate("c=>{document.getElementById('cod').value=c}",cod); clic(g,'entra')
    m.paso(3); ver('se ven las tres',all(g.evaluate('SALA.G.size')==2 for g in (A,B,C)),[g.evaluate('SALA.G.size') for g in (A,B,C)]); ver('manda Ana',A.evaluate('SALA.mando()') and not B.evaluate('SALA.mando()') and B.evaluate('SALA.jefe()')==A.evaluate('SALA.id'))
    A.evaluate("document.querySelector('[data-scir=medina]').click()"); m.paso(1); ver('el circuito elegido llega',B.evaluate('RED.cfg.cir')=='medina',B.evaluate('RED.cfg'))
    ver('Beto no puede dar la salida',B.evaluate("!document.querySelector('[data-f=salas]')"))
    for g in (A,B,C): g.evaluate("MD.lee=((l)=>(d,k,T)=>{const c=l(d,k,T);if(k&&T&&!k.fin){k.bA=k.bA||nuevoBot(.9);k.bot=k.bA;const b=piensa(k,T,d);k.bot=null;c.g=b.g;c.a=1;c.h=b.h;c.hp=b.hp;c.f=0}return c})(MD.lee.bind(MD));0")
    A.evaluate("document.querySelector('[data-g=todos] [data-v=\"1\"]').click()"); ver('Ana pide ver la pantalla de los demás',A.evaluate("AJ.todos===1&&!!document.querySelector('[data-g=todos] [data-v=\"1\"].on')"))
    clic(A,'salas'); m.paso(2); ver('los tres están en la parrilla',all(g.evaluate("CAR.modo==='sala'&&CAR.K.length===8&&CIRC.c.id==='medina'") for g in (A,B,C)))
    ver('misma parrilla',len({g.evaluate("CAR.K.map(k=>k.nom).join()") for g in (A,B,C)})==1)
    m.paso(12); e=[g.evaluate("[CAR.est,CAR.reloj,CAR.K.map(k=>[Math.round(k.prog),k.rem?1:0])]") for g in (A,B,C)]; ver('corren',all(x[0]=='corre' for x in e),e)
    d=[max(abs(e[0][2][i][0]-e[j][2][i][0]) for i in range(8)) for j in (1,2)]; ver('van casi a la par en las tres pantallas',max(d)<40,(d,e))
    A.evaluate('tick(1/60,16,true)'); r=A.evaluate("[PAR.ya&&PAR.sala,PAR.V.map(v=>v.k.nom),PAR.V.map(v=>v.r.w*v.r.h).reduce((a,b)=>a+b)-innerWidth*innerHeight,PAR.V.every(v=>dist2(v.p.x,v.p.z,v.k.x,v.k.z)<14),document.querySelectorAll('.mi').length]"); ver('Ana ve tres pantallas, una por persona, y la suya es la grande',r[0] and r[1][0]=='Ana' and sorted(r[1])==['Ana','Beto','Cleo'] and r[2]==0 and r[3] and r[4]==2,r); ver('Beto, que no lo ha pedido, solo la suya',B.evaluate('!PAR.on&&!QL.vis'))
    A.evaluate("window._pr=0;const f=SALA.en.ob;SALA.en.ob=(p,o)=>{f(p,o);window._pr=PRO.filter(q=>q.t==='naranja'&&q.quien.nom===p.f.n).length};0")
    B.evaluate("(()=>{const k=CAR.yo;k.obj='naranja';k.objN=1;k.golpe=0;return usaObjeto(k,0)})()"); m.paso(.5); ver('la naranja de Beto rueda en la de Ana',A.evaluate("_pr>0"),A.evaluate('_pr'))
    A.evaluate("golpea(CAR.yo,null,'naranja')"); m.paso(.45); ver('se ve el trompo de Ana',C.evaluate("CAR.K.find(k=>k.nom==='Ana').golpe>0"))
    C.evaluate("CAR.yo.esc=5"); m.paso(.5); ver('se ve el escudo de Cleo',A.evaluate("CAR.K.find(k=>k.nom==='Cleo').esc>0"))
    n=A.evaluate("CAR.K.filter(k=>!k.rem).length"); C.evaluate(CIERRA); del m.P['Cleo']; m.paso(1.5); ver('si Cleo se va, Ana lleva su kart',A.evaluate("CAR.K.filter(k=>!k.rem).length")==n+1 and A.evaluate('SALA.G.size')==1,(n,A.evaluate("CAR.K.filter(k=>!k.rem).length")))
    ver('y su pantalla desaparece',A.evaluate("PAR.V.map(v=>v.k.nom).join()==='Ana,Beto'&&document.querySelectorAll('.mi').length===1"))
    # llegar antes: se acorta la carrera en las dos pantallas
    for g in (A,B): g.evaluate("CAR.vueltas=1;0")
    for _ in range(9):
        m.paso(5)
        if A.evaluate("CAR.est==='tabla'") and B.evaluate("CAR.est==='tabla'"): break
    ver('sale la clasificación en las dos',A.evaluate("CAR.est==='tabla'") and B.evaluate("CAR.est==='tabla'"),[g.evaluate("[CAR.est,CAR.yo.fin,CAR.yo.vuelta,CAR.reloj]") for g in (A,B)]); ver('y es la misma',A.evaluate("CAR.orden.map(k=>k.nom).join()")==B.evaluate("CAR.orden.map(k=>k.nom).join()"),[g.evaluate("CAR.orden.map(k=>k.nom).join()") for g in (A,B)])
    m.paso(.3); ver('en la tabla, la pantalla entera',A.evaluate('!PAR.ya&&!QL.vis'))
    clic(A,'lobby'); m.paso(1); ver('vuelven a la sala',B.evaluate("PAN.p==='sala'&&SALA.dentro()"))
    A.evaluate("document.querySelector('[data-g=s_gp] [data-v=\"1\"]').click()"); m.paso(.6); clic(A,'salas'); m.paso(2); ver('Gran Premio en sala',B.evaluate("RED.serie&&RED.serie.i===0&&CIRC.c.id==='puentes'"))
    A.evaluate('SALA.key=null;0'); del m.P['Ana']; m.paso(10); ver('si quien manda se queda sin conexión, sigue Beto',B.evaluate("SALA.mando()&&CAR.K.every(k=>!k.rem)"))
    ver('sin errores',not m.err,m.err[:4]); print(f'{ok} bien, {len(mal)} mal'); m.b.close()
sys.exit(1 if mal else 0)
