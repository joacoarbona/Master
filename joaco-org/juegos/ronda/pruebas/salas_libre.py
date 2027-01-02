"""Sala del mundo abierto: verse a pie y en coche, ir de pasajero, saludar, pillapilla, carrera, irse y volver. python3 salas_libre.py"""
import sys,json
from salas import *
def clic(g,f): g.evaluate("f=>{const b=document.querySelector('#menu [data-f='+f+']');if(!b)throw Error('sin botón '+f+' en '+UI.p);b.click()}",f)
# cerrar la pestaña: se despide y calla (Playwright no avisa al servidor de mentira cuando se cierra una página)
CIERRA='for(const c of SALA.cab)c.pub(SALA.canal,SALA.dadios);SALA.key=null;0'
# de pie junto a un sitio, mirando hacia él
JUNTO='([x,z,y,e,ya,l,f])=>{const X=x+Math.cos(ya)*l+Math.sin(ya)*f,Z=z-Math.sin(ya)*l+Math.cos(ya)*f;if(PL.era!==e){PL.era=e;SIGLO.pon(e)}placeSafe(X,Z,groundY(e,X,Z,y+.8,1));PL.busy=0;0}'
ok=0; mal=[]
def ver(n,c,x=''):
    global ok
    if c: ok+=1; print('  bien ',n)
    else: mal.append(n); print('  MAL  ',n,x)
