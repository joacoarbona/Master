"""Superhéroes: un robot se pone cada traje, vuela con los mandos, usa los poderes y hace las seis hazañas.
   python3 heroes.py [vuelo | hazanas [id,id] | azar]"""
from banco import *
URL='file://'+str(AQUI.parents[2]/'public/ronda-libre/index.html')
JS='''window.velo=velo=f=>f();
window.mandos=(k={})=>{IN.jumpHeld=!!k.s;IN.keys={};for(const q of['w','a','d','x'])if(k[q])IN.keys[q]=1;if(k.at)IN.keys.s=1;if(k.co)IN.keys.Shift=1};
window.T=(n,k)=>{for(;n>0;n--){mandos(k);tick(1/30,33,false)}mandos()};
/* h: cuál de los HEROES; en negativo, un personaje sin traje */
window.VISTE=h=>{const D=HEROES[h];AJ.av=PL.av=D?D.av:-h;if(D)AJ.tra[D.av]=TRAJES[D.av].indexOf(h)};
window.SAL=(h,e,X,Y,alt)=>{const p=PL;if(HAZ.a)HAZ.deja();if(UI.modal)UI.cierra();HER.mon=HER.bo=null;HER.bail=0;HER.on=false;VISTE(h);p.mode='pie';p.era=e;SIGLO.pon(e);placeSafe(X-OX,Y-OZ,alt);p.busy=0;T(4)};
/* un vuelo hacia un sitio, como lo haría una persona: gira hacia él y, si se queda parado, sube */
window.pilota=(A,prisa)=>{const p=PL,dx=A.x-p.x,dz=A.z-p.z,d=Math.hypot(dx,dz),w=wrapA(Math.atan2(dx,dz)-p.ya),dy=A.y-.9-p.y,k={};k.w=Math.abs(w)<.9&&!(d<16&&Math.abs(w)>.5);if(w>.14)k.a=1;if(w<-.14)k.d=1;if(d<5&&Math.abs(dy)>1.2){k.w=false;k[dy>0?'s':'x']=1}if(prisa&&d>30&&Math.abs(w)<.3)k.co=1;return k};
window.HACE=(id,h,prisa,lim=400)=>{const d=HAZ.de(id),p=PL,o={id,h,ok:false,mal:''};if(HAZ.a)HAZ.deja();if(UI.modal)UI.cierra();VISTE(h);HAZ.empieza(d);let t=0,q=0,lx=p.x,lz=p.z,ly=p.y,tr=0,ll=0;while(t<lim){t+=1/30;const a=HAZ.a;if(!a){o.mal=o.mal||'se ha cortado';break}
   let k={};if(a.f===1){const b=HAZ.blanco(a);if(b)k=pilota(b,prisa);if(q>1.4&&q<3&&!(b&&dist2(b.x,b.z,p.x,p.z)<14))k={s:1};if(p.mode==='pie'){k={s:1};if(p.on)IN.jp=1}}mandos(k);tick(1/30,33,false);if(a.f===2&&!o.ok){o.ok=true;o.t=a.t;o.m=HAZ.fin.m;o.mon=HAZ.fin.g}
   if(a.f===1){if(Math.hypot(p.x-lx,p.y-ly,p.z-lz)>3){lx=p.x;ly=p.y;lz=p.z;q=0}else q+=1/30;if(q>5){o.mal='parado en '+[(p.x+OX).toFixed(0),(p.z+OZ).toFixed(0),p.y.toFixed(0)]+' va por '+a.i+'/'+a.n;break}if(CASAS.dentro)tr++}
   if(o.ok&&UI.modal&&UI.p==='premio'){o.panel=true;break}}mandos();o.i=HAZ.a?HAZ.a.i+'/'+HAZ.a.n:'';if(UI.modal)UI.cierra();return o};0'''
ok=0;mal=[]
def ver(n,c,x=''):
    global ok
    if c: ok+=1; print('  bien ',n,x if x!='' else '')
    else: mal.append(n); print('  MAL  ',n,x)
