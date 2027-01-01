"""Tres personas hablando en una sala, con un micrófono de mentira que pita y el servidor de mensajería de salas.py.
   python3 salas_voz.py [libre|karts]   Antes: npm run ronda"""
import sys,time,salas
from salas import *
JUEGO=sys.argv[1] if len(sys.argv)>1 else 'libre'
salas.ARGS+=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']
ok=0; mal=[]
def ver(t,si,dato=''):
    global ok
    if si: ok+=1
    else: mal.append(t)
    print('  bien ' if si else '  MAL  ',t,dato if not si else '',flush=True)
# lo que se oye de una persona: energía que ha llegado por el enlace directo
OYE="""async id=>{const l=HABLA.L.get(id);if(!l||!l.rx)return -1;let e=0;(await l.rx.getStats()).forEach(s=>{if(s.type==='inbound-rtp')e=s.totalAudioEnergy||0});return e}"""
ENL="[...HABLA.L.values()].map(l=>[l.id,l.ok,l.via,l.pc&&l.pc.connectionState,l.int])"
VIGILA="()=>{window.VI={};clearInterval(window.VT);window.VT=setInterval(()=>{for(const i of HABLA.hab)VI[i]=(VI[i]||0)+1;const h=$('hablan').textContent;if(h)VI.txt=h},60);0}"
with sync_playwright() as p:
    m=Mesa(p,['Ana','Beto','Cleo'],JUEGO); A,B,C=m.P.values(); T=(A,B,C)
    for g in T: g.context.grant_permissions(['microphone'],origin='http://localhost:8124')
    ver('fuera de la sala no hay botón de micrófono',A.evaluate("$('bMic').hidden&&HABLA.vale()"))
    if JUEGO=='karts':
        for g in T: g.evaluate("PAN.modo='sala';PAN.ve('sala');SALA.ficha=RED.ficha();0")
    A.evaluate("SALA.crea()"); m.paso(1.2); cod=A.evaluate('SALA.cod')
    for g in (B,C): g.evaluate('c=>SALA.entra(c)',cod)
    m.paso(2); a,b,c=[g.evaluate('SALA.id') for g in T]
    ver('en la sala, micrófono apagado y altavoz puesto',all(g.evaluate("!$('bMic').hidden&&HABLA.mic===0&&HABLA.oir===1&&SALA.G.size===2&&[...SALA.G.values()].every(p=>p.vz&&!p.vz[0]&&p.vz[1])") for g in T))
    ver('y sin enlaces mientras nadie hable',all(g.evaluate('HABLA.L.size')==0 for g in T))
    # Ana enciende el micrófono desde la pantalla de la sala
    if JUEGO=='libre': A.evaluate("UI.ve('sala')")
    for g in T: g.evaluate(VIGILA)
    A.evaluate("document.querySelector('#menu [data-z=mic]').click()"); t0=time.time()
    while time.time()-t0<12 and not all(g.evaluate("i=>{const l=HABLA.L.get(i);return !!(l&&l.ok)}",a) for g in (B,C)): m.paso(.3)
    ver(f'Ana habla y los otros dos enlazan con ella ({time.time()-t0:.1f} s)',all(g.evaluate("i=>{const l=HABLA.L.get(i);return l&&l.ok===1&&l.via===1&&HABLA.L.size===1}",a) for g in (B,C)),[g.evaluate(ENL) for g in T])
    e0=[g.evaluate(OYE,a) for g in (B,C)]; m.paso(3); e1=[g.evaluate(OYE,a) for g in (B,C)]
    ver('le llega la voz a los dos',all(y>x>=0 for x,y in zip(e0,e1)),[e0,e1])
    ver('y suena',all(g.evaluate("i=>{const q=HABLA.L.get(i).au;return !q.paused&&!q.muted&&q.isConnected}",a) for g in (B,C)))
    ver('se ve quién habla',all(g.evaluate("i=>(VI[i]||0)>0&&/Ana/.test(VI.txt||'')",a) for g in (B,C)) and A.evaluate('(VI.yo||0)>0'),[g.evaluate('VI') for g in T])
    ver('la música se aparta mientras tanto',B.evaluate("(()=>{AU.unlock();HABLA.baja(true);return !!HABLA.gb})()"))
    # Beto también habla: vale el mismo enlace
    k=A.evaluate('i=>HABLA.L.get(i).k',b); B.evaluate("$('bMic').click()"); m.paso(5)
    e0=A.evaluate(OYE,b); m.paso(2.5); e1=A.evaluate(OYE,b)
    ver('Beto contesta por el mismo enlace',e1>e0>=0 and A.evaluate('i=>HABLA.L.get(i).k',b)==k,[e0,e1])
    ver('y Cleo oye a los dos',C.evaluate("HABLA.L.size===2&&[...HABLA.L.values()].every(l=>l.ok)"),C.evaluate(ENL))
    ver('lo ven en la lista',C.evaluate("[...SALA.G.values()].every(p=>HABLA.como(p)==='con micrófono'&&HABLA.callar(p).includes('Silenciar'))"))
    # silenciar a uno y apagar el altavoz
    C.evaluate("i=>HABLA.toca('c:'+i)",a); ver('Cleo silencia solo a Ana',C.evaluate("([a,b])=>HABLA.L.get(a).au.muted&&!HABLA.L.get(b).au.muted",[a,b])); C.evaluate("i=>HABLA.toca('c:'+i)",a)
    C.evaluate("HABLA.toca('oir')"); m.paso(1.2); ver('sin altavoz no oye a nadie, y los demás lo saben',C.evaluate("[...HABLA.L.values()].every(l=>l.au.muted)&&!HABLA.hab.size") and A.evaluate('i=>SALA.G.get(i).vz[1]',c)==0)
    m.paso(13); ver('y al rato se sueltan los enlaces que sobran',C.evaluate('HABLA.L.size')==0 and A.evaluate('HABLA.L.size')==1,[g.evaluate(ENL) for g in T])
    C.evaluate("HABLA.toca('oir')"); m.paso(5); ver('lo vuelve a poner y los oye',C.evaluate("HABLA.L.size===2&&[...HABLA.L.values()].every(l=>l.ok&&!l.au.muted)"),C.evaluate(ENL))
    # se rompe un enlace por un lado
    B.evaluate('i=>{HABLA.L.get(i).pc.close();0}',a); m.paso(7); ver('si se corta, vuelve solo',A.evaluate('i=>HABLA.L.get(i).ok',b)==1 and B.evaluate('i=>HABLA.L.get(i).ok',a)==1,[g.evaluate(ENL) for g in T])
    # hay enlace pero no sale nada
    B.evaluate('i=>{const l=HABLA.L.get(i);window.K0=l.k;l.tx.replaceTrack(null);0}',a); m.paso(13); e0=A.evaluate(OYE,b); m.paso(2.5); e1=A.evaluate(OYE,b); ver('si hay enlace pero no sale la voz, se rehace',e1>e0>=0 and B.evaluate('i=>HABLA.L.get(i).k!==K0',a),[e0,e1,B.evaluate(ENL)])
    # apagar de verdad
    A.evaluate("window.PISTA_=HABLA.pista();0"); A.keyboard.press('b'); m.paso(1.5); ver('al apagarlo con la B, el micrófono se suelta',A.evaluate("HABLA.mic===0&&!HABLA.st&&PISTA_.readyState==='ended'&&!$('bMic').classList.contains('on')"),A.evaluate("[HABLA.mic,!!HABLA.st,PISTA_&&PISTA_.readyState,$('bMic').className]"))
    B.evaluate(VIGILA); m.paso(2.5); ver('y deja de oírse',B.evaluate("i=>!VI[i]&&SALA.G.get(i).vz[0]===0",a),B.evaluate('VI'))
    if JUEGO=='karts':
        # en carrera
        A.evaluate("RED.lanza(false)"); m.paso(7); ver('en carrera sigue habiendo voz y botón',all(g.evaluate("CAR.modo==='sala'&&!$('hud').hidden&&$('bMic').offsetWidth>0") for g in T) and A.evaluate('i=>HABLA.L.get(i).ok',b)==1)
        C.evaluate("PAN.pausa()"); ver('y están los dos botones en la pausa',C.evaluate("document.querySelectorAll('#pausa [data-z]').length")==2); C.evaluate("PAN.pausa()")
    # Cleo se va y vuelve
    C.evaluate("SALA.sale();0"); ver('al salir de la sala se corta todo, al momento',C.evaluate("HABLA.L.size===0&&HABLA.mic===0&&$('bMic').hidden&&!document.querySelector('audio')")); C.evaluate('c=>SALA.entra(c)',cod); m.paso(6)
    ver('al volver, oye a quien ya estaba hablando',C.evaluate("i=>{const l=HABLA.L.get(i);return !!(l&&l.ok)}",b),C.evaluate(ENL))
    # una red que no deja conectar: la voz va por la sala
    for g in T: g.evaluate("HABLA.ICE.iceTransportPolicy='relay';HABLA.cuelga();0")
    m.paso(1); c=C.evaluate('SALA.id')
    for g in (B,C): g.evaluate("window.NV=0;{const f=HABLA.vr;HABLA.vr=function(p,o){NV++;return f.call(this,p,o)}}0")
    A.evaluate("HABLA.micro(true)"); m.paso(9)
    for g in (B,C): g.evaluate(VIGILA); g.evaluate('NV=0;0')
    t0=time.time(); m.paso(4); s=time.time()-t0
    ver('sin conexión directa, la voz va por la sala',all(g.evaluate("i=>{const l=HABLA.L.get(i);return l.via===2&&!l.ok&&l.nu>0&&(VI[i]||0)>0}",a) for g in (B,C)),[[g.evaluate(ENL),g.evaluate('[NV,VI,!!AU.cx]')] for g in (B,C)])
    r=B.evaluate('NV')/s; ver(f'sin pasarse de mensajes ({r:.1f} por segundo)',0<r<=10.5,r)
    for g in T: g.evaluate("delete HABLA.ICE.iceTransportPolicy;for(const l of HABLA.L.values()){l.tk=-1e9;l.int=0}0")
    m.paso(6); ver('en cuanto se puede, vuelve a ir directa',all(g.evaluate("i=>HABLA.L.get(i).ok",a)==1 for g in (B,C)) and A.evaluate('!HABLA.wk'),[g.evaluate(ENL) for g in T])
    # calidad de los trozos
    snr=A.evaluate("""()=>{const n=12000,s=new Int16Array(n);for(let i=0;i<n;i++)s[i]=6000*(Math.sin(i*.11)+.6*Math.sin(i*.31+1)+.4*Math.sin(i*.77))*(.6+.4*Math.sin(i*.002));const e={p:0,x:0},r=vozDe(vozA(s,e),0,0);let a=0,b=0;for(let i=400;i<n;i++){a+=s[i]*s[i];const d=s[i]-r[i]*32768;b+=d*d}return 10*Math.log10(a/b)}""")
    ver(f'los trozos se entienden ({snr:.0f} dB)',snr>18,snr)
    # sin permiso
    C.evaluate("navigator.mediaDevices.getUserMedia=()=>Promise.reject(Object.assign(new Error,{name:'NotAllowedError'}));0"); C.evaluate('HABLA.micro(true)'); ver('sin permiso, lo dice y sigue apagado',C.evaluate("HABLA.mic===0&&!HABLA.pide&&/permiso/.test(HABLA.err)"))
    ver('sin errores',not m.err,m.err[:4]); print(f'\n{ok} bien, {len(mal)} mal'); m.b.close()
sys.exit(1 if mal else 0)
