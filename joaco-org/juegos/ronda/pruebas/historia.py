"""Juega la historia entera saltando de meta en meta. Uso: python3 pruebas/historia.py [misión inicial, 0-8]"""
from banco import *
JS='''()=>{window.T=(n,d=.033)=>{for(let i=0;i<n;i++)tick(d,16,false)};window.log=[];
window.tp=(x,z,y)=>{placeSafe(x,z,y);PL.busy=0};
window.st=()=>({m:Game.S.m,s:Game.S.s,k:Game.step()&&Game.step().k,era:PL.era,modal:UI.modal,race:!!Game.race,x:+(PL.x+OX).toFixed(1),y:+PL.y.toFixed(1),z:+(PL.z+OZ).toFixed(1),near:Game.near&&Game.near.lab});0}'''
def f(pg):
    pg.evaluate(JS)
    pg.evaluate('()=>{Game.S=DEF();$("hud").hidden=false;Game.start(false);Game.S.ast=true;Game.S.m=START;Game.mkStep();T(20)}'.replace('START',sys.argv[1] if len(sys.argv)>1 else '0')); pg.evaluate('()=>T(5)');
    last=None; t0=time.time(); shots=0
    while time.time()-t0<88:
        s=pg.evaluate('st()')
        if s['k'] is None: print('FIN',s); break
        key=(s['m'],s['s'])
        if key!=last:
            print(s); last=key; n=0
        n+=1
        if n>(16 if s['k']=='race' else 7): print('ATASCO',s); break
        k=s['k']
        # en la posición del objetivo
        r=pg.evaluate('''()=>{const q=Game.step(),t=Game.target();if(UI.dl){for(let i=0;i<30&&UI.dl;i++)UI.nextLine();T(12);return 'dialogo'}
          if(PUZ.on){PUZ.solve();return 'puzle'}
          if(!t)return 'sin objetivo';const e=q.era||(q.n&&FIJ[q.n].era)||t.era;if(e&&PL.era!==e){PL.era=e;eraNow(e);UI.hud()}
          if(Game.race){const r=Game.race;T(80);if(!Game.race)return 'fin?';const a=r.p[r.i];if(r.q.fly){PL.mode='glide';PL.x=a[0];PL.y=a[1];PL.z=a[2];PL.gv=12;T(1)}else{PL.x=a[0];PL.z=a[2];PL.y=a[1]-1;if(PL.horse){PL.horse.x=PL.x}T(2)}return 'aro '+r.i}
          if(q.k==='go'&&q.mina){tp(t.x,t.z,MINA.bot+.1);T(12);return 'mina '+PL.y.toFixed(1)}
          if(q.torre){if(PL.torre){T(10);const l=Game.near&&Game.near.lab;Game.action();return 'cielo '+l}tp(t.x+3,t.z+3);T(6);Game.torre(true);return 'torre'}
          const s=freeSpot(PL.era,t.x+(q.n?1.4:0),t.z+(q.n?.9:0),t.y,8)||[t.x,t.z];tp(s[0],s[1],deckY(PL.era,s[0],s[1])??undefined);T(14);const nr=Game.near&&Game.near.lab;if(nr&&q.k!=='take')Game.action();T(4);return 'cerca: '+nr+' y='+PL.y.toFixed(1)+' ty='+t.y.toFixed(1)+' d='+Math.hypot(t.x-PL.x,t.z-PL.z).toFixed(1)}''')
        print('   ',r)
        if r in('puzle','torre') or CIN(pg): time.sleep(.6)
        pg.evaluate('()=>T(6)')
def CIN(pg): 
    c=pg.evaluate('!!CAM.cine')
    if c: pg.evaluate('()=>T(700)')
    return c
session(f,w=640,h=360)
