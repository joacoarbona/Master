"""Banco de pruebas: abre el juego en Chrome sin bucle automático y lo mueve paso a paso con tick().
   python3 pruebas/banco.py '{"tajo":{"p":[600,1135,74,1],"t":[600,1010,63,1],"h":17.7,"era":1,"fov":43}}'
   p = cámara y t = a dónde mira: [x, y, altura sobre el suelo] del plano, o altura absoluta con un 1 al final; h = hora."""
import sys,json,time,os
from pathlib import Path
AQUI=Path(__file__).resolve().parent; JUEGO='file://'+str(AQUI.parents[2]/'public/ronda/index.html'); CAPTURAS=AQUI/'capturas'; CAPTURAS.mkdir(exist_ok=True)
CHROME=os.environ.get('CHROME') # ruta de Chrome; sin ella, el de Playwright
from playwright.sync_api import sync_playwright
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--autoplay-policy=no-user-gesture-required']
SHOT='''window.shot=(o)=>{const e=o.era||1;Game.on=false;document.getElementById('cartel').hidden=true;document.getElementById('hud').hidden=true;cam.clearViewOffset();eraNow(e);PL.era=e;if(o.h!==undefined)setHour(o.h,true);cam.fov=o.fov||60;cam.updateProjectionMatrix();
const P=(a)=>{const x=a[0]-OX,z=a[1]-OZ;return V3(x,a[3]?a[2]:hAt(x,z)+a[2],z)};const p=P(o.p),t=P(o.t);cam.position.copy(p);cam.lookAt(t);const d=t.clone().sub(p).setY(0).normalize();sunFollow(p.clone().addScaledVector(d,o.sd||45),o.ext||75,2048);UN.uT.value=o.T||5;
updateVeg(p,e,true,QL.hi,QL.far);_lt=0;updateLOD(p,.8);updateLamps(t,e);updateGrass(p.clone().addScaledVector(d,16),e);PL.x=p.x;PL.z=p.z;PL.y=hAt(p.x,p.z);for(let i=0;i<(o.np||0);i++)updateNPC(.05,PL,e);updateHorses(.05,PL,e);LIVE.update(0);for(const k in PM)PM[k].m.count=0;
for(const e2 of[1,2])for(const m of eraG[e2].children)if(m.userData.m==='iron'||m.userData.m==='reja'){const sc=m.geometry.boundingSphere;m.visible=dist2(sc.center.x,sc.center.z,p.x,p.z)-sc.radius<150}
R.info.autoReset=false;R.info.reset();POST.render();const r={calls:R.info.render.calls,tris:R.info.render.triangles};R.info.autoReset=true;return r};0'''
def quiet(m):
    t=m.text
    if 'GPU stall' in t or 'fonts.g' in t or 'ERR_' in t: return
    print('  ·',t[:900])
def session(fn,w=960,h=540,url=JUEGO,touch=False,dpr=1):
    with sync_playwright() as p:
        b=p.chromium.launch(**({'executable_path':CHROME} if CHROME else {}),args=ARGS)
        cx=b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,device_scale_factor=dpr); pg=cx.new_page()
        pg.on('console',quiet); pg.on('pageerror',lambda e: print('  !!',str(e)[:1200], (e.stack or '')[:700]))
        # sin bucle automático: el banco de pruebas marca el paso
        pg.add_init_script('window.__raf=[];const _r=window.requestAnimationFrame.bind(window);window.__auto=false;window.requestAnimationFrame=f=>window.__auto?_r(f):0;')
        pg.goto(url); t=time.time()
        while time.time()-t<120:
            if pg.evaluate('window.READY===true'): break
            time.sleep(.2)
        print('carga',round(time.time()-t,1),'s'); time.sleep(.6)
        pg.evaluate(SHOT)
        try: fn(pg)
        finally: b.close()
def run(shots,**k):
    def f(pg):
        for n,o in shots.items():
            r=pg.evaluate('o=>shot(o)',o); pg.screenshot(path=str(CAPTURAS/f'{n}.png')); print(n,r)
    session(f,**k)
if __name__=='__main__': run(json.loads(sys.argv[1]))
