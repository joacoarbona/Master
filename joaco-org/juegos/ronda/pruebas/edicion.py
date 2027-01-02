"""Botón «Buscar actualizaciones» de los tres juegos: con la última, con una nueva, sin conexión y con el service worker de la web.
   python3 edicion.py"""
import http.server,threading,tempfile,shutil,json,functools
from banco import *
WEB=AQUI.parents[2]/'public'; ok=0; mal=[]
def ver(n,c,x=''):
    global ok
    if c: ok+=1; print('  bien ',n)
    else: mal.append(n); print('  MAL  ',n,x)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def end_headers(self): self.send_header('Cache-Control','public, max-age=0, must-revalidate'); super().end_headers()
T=Path(tempfile.mkdtemp()); J=['ronda','ronda-libre','ronda-karts']
for j in J: (T/j).mkdir(); [shutil.copy(WEB/j/f,T/j/f) for f in('index.html','edicion.json')]
shutil.copy(WEB/'sw.js',T/'sw.js'); (T/'index.html').write_text('<title>x</title>'); (T/'favicon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg"/>')
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(T))); threading.Thread(target=S.serve_forever,daemon=True).start(); U=f'http://127.0.0.1:{S.server_port}/'
ABRE={'ronda':"Game.S=DEF();Game.start(true);UI.tab='ajustes';UI.open('ajustes');0",'ronda-libre':"UI.ve('ajustes');0",'ronda-karts':"PAN.ve('ajustes');0"}
with sync_playwright() as p:
    b=p.chromium.launch(**({'executable_path':CHROME} if CHROME else {}),args=ARGS); cx=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True); pg=cx.new_page(); err=[]; pg.on('pageerror',lambda e:err.append(str(e)[:200]))
    pg.add_init_script('window.__raf=[];window.requestAnimationFrame=f=>0;')
    pg.goto(U); pg.evaluate("navigator.serviceWorker.register('/sw.js').then(()=>navigator.serviceWorker.ready).then(()=>0)"); pg.wait_for_timeout(800)
    for j in J:
        def listo():
            pg.wait_for_function('window.READY===true',timeout=60000,polling=200); pg.wait_for_timeout(400); pg.evaluate(ABRE[j])
        fila=lambda: pg.evaluate("()=>{const e=document.querySelector('[data-nueva]');return e?[e.querySelector('small').textContent,e.querySelector('button').textContent]:null}")
        toca=lambda ms=1100: (pg.evaluate("document.querySelector('[data-nueva] button').click()"),pg.wait_for_timeout(ms))
        pg.goto(U+j+'/'); listo(); f0=fila(); ver(j+': la fila está en Ajustes y dice el día',f0 and f0[0].startswith('Es la del ') and f0[1]=='Buscar actualizaciones',f0)
        toca(); ver(j+': si es la última, lo dice',fila()[0].startswith('Tienes la última'),fila())
        # una edición nueva en la web
        h=(T/j/'index.html').read_text(encoding='utf-8'); e=json.loads((T/j/'edicion.json').read_text()); n={**e,'id':'0123456789','dia':'2027-02-03T09:15Z'}
        (T/j/'index.html').write_text(h.replace(json.dumps(e,separators=(',',':')),json.dumps(n,separators=(',',':'))),encoding='utf-8'); (T/j/'edicion.json').write_text(json.dumps(n))
        toca(); f=fila(); ver(j+': si hay otra, la ofrece',f[0].startswith('Hay una nueva, del 3 de febrero') and f[1]=='Actualizar ahora',f)
        pg.screenshot(path=str(CAPTURAS/f'edicion_{j}.jpg'),type='jpeg',quality=84)
        pg.evaluate('window.__vieja=1'); toca(300)
        try: pg.wait_for_function('!window.__vieja',timeout=20000,polling=200)
        except Exception: pass
        listo(); ver(j+': al actualizar se abre la nueva y se dice',pg.evaluate('EDICION.id')=='0123456789' and pg.evaluate("document.body.innerText.includes('Juego actualizado')"),pg.evaluate('EDICION.id'))
        cx.set_offline(True); toca(); ver(j+': sin conexión no promete nada',fila()[0].startswith('No se ha podido'),fila()); cx.set_offline(False)
        toca(); ver(j+': y al volver la conexión, sí',fila()[0].startswith('Tienes la última'),fila())
        ver(j+': no deja copias de la consulta',pg.evaluate("caches.open('joaco-v1').then(c=>c.keys()).then(k=>k.filter(r=>r.url.includes('edicion.json')).length)")<=1)
    ver('sin errores',not err,err[:3]); b.close()
S.shutdown(); shutil.rmtree(T); print(ok,'de',ok+len(mal))
