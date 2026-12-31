"""Dos o tres personas en la misma sala, con un servidor de mensajería de mentira dentro de la prueba.
   python3 salas.py [karts|libre]   (CHROME=/ruta/a/chrome si no está el de Playwright). Antes: npm run ronda"""
import os,sys,time,json
from playwright.sync_api import sync_playwright
AQUI=os.path.dirname(os.path.abspath(__file__)); WEB=os.path.join(AQUI,'../../../public')
CON=[]
def largo(b,i):
    m=1;n=0
    while True:
        if i>=len(b): return None,None
        x=b[i];i+=1;n+=(x&127)*m;m*=128
        if not x&128: return n,i
def servidor(ws):
    c={'ws':ws,'subs':set(),'buf':b'','adios':None,'bien':False}; CON.append(c)
    def reparte(t,raw):
        for o in list(CON):
            if t in o['subs']:
                try: o['ws'].send(raw)
                except Exception: pass
    def llega(m):
        if isinstance(m,str): return
        c['buf']+=m; b=c['buf']; p=0
        while len(b)-p>=2:
            n,i=largo(b,p+1)
            if n is None or len(b)-i<n: break
            h=b[p]; d=b[i:i+n]; raw=b[p:i+n]; p=i+n; t=h>>4
            if t==1:
                k=10; L=(d[k]<<8)|d[k+1]; k+=2+L
                if d[7]&4: L=(d[k]<<8)|d[k+1]; a=d[k+2:k+2+L].decode(); k+=2+L; L=(d[k]<<8)|d[k+1]; c['adios']=(a,d[k+2:k+2+L])
                ws.send(bytes([0x20,2,0,0]))
            elif t==8:
                k=2;q=0
                while k<len(d): L=(d[k]<<8)|d[k+1]; c['subs'].add(d[k+2:k+2+L].decode()); k+=3+L; q+=1
                ws.send(bytes([0x90,2+q])+d[0:2]+bytes(q))
            elif t==3: L=(d[0]<<8)|d[1]; reparte(d[2:2+L].decode(),raw)
            elif t==12: ws.send(bytes([0xD0,0]))
            elif t==14: c['bien']=True
        c['buf']=b[p:]
    def fin(code=None,reason=None):
        if c in CON: CON.remove(c)
        if c['adios'] and not c['bien']:
            t,w=c['adios']; e=t.encode(); cu=bytes([len(e)>>8,len(e)&255])+e+w; n=len(cu); lb=[]
            while True:
                x=n%128; n//=128
                if n: x|=128
                lb.append(x)
                if not n: break
            reparte(t,bytes([0x30]+lb)+cu)
    ws.on_message(llega); ws.on_close(fin)
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--autoplay-policy=no-user-gesture-required']
class Mesa:
    """varias páginas con el bucle a mano: todas avanzan a la vez"""
    def __init__(s,p,quien,juego='karts',w=640,h=360):
        s.b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=ARGS); s.P={}; s.err=[]; html=open(os.path.join(WEB,'ronda-'+juego,'index.html'),encoding='utf8').read()
        for q in quien:
            cx=s.b.new_context(viewport={'width':w,'height':h}); g=cx.new_page(); g.on('pageerror',lambda e,q=q:s.err.append(q+': '+str(e))); g.on('console',lambda m,q=q:m.type=='error' and 'ERR_' not in m.text and '404' not in m.text and print('   ·',q,m.text[:500]))
            g.route('http://localhost:8124/**',lambda r:r.fulfill(body=html,content_type='text/html') if '.' not in r.request.url.split('?')[0].split('/')[-1] else r.fulfill(status=404,body=''))
            g.route_web_socket('ws://localhost:8883/mqtt',servidor); g.add_init_script("window.requestAnimationFrame=()=>0;try{localStorage.setItem('ronda-"+juego+"',JSON.stringify({nombre:'"+q+"',cal:1}))}catch(e){}")
            g.goto(f'http://localhost:8124/ronda-{juego}/?servidor=ws://localhost:8883/mqtt'); s.P[q]=g
        for g in s.P.values():
            g.wait_for_function('window.READY===true',timeout=120000,polling=300)
            # Playwright se rompe si un cable se cierra sin decir el código
            g.evaluate("{const f=Cable.prototype.cierra;Cable.prototype.cierra=function(){const w=this.w;if(w){const c=w.close.bind(w);w.close=(a,b)=>c(a||1000,b||'')}f.call(this)};0}")
    def paso(s,seg,d=1/20):
        """avanza en tiempo real para que los relojes de red y los del juego vayan a la par"""
        t0=time.time(); u={q:t0 for q in s.P}
        while time.time()-t0<seg:
            for q,g in s.P.items(): n=time.time(); g.evaluate('d=>tick(Math.min(.05,d),33,false)',n-u[q]) if n-u[q]<.05 else g.evaluate('d=>{for(let k=0;k<d;k+=.04)tick(Math.min(.04,d-k),33,false)}',min(.6,n-u[q])); u[q]=n
            s.P[next(iter(s.P))].wait_for_timeout(8)