que=sys.argv[1] if len(sys.argv)>1 else ''
N=['Stick','Sol','Turbo','Aqua','Escarcha']
def f(pg):
    err=[]; pg.on('pageerror',lambda e:err.append(str(e)[:300]))
    pg.evaluate("for(let i=0;i<6;i++)tick(1/30,33,false);document.querySelector('[data-f=entra]').click();tick(1/30,33,false);0"); pg.evaluate(JS)
    if que in('','vuelo'):
        for av in range(5):
            r=pg.evaluate("""av=>{SAL(av,1,540,1015);const p=PL,o={};UI.key('v');o.traje=HER.on&&HER.h()===av;const y0=p.y;IN.jp=1;T(70,{s:1});o.sube=+(p.y-y0).toFixed(1);o.vuela=p.mode==='glide';T(90,{w:1,co:1});o.v=+HER.vf.toFixed(1);o.tope=HER.D().v;let n=0;while(p.mode==='glide'&&n++<400)T(1,{x:1});o.pisa=p.mode==='pie'&&p.on&&Math.abs(p.y-groundY(1,p.x,p.z,p.y+.3,.5))<.1;UI.key('v');if(av===3){o.otro=HER.on&&HER.D().n==='Sol';UI.key('v')}else o.otro=true;o.fuera=!HER.on;return o}""",av)
            ver(f"{N[av]} se pone el traje, sube, corre, baja y se lo quita",r['traje'] and r['vuela'] and r['sube']>20 and r['v']>r['tope']*.97 and r['pisa'] and r['fuera'] and r['otro'],r)
        r=pg.evaluate("""()=>{SAL(0,1,592,1085,44);const p=PL;HER.on=true;p.mode='glide';p.on=false;p.ya=CAM.yaw=Math.PI+.02;let g=0,y1=0;const h=HER.golpe;HER.golpe=()=>g++;let n=0;while(p.z+OZ>985&&n++<400){T(1,{w:1});if(Math.abs(p.z+OZ-1009.7)<6)y1=Math.max(y1,p.y)}HER.golpe=h;return{pasa:p.z+OZ<=985,alto:+y1.toFixed(0),golpes:g}}""")
        ver('por debajo del Puente Nuevo sin rozar',r['pasa'] and r['alto']<74 and not r['golpes'],r)
        # vuelos al azar, a ver si se mete en algún sitio
        r=pg.evaluate("""()=>{const R=RNG(5),o={fot:0,suelo:0,muro:0,roca:0,nan:0,ej:[]};for(let v=0;v<30;v++){const e=v%2+1,av=v%5,X=640+R()*560,Y=850+R()*320;SAL(av,e,X,Y,118+R()*20);const p=PL;HER.on=true;p.mode='glide';p.on=false;p.y+=2;p.ya=R()*6.28;let k={};if(v%4===3&&av)HER.poder(1);for(let i=0;i<1100;i++){if(i%24===0){const q=R();k={w:R()<.92?1:0,s:q<.16?1:0,x:q>.55?1:0,a:R()<.25?1:0,d:R()<.25?1:0,co:R()<.5?1:0};if(R()<.02&&av)HER.poder(1)}T(1,k);if(UI.modal)UI.cierra();if(p.mode==='pie'&&p.on&&R()<.1){IN.jp=1;k={s:1}}if(!(p.x===p.x&&p.y===p.y)){o.nan++;break}if(p.mode!=='glide')continue;o.fot++;const y=p.y+.9;let q='';if(hAt(p.x,p.z)>p.y+.95)q='suelo';else if(insideSolid(p.era,p.x,p.z,y,.1))q='muro';else if(RISCO.mide(p.x,p.z,y).d<-.35)q='roca';if(q){o[q]++;if(o.ej.length<8)o.ej.push([q,p.era,+(p.x+OX).toFixed(1),+(p.z+OZ).toFixed(1),+p.y.toFixed(1),HER.mon?HER.mon.k:''])}}}return o}""")
        ver('dieciocho minutos de vuelo al azar sin meterse en nada',r['nan']==0 and r['suelo']+r['muro']+r['roca']<r['fot']*.001,r)
        for av,n in((0,'pastilla'),(1,'balón'),(3,'agua'),(4,'nieve')):
            r=pg.evaluate("""av=>{const L=CAMPANAS.filter(c=>c[3]!==2),so=c=>Math.min(...L.filter(q=>q!==c).map(q=>dist2(q[0],q[2],c[0],c[2]))),c=L.slice().sort((a,b)=>so(b)-so(a))[av%3+(av>2?2:0)],i=CAMPANAS.indexOf(c);delete AJ.vis['cp'+i];const m0=AJ.mon;SAL(av,1,c[0]+OX+30,c[2]+OZ,c[1]);HER.on=true;PL.mode='glide';PL.on=false;PL.ya=-Math.PI/2;HER.cd=[0,0];HER.poder(0);const n=TIRO.L.length;T(100);return{tira:n,da:!!AJ.vis['cp'+i],mon:AJ.mon-m0}}""",av)
            ver(('el ' if av in(1,3) else 'la ')+n+' da en la campana',r['tira']==1 and r['da'] and r['mon']==3,r)
        r=pg.evaluate("""()=>{SAL(0,1,946,1121);HER.on=true;T(60);const c=NPC[1].arr.filter(a=>a.live).sort((a,b)=>dist2(a.x,a.z,PL.x,PL.z)-dist2(b.x,b.z,PL.x,PL.z))[0];if(!c)return{no:1};placeSafe(c.x+2,c.z);HER.cd=[0,0];HER.poder(1);T(2);const n=NPC[1].arr.filter(a=>a.live&&a.baila>0).length;T(120);return{bailan:n,sigue:HER.bail<=0&&HER.on}}""")
        ver('Stick pone a bailar a quien tiene cerca',r.get('bailan',0)>0 and r['sigue'],r)
        r=pg.evaluate("""()=>{SAL(1,1,606,1060,12);const p=PL;HER.on=true;p.mode='glide';p.on=false;p.ya=CAM.yaw=.45;HER.cd=[0,0];HER.poder(1);const o={mon:HER.mon&&HER.mon.k};T(60,{w:1});let m=0;for(let i=0;i<60;i++){T(1,{w:1});m=Math.max(m,Math.abs(p.y-HER.suelo(p.x,p.z,p.y+.5,.9)-1.05))}o.flota=+m.toFixed(2);const y=p.y;T(12,{w:1,s:1});o.salta=+(p.y-y).toFixed(1);T(40,{w:1});HER.poder(1);o.baja=!HER.mon;return o}""")
        ver('Sol monta el delfín, que nada y salta',r['mon']=='delfin' and r['flota']<2.6 and r['salta']>1.5 and r['baja'],r)
        r=pg.evaluate("""()=>{SAL(2,1,946,1121);const p=PL,o={};HER.on=true;T(60);const c=NPC[1].arr.filter(a=>a.live&&ceilY(1,a.x,a.z,a.y+1)>1e3).sort((a,b)=>dist2(a.x,a.z,p.x,p.z)-dist2(b.x,b.z,p.x,p.z))[0];placeSafe(c.x+3,c.z);HER.cd=[0,0];const y=p.y;HER.poder(0);T(34);o.arriba=+(p.y-y).toFixed(0);o.elige=HER.bo&&HER.bo.f;T(12);HER.poder(0);T(2);let s=0;for(let i=0;i<40;i++){T(1);s=Math.max(s,NPC[1].arr.filter(a=>a.sal).length)}o.saltan=s;o.pisa=p.mode==='pie'&&p.on;T(130);HER.cd=[0,0];placeSafe(480-OX,1005-OZ);p.ya=CAM.yaw=1.57;HER.poder(1);o.mon=HER.mon&&HER.mon.k;let v=0;for(let i=0;i<60;i++){T(1,{w:1});v=Math.max(v,HER.vf)}o.v=+v.toFixed(0);T(720);o.acaba=!HER.mon;return o}""")
        ver('Turbo cae como un cohete y saca el coche',r['arriba']>25 and r['elige']==1 and r['saltan']>0 and r['pisa'] and r['mon']=='bolido' and r['v']>30 and r['acaba'],r)
        r=pg.evaluate("""()=>{const o={};for(const[h,k]of[[3,'ola'],[4,'hielo']]){SAL(h,1,606,1060,12);const p=PL,q=o[k]={};HER.on=true;p.mode='glide';p.on=false;p.ya=CAM.yaw=.45;HER.cd=[0,0];HIELO.L.length=0;HER.poder(1);q.mon=HER.mon&&HER.mon.k;T(60,{w:1});let m=0;for(let i=0;i<60;i++){T(1,{w:1});m=Math.max(m,Math.abs(p.y-HER.suelo(p.x,p.z,p.y+.5,.9)-MONTA[k].h))}q.flota=+m.toFixed(2);q.placas=HIELO.L.length;const y=p.y;let g=0;for(let i=0;i<14;i++){T(1,{w:1,s:1});g=Math.max(g,HER.mon.gi)}q.salta=+(p.y-y).toFixed(1);q.gira=+g.toFixed(1);HER.poder(1);q.baja=!HER.mon;T(5);tick(1/30,33,true);for(let i=0;i<260;i++)tick(1/30,33,false);HIELO.pinta(8);q.quedan=HIELO.L.length;
          SAL(h,1,470,1005);p.ya=CAM.yaw=1.57;HER.on=true;HER.cd=[0,0];HER.poder(1);let v=0;for(let i=0;i<70;i++){T(1,{w:1});v=Math.max(v,HER.vf)}q.calle=+v.toFixed(0);for(let i=0;i<14;i++){T(1,{w:1,s:1});g=Math.max(g,HER.mon?HER.mon.gi:0)}q.gira=+g.toFixed(1);T(720);q.acaba=!HER.mon}return o}""")
        ver('Aqua surfea por el río y por la calle, y salta',r['ola']['mon']=='ola' and r['ola']['flota']<2.6 and r['ola']['salta']>1.5 and r['ola']['baja'] and r['ola']['calle']>18 and r['ola']['acaba'],r['ola'])
        ver('Escarcha hiela el río, gira al saltar y el hielo se derrite',r['hielo']['mon']=='hielo' and r['hielo']['flota']<2.6 and r['hielo']['placas']>20 and r['hielo']['salta']>1.5 and r['hielo']['gira']>1 and r['hielo']['baja'] and r['hielo']['quedan']==0 and r['hielo']['calle']>20 and r['hielo']['acaba'],r['hielo'])
        r=pg.evaluate("""()=>{const o=[];for(let i=0;i<14;i++){const X=700+i*36,Y=1000+(i*53%150);SAL(i%5,1+i%2,X,Y,112);const p=PL,e=p.era;HER.on=true;p.mode='glide';p.on=false;T(20,{w:1});viaja();T(4,{w:1});o.push(p.era===3-e&&SIGLO.e===3-e&&p.mode==='glide'&&!insideSolid(p.era,p.x,p.z,p.y+.9));T(90)}return o}""")
        ver('catorce cambios de siglo en el aire',all(r),r if not all(r) else '')
        r=pg.evaluate("""()=>{const o={};SAL(-3,1,540,1015);UI.key('v');o.adulto=HER.on;SAL(0,1,540,1015);HER.pon();const c=COC.find(c=>c.era===1&&!c.due);sube(c);o.coche=HER.on;baja();SAL(0,1,534,1030);const C=CASAS.V.parador,q=C.k.W(0,6);const D=C.puerta;placeSafe(D[0],D[2],D[1]);HER.on=true;p=PL;for(const c of C.cosas){placeSafe(c.x,c.z,c.y+.05);T(3);if(CASAS.dentro&&HER.bajoTecho())break}IN.jp=1;T(40,{s:1});o.dentro=CASAS.dentro&&CASAS.dentro.id;o.techo=PL.mode;return o}""")
        ver('sin traje para los mayores ni al volante, y en casa no se vuela',not r['adulto'] and not r['coche'] and r['dentro']=='parador' and r['techo']=='pie',r)
    if que in('','hazanas'):
        ids=sys.argv[2].split(',') if len(sys.argv)>2 else pg.evaluate("HAZANAS.map(d=>d.id)")
        for i in ids:
            for av in range(5):
                r=[pg.evaluate("([i,a,p])=>HACE(i,a,p)",[i,av,pr]) for pr in(0,1)]
                ver(f"{i} con {N[av]}",all(q['ok'] and q.get('panel') for q in r),[(q.get('t'),q.get('m'),q['mal']) for q in r])
        if len(sys.argv)<3:
            r=pg.evaluate("""()=>{const L=JSON.parse(localStorage.getItem('ronda-libre'));return{haz:Object.keys(L.haz).length,tiempos:Object.values(L.haz).every(q=>q.t.every(t=>t>10)),oro:!!L.vis.oro,mon:L.mon}}""")
            ver('todo queda guardado, y con los seis oros la estela es dorada',r['haz']==6 and r['tiempos'] and r['oro'] and r['mon']>=240,r)
            r=pg.evaluate("""()=>{const o={};AJ.av=PL.av=0;HAZ.empieza(HAZ.de('almenaras'));T(130);o.va=HAZ.a.f;T(480);o.apagada=!!HAZ.a.ap;const b=HAZ.blanco(HAZ.a);PL.x=b.x;PL.z=b.z;PL.y=b.y-.9;T(2);o.otra=!HAZ.a.ap;UI.open();o.pausa=UI.h_pausa().includes('dejahaz');UI.toca({target:{closest:()=>({dataset:{f:'dejahaz'}})}});o.fuera=!HAZ.a;o.fuegos=HAZ.de('almenaras').B.filter(b=>b.q.on).length;return o}""")
            ver('la antorcha se apaga, se vuelve a encender y la hazaña se puede dejar',r['va']==1 and r['apagada'] and r['otra'] and r['pausa'] and r['fuera'] and r['fuegos']==0,r)
    if que in('','azar'):
        # teclas, mandos y botones de los menús al tuntún: nada debe romperse
        r=pg.evaluate("""n=>{const R=RNG(+new Date%1e5),o=[],p=PL,K=['v','1','2','q','e','p','h','g','m',' ','Escape','Enter','ArrowDown','ArrowRight','r','f','v','1','2','e'],C={};let er=0;const ay=(q,f)=>{try{f()}catch(e){er++;if(o.length<4)o.push(q+': '+e.message+' '+(e.stack||'').split('\\n').slice(1,3).join(' < ').slice(0,260))}},paso=()=>ay('tick',()=>tick(1/30,33,false));
         for(let s=0;s<n;s++){const k=K[R()*K.length|0];ay('tecla '+k,()=>dispatchEvent(new KeyboardEvent('keydown',{key:k})));for(let i=0;i<1+R()*6;i++)paso();ay('tecla '+k,()=>dispatchEvent(new KeyboardEvent('keyup',{key:k})));if(UI.modal&&R()<.5){const B=[...document.querySelectorAll('#menu button')].filter(b=>!b.disabled&&!/screa|sentra|sinvita|svoy|borra/.test(b.dataset.f||'')),b=B[R()*B.length|0];if(b)ay('botón '+(b.dataset.f||b.textContent.slice(0,12)),()=>b.click())}
          mandos({w:R()<.7,a:R()<.2,d:R()<.2,s:R()<.3,x:R()<.1});for(let i=0;i<R()*20;i++)paso();const m=HAZ.a?'hazaña':HER.on?'traje':'sin traje';C[m]=(C[m]||0)+1;if(p.x!==p.x||p.y!==p.y){o.push('posición perdida');er++;break}}mandos();if(UI.modal)UI.cierra();return{er,o,C}}""",2000)
        ver('dos mil teclas y botones al azar sin un solo fallo',r['er']==0,r)
    ver('sin errores',not err,err[:3]); print(ok,'de',ok+len(mal))
session(f,320,200,url=URL)