DE="n=>{const p=[...SALA.G.values()].find(p=>p.f.n===n),a=p&&p.a;return a&&{on:a.on,m:a.m,e:a.e,x:a.x,y:a.y,z:a.z,k:a.k,v:a.v,tipo:a.co&&a.co.tipo,U:a.U.length,di:a.di&&a.di[0]}}"
YO_='({m:PL.mode,e:PL.era,x:PL.x,y:PL.y,z:PL.z,va:AMI.va,as:AMI.as,v:YO?Math.abs(YO.v):0,ya:PL.ya})'
# qué botones se tapan o se salen: los redondos cuentan como círculos
TAPA='''()=>{const L=[];for(const q of ['#lugar','#mon','#vel','#avi','#mini','#bPausa','#bMic','#bRad','#hablan','#hacer','#meta','#stick','#bAccion','#bTiempo','#bSalto','#bGas','#bFre','#bHola','#bBaja','#bPo1','#bPo2','#bTraje','#bBoc']){const e=document.querySelector(q),c=getComputedStyle(e),r=e.getBoundingClientRect();if(!e.hidden&&c.display!=='none'&&r.width>4&&r.height>4&&(q!=='#hablan'||e.childNodes.length))L.push([q,r.left,r.top,r.width,r.height,c.borderRadius.includes('50%')])}
const en=([,X,Y,w,h,o],x,y)=>o?((x-X)/w*2-1)**2+((y-Y)/h*2-1)**2<=1:x>=X&&x<=X+w&&y>=Y&&y<=Y+h,R=[];L.forEach((a,i)=>{if(a[1]<-1||a[2]<-1||a[1]+a[3]>innerWidth+1||a[2]+a[4]>innerHeight+1)R.push(a[0]+' se sale');for(const b of L.slice(i+1)){const[s,g]=a[3]*a[4]<b[3]*b[4]?[a,b]:[b,a];let n=0,m=0;for(let x=s[1]+1;x<s[1]+s[3];x+=2)for(let y=s[2]+1;y<s[2]+s[4];y+=2)if(en(s,x,y)){n++;m+=en(g,x,y)}if(m>n*.02)R.push(s[0]+' con '+g[0]+' '+Math.round(m/n*100)+'%')}});return R}'''
def lejos(a,b): return ((a['x']-b['x'])**2+(a['z']-b['z'])**2)**.5
with sync_playwright() as p:
    m=Mesa(p,['Ana','Beto','Cleo'],'libre'); A,B,C=m.P.values(); T=(A,B,C)
    clic(A,'sala'); clic(A,'screa'); m.paso(1.5); cod=A.evaluate('SALA.cod'); ver('Ana crea la sala',len(cod)==6 and A.evaluate('SALA.viva()'),cod)
    for g in (B,C): clic(g,'sala'); g.evaluate("c=>{document.getElementById('cod').value=c}",cod); clic(g,'sentra')
    m.paso(3); ver('se ven los tres en la lista',all(g.evaluate("SALA.G.size===2&&['Ana','Beto','Cleo'].every(n=>document.querySelector('.gen').textContent.includes(n))") for g in T),[g.evaluate('SALA.G.size') for g in T])
    for i,g in enumerate(T): g.evaluate("i=>{AJ.av=PL.av=[3,1,2][i];AMI.cambia();AJ.vis={hola:1,sube:1,mun:1,falta:1,noche:1};0}",i); clic(g,'entra')
    m.paso(2); ver('los tres en la calle',all(g.evaluate('AMI.en().length')==2 for g in T)); ver('cada cual con su personaje',B.evaluate("AMI.av([...SALA.G.values()].find(p=>p.f.n==='Ana'))")==3)
    # a pie
    x0=B.evaluate(YO_); B.evaluate("CAM.yaw=Math.PI;IN.keys.w=1;0"); m.paso(1.6); B.evaluate("IN.keys.w=0;0"); m.paso(1); b=B.evaluate(YO_); ver('se ve andar a Beto',lejos(x0,b)>4 and all(lejos(g.evaluate(DE,'Beto'),b)<.4 for g in (A,C)),[lejos(x0,b),[lejos(g.evaluate(DE,'Beto'),b) for g in (A,C)]])
    ver('se dibujan',A.evaluate("(()=>{tick(.02,33,true);const k=AVS[1].now[0];return PM[k].m.count>=1&&$('nombres').children.length>=1})()"),A.evaluate("Object.keys(PM).map(k=>[k,PM[k].m.count])"))
    # con el traje de héroe
    TJ="n=>{const a=[...SALA.G.values()].find(p=>p.f.n===n).a;return a.tj?a.tj[3]:null}"
    B.evaluate("HER.pon();IN.jp=1;IN.jumpHeld=true;0"); m.paso(1.6); B.evaluate("IN.jumpHeld=false;IN.keys.w=1;0"); m.paso(1.2); B.evaluate("IN.keys.w=0;0"); m.paso(1); b=B.evaluate(YO_)
    ver('se ve volar a Beto con su traje',b['m']=='glide' and b['y']>x0['y']+8 and all(g.evaluate(TJ,'Beto')==1 and lejos(g.evaluate(DE,'Beto'),b)<.6 for g in (A,C)) and A.evaluate("(()=>{tick(.02,33,true);return PM.sn4.m.count>=1&&HER.Mt.count>=1&&PM[AVS[1].now[0]].m.count===0})()"),[b['m'],b['y']-x0['y'],[(g.evaluate(TJ,'Beto'),lejos(g.evaluate(DE,'Beto'),b)) for g in (A,C)],A.evaluate("[HER.Mt.count,Object.keys(PM).filter(k=>PM[k].m.count).join()]")])
    B.evaluate("AJ.tra[1]=1;UI.estado();0"); m.paso(.7); ver('Casilda cambia de traje y los demás lo ven',all(g.evaluate("n=>{tick(.02,33,true);const a=[...SALA.G.values()].find(p=>p.f.n===n).a;return a.tj&&a.tj[4]===1&&PM.sn2.m.count>=1&&PM.sn4.m.count===0}",'Beto') for g in (A,C)),[g.evaluate("[PM.sn2.m.count,PM.sn4.m.count]") for g in (A,C)])
    C.evaluate("HER.quita();AJ.av=PL.av=6;AMI.cambia();HER.pon();HER.cd=[0,0];HER.poder(1);IN.keys.w=1;0"); m.paso(1.6); ver('Carlitos patina y deja hielo también en la pantalla de los demás',A.evaluate(TJ,'Cleo')==6 and A.evaluate("HIELO.L.length>6&&PM.sn5.m.count>=1"),[A.evaluate(TJ,'Cleo'),A.evaluate("[HIELO.L.length,PM.sn5.m.count]")]); C.evaluate("IN.keys.w=0;HER.desmonta();HER.quita();AJ.av=PL.av=2;AMI.cambia();0"); m.paso(1)
    B.evaluate("HER.quita();AJ.av=PL.av=0;AMI.cambia();0"); C.evaluate("HER.pon();0"); q=C.evaluate(YO_); B.evaluate(JUNTO,[q['x'],q['z'],q['y'],1,0,3,0]); m.paso(1); B.evaluate("HER.pon();HER.cd=[0,0];0"); m.paso(.5); B.evaluate("HER.poder(1);0"); m.paso(.8)
    ver('el baile de Stick se contagia a Turbo, y los dos se ven bailar',C.evaluate('HER.bail>0') and A.evaluate(TJ,'Beto')==4 and A.evaluate(TJ,'Cleo')==4,[C.evaluate('HER.bail'),A.evaluate(TJ,'Beto'),A.evaluate(TJ,'Cleo')]); m.paso(3)
    B.evaluate("HER.cambia();AJ.av=PL.av=1;AMI.cambia();0"); C.evaluate("HER.cambia();0"); m.paso(1); ver('y sin traje, como siempre',A.evaluate(TJ,'Beto') is None and A.evaluate(TJ,'Cleo') is None and not B.evaluate('HER.on'),[A.evaluate(TJ,'Beto'),A.evaluate(TJ,'Cleo')])
    # con los dedos, en una sala y hablando, los botones no se tapan
    B.evaluate(JUNTO,B.evaluate("(()=>{const c=COC.find(c=>c.tipo===3&&c.fila);return[c.x,c.z,c.y,c.era,c.ya,1.7,0]})()")); B.evaluate("IN.touch=true;document.body.classList.add('tactil');0"); R=[]
    for q,pon in (('a pie','0'),('con traje','HER.pon();0'),('en coche',"HER.quita();sube(COC.find(c=>c.tipo===3&&c.fila));0")):
        B.evaluate(pon); m.paso(.7)
        for w,h in ((844,390),(844,340),(667,331),(390,664),(375,553),(360,740)): B.set_viewport_size({'width':w,'height':h}); r=B.evaluate("i=>{HABLA.hab=new Set([i]);HABLA.pinta();$('hacer').hidden=YO!=null;return("+TAPA+")()}",A.evaluate('SALA.id')); R+=[[q,w,h,r]] if r else []
    B.evaluate("baja();IN.touch=false;document.body.classList.remove('tactil');HABLA.hab.clear();HABLA.pinta();0"); B.set_viewport_size({'width':640,'height':360}); ver('los botones no se tapan, en seis pantallas',not R,R); m.paso(.5)
    # en coche
    k=A.evaluate("COC.findIndex(c=>c.tipo===4&&c.fila)"); c=A.evaluate("k=>{const c=COC[k];return[c.x,c.z,c.y,c.era,c.ya,-1.6,0]}",k); A.evaluate(JUNTO,c); m.paso(.4); lab=A.evaluate("Game.near&&Game.near.lab"); A.evaluate("IN.act=1;0"); m.paso(1)
    ver('Ana coge el taxi y los demás la ven dentro',lab=='Subir al taxi' and all((lambda q:q['m']==1 and q['tipo']==4 and q['k']==k)(g.evaluate(DE,'Ana')) and g.evaluate('k=>COC[k].era===0',k) for g in (B,C)),[lab,B.evaluate(DE,'Ana')])
    a=A.evaluate(YO_); b0=B.evaluate(DE,'Ana'); A.evaluate("IN.keys.w=1;0"); m.paso(2.2); mov=B.evaluate(DE,'Ana'); A.evaluate("IN.keys.w=0;IN.keys[' ']=1;0"); m.paso(2.2); A.evaluate("IN.keys[' ']=0;0"); m.paso(.8); a2=A.evaluate(YO_); ver('se ve circular el taxi',lejos(b0,mov)>4 and lejos(B.evaluate(DE,'Ana'),a2)<.4,[lejos(b0,mov),lejos(B.evaluate(DE,'Ana'),a2)])
    # sin municipales mientras tanto: una multa abre un panel y para el juego
    A.evaluate("MUN.limpia();AJ.mun=0;0")
    # pasajeros
    for g,l in ((B,1.7),(C,-1.7)):
        q=g.evaluate(DE,'Ana'); g.evaluate(JUNTO,[q['x'],q['z'],q['y'],1,A.evaluate('PL.ya'),l,0]); m.paso(.5); lab=g.evaluate("Game.near&&Game.near.lab"); g.evaluate("IN.act=1;0"); m.paso(1); ver('sube de pasajero: '+('Beto' if g is B else 'Cleo'),lab=='Subir con Ana' and g.evaluate("PL.mode==='copi'&&AMI.va===[...SALA.G.values()].find(p=>p.f.n==='Ana').id"),[lab,g.evaluate(YO_)])
    ver('cada uno en su asiento',B.evaluate('AMI.as')!=C.evaluate('AMI.as') and A.evaluate("AMI.en().every(p=>p.a.m===3&&p.a.v[0]===SALA.id)&&AMI.lleno()"),[B.evaluate('AMI.as'),C.evaluate('AMI.as'),A.evaluate(DE,'Beto')])
    A.evaluate("IN.keys.s=1;0"); m.paso(2.6); A.evaluate("IN.keys.s=0;0"); vi=lejos(a2,B.evaluate(YO_)); A.evaluate("IN.keys[' ']=1;0"); m.paso(2.4); A.evaluate("IN.keys[' ']=0;0"); m.paso(.6); a3=A.evaluate(YO_); ver('viajan con ella',vi>3 and all(lejos(g.evaluate(YO_),a3)<.4 for g in (B,C)),[vi,[lejos(g.evaluate(YO_),a3) for g in (B,C)]])
    for _ in range(6):
        A.evaluate("IN.time=1;0"); m.paso(1.2)
        if A.evaluate('PL.era')==2: break
        A.evaluate("IN.keys.w=1;0"); m.paso(1); A.evaluate("IN.keys.w=0;0"); m.paso(1)
    m.paso(1); ver('y cambian de siglo con ella',A.evaluate('PL.era')==2 and all(g.evaluate("PL.era===2&&PL.mode==='copi'") for g in (B,C)),[g.evaluate(YO_) for g in T])
    A.evaluate("IN.keys[' ']=1;0"); m.paso(1.5); A.evaluate("IN.keys[' ']=0;0"); m.paso(.5); B.evaluate("IN.act=1;0"); m.paso(1); b=B.evaluate(YO_); ver('Beto baja',b['m']=='pie' and .5<lejos(b,A.evaluate(YO_))<6 and B.evaluate('!insideSolid(PL.era,PL.x,PL.z,PL.y+.05)'),b)
    A.evaluate("IN.act=1;0"); m.paso(1.6); L=[g.evaluate('k=>{const c=COC[k];return{x:c.x,z:c.z,e:c.era,due:c.due||0}}',k) for g in T]; ver('Ana deja el vehículo y queda en el mismo sitio para todos',A.evaluate('!YO') and all(q['e']==2 and lejos(q,L[0])<.4 and not q['due'] for q in L) and C.evaluate("PL.mode==='pie'"),L)
    # saludar y bocina
    for g in T: g.evaluate("()=>{if(PL.era!==1){PL.era=1;SIGLO.pon(1)}PORT.pon();PL.busy=0;PL.x+=[0,3,-3][['Ana','Beto','Cleo'].indexOf(AJ.nombre)];0}")
    m.paso(1); C.evaluate("dispatchEvent(new KeyboardEvent('keydown',{key:'g'}));0"); m.paso(.5); ver('se ve el saludo de Cleo',A.evaluate(DE,'Cleo')['di']=='¡Hola!' and A.evaluate("$('nombres').textContent.includes('¡Hola!')"),[A.evaluate(DE,'Cleo'),A.evaluate("$('nombres').textContent")])
    # empujar un vehículo aparcado
    j=A.evaluate("(()=>{const i=COC.findIndex(c=>c.tipo===2&&!c.fila&&c.era===1),c=COC[i];c.vx=Math.sin(c.ya)*4;c.vz=Math.cos(c.ya)*4;c.sqv=1;return i})()"); m.paso(3); L=[g.evaluate('i=>({x:COC[i].x,z:COC[i].z,o:COC[i].o0.x,mv:!!COC[i].mv})',j) for g in T]; ver('un aparcado empujado se mueve para todos',L[0]['mv'] and abs(L[0]['x']-L[0]['o'])+1>1 and all(lejos(q,L[0])<.1 for q in L),L)
    A.evaluate("AJ.mun=1;0")
    # municipales de otro
    A.evaluate("sube(COC.find(c=>c.fila&&c.tipo===0));MUN.falta('golpes',1.01);0")
    for _ in range(12):
        m.paso(1)
        if B.evaluate(DE,'Ana')['U']: break
    ver('se ve a los municipales que siguen a Ana',B.evaluate(DE,'Ana')['U']>=1,[A.evaluate('[MUN.e,MUN.U.length]'),B.evaluate(DE,'Ana')]); A.evaluate("if(UI.modal)MUN.paga();MUN.limpia();baja();0")
    # pillapilla
    A.evaluate("UI.ve('pausa');0"); clic(A,'sala'); clic(A,'spilla'); m.paso(1); it=[g.evaluate('JUE.it') for g in T]; ver('empieza el pillapilla',all(g.evaluate("JUE.j==='pilla'") for g in T) and len(set(it))==1 and not A.evaluate('UI.modal'),it)
    ids={g.evaluate('SALA.id'):g for g in T}; q=ids[it[0]]; o=next(g for g in T if g is not q); m.paso(3.2); r=o.evaluate(YO_); q.evaluate(JUNTO,[r['x'],r['z'],r['y'],1,0,.9,0]); m.paso(1.2); it2=[g.evaluate('JUE.it') for g in T]; ver('la pasa al tocar',len(set(it2))==1 and it2[0]!=it[0],[it,it2]); m.paso(1.2); ver('y con tres segundos de ventaja',[g.evaluate('JUE.it') for g in T]==it2); m.paso(2.4); ver('pasados, se la pueden devolver',len({g.evaluate('JUE.it') for g in T})==1 and A.evaluate('JUE.sq')>=3,A.evaluate('JUE.sq'))
    for g in T: g.evaluate("JUE.hasta=performance.now()+900;0")
    m.paso(2.4); L=[g.evaluate("UI.modal&&UI.p==='res'&&JUE.fin.L.map(q=>q[2]).join()") for g in T]; ver('gana quien menos la ha llevado, y todos ven lo mismo',len(set(L))==1 and L[0] and len(L[0].split(','))==3,L)
    for g in T: clic(g,'sigue')
    # carrera
    B.evaluate("UI.ve('pausa');0"); clic(B,'sala'); clic(B,'scarrera'); m.paso(1.6); L=[g.evaluate("({j:JUE.j,t:YO&&YO.tipo,x:PL.x,z:PL.z,n:JUE.d&&JUE.d.n,solo:YO&&!insideSolid(PL.era,YO.x,YO.z,YO.y+.05)})") for g in T]; ver('todos a la salida, con el mismo vehículo y separados',all(q['j']=='carrera' and q['t']==L[0]['t'] and q['n']==L[0]['n'] and q['solo'] for q in L) and min(lejos(L[0],L[1]),lejos(L[0],L[2]),lejos(L[1],L[2]))>2.5,L)
    for g in T: g.evaluate("IN.keys.w=1;0")
    m.paso(1); ver('nadie sale antes de tiempo',all(g.evaluate("JUE.espera()&&Math.abs(YO.v)<.3") for g in T),[g.evaluate('[JUE.espera(),YO.v]') for g in T]); m.paso(5); M=[g.evaluate("({x:PL.x,z:PL.z,e:JUE.espera()})") for g in T]; ver('y salen',sum(not q['e'] and lejos(q,l)>2.5 for q,l in zip(M,L))>=2,M) # van rectos: pueden haberse parado ya contra una casa
    for g in T: g.evaluate("IN.keys.w=0;0")
    META="()=>{const d=JUE.d;Object.assign(YO,{x:d.x,y:d.y+.1,z:d.z,vx:0,vz:0,v:0});0}"; C.evaluate(META); m.paso(1.2); A.evaluate(META); m.paso(1.2); B.evaluate(META); m.paso(1.6)
    L=[g.evaluate("UI.modal&&UI.p==='res'&&JUE.fin.L.map(q=>q[2]).join()") for g in T]; ver('la llegada es la misma en las tres pantallas',L==['Cleo,Ana,Beto']*3,L)
    for g in T: clic(g,'sigue')
    # irse y volver
    C.evaluate("UI.ve('pausa');0"); clic(C,'sala'); clic(C,'ssale'); m.paso(1.5); ver('Cleo se va',A.evaluate('SALA.G.size')==1 and not C.evaluate('SALA.dentro()'))
    clic(C,'sala') if C.evaluate("UI.p!=='sala'") else None; C.evaluate("c=>{document.getElementById('cod').value=c}",cod); clic(C,'sentra'); m.paso(3.5); L=[g.evaluate('i=>({x:COC[i].x,z:COC[i].z})',j) for g in T]; ver('al volver, se entera de lo que se ha movido',A.evaluate('SALA.G.size')==2 and all(lejos(q,L[0])<.1 for q in L),L)
    # quien conduce cierra la pestaña con alguien dentro
    A.evaluate("if(!YO)sube(COC.find(c=>c.fila&&c.tipo===0));0"); B.evaluate("if(YO)baja();0"); m.paso(1); B.evaluate("AMI.sube(AMI.C.find(c=>c.ami&&AMI.nombre(c.due)==='Ana'));0"); m.paso(.8); va=B.evaluate(YO_)['m']
    A.evaluate(CIERRA); del m.P['Ana']; m.paso(2.5); ver('si quien conduce cierra, Beto se queda de pie',va=='copi' and B.evaluate("PL.mode==='pie'&&!PL.hide&&!AMI.va&&!insideSolid(PL.era,PL.x,PL.z,PL.y+.05)"),[va,B.evaluate(YO_)]); ver('si Ana cierra, sigue mandando otro',B.evaluate('SALA.G.size')==1 and (B.evaluate('SALA.mando()')!=C.evaluate('SALA.mando()')),[B.evaluate('SALA.G.size'),B.evaluate('SALA.mando()'),C.evaluate('SALA.mando()')])
    # quien manda en la sala tiene la pestaña dormida: los demás acaban igual
    X=next(g for g in (B,C) if not g.evaluate('SALA.mando()')); X.evaluate("UI.ve('pausa');0"); clic(X,'sala'); clic(X,'spilla'); m.paso(1); X.evaluate("JUE.hasta=performance.now()+300;0"); D=dict(m.P); m.P={q:g for q,g in D.items() if g is X}; m.paso(5.2); m.P=D; ver('si quien manda se duerme, el pillapilla acaba igual',X.evaluate("UI.modal&&UI.p==='res'&&JUE.fin.L.length===2"),X.evaluate('[UI.p,JUE.j]'))
    # con el enlace: la portada ofrece entrar, después de elegir personaje
    X.evaluate("AMI.vacia();SALA.sale();0"); X.wait_for_timeout(500); X.goto(X.url+'&sala='+cod); X.wait_for_function('window.READY===true',timeout=120000,polling=300); t=X.evaluate("UI.p+' '+(document.querySelector('[data-f=svoy]')||{}).textContent"); X.evaluate("document.querySelector('[data-av=\"4\"]').click()"); clic(X,'svoy'); m.paso(3.5); o=next(g for g in (B,C) if g is not X); ver('con el enlace se entra desde la portada',t=='portada Entrar en la sala '+cod[:3]+' '+cod[3:] and X.evaluate("UI.p==='sala'&&SALA.G.size===1") and o.evaluate("[...SALA.G.values()].map(p=>p.f.a).join()")=='4',[t,X.evaluate('[UI.p,SALA.G.size]'),o.evaluate("[...SALA.G.values()].map(p=>[p.f.n,p.f.a])")])
    ver('sin errores',not m.err,m.err[:4]); print(f'{ok} bien, {len(mal)} mal'); m.b.close()
sys.exit(1 if mal else 0)
