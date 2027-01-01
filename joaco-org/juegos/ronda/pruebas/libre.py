"""Pruebas de Ronda a tu aire, sobre banco.py. Antes: npm run ronda. Chrome propio: CHROME=/usr/bin/google-chrome
   python3 libre.py conduce [minutos]     sube y baja de los seis, conduce (10 min) y cambia de siglo en marcha
   python3 libre.py tajo                  se lanza a tope contra el borde del Tajo desde todos los puntos, en las dos épocas
   python3 libre.py encargos [id,id]      completa los diez encargos (o los que se digan) con los mandos, y comprueba que la partida se guarda
   python3 libre.py persecucion           los municipales: la multa, las tres maneras de despistarlos y si llegan a cualquier calle
   python3 libre.py pantallas              todos los paneles, en 22 tamaños de pantalla: que nada quede cortado ni fuera
   python3 libre.py foto X Y RUMBO ÉPOCA TIPO [segundos]   foto del juego con ese vehículo ahí (TIPO: 0 a 5; -1 a pie)
   Las fotos van a capturas/."""
from banco import *
URL='file://'+str(AQUI.parents[2]/'public/ronda-libre/index.html')
# el robot: conduce con cuidado hacia un punto de su ruta, rodea lo que encuentra y da marcha atrás si se queda
ROBOT='''window.ROB={P:[],i:0,m:{g:0,a:0,f:0,h:0},met:0,re:0,qu:0,ne:0,gruas:[],caidas:0,on:true,vmax:13,
 ruta(e,x,z,al){const V=red(e).V;let s=0,m=1e9;for(const q of RED[e].S)for(const[v,p]of[[q.a,q.p[0]],[q.b,q.p[q.p.length-1]]]){const d=dist2(p[0],p[1],x,z);if(d<m){m=d;s=v}}
  const D=new Map([[s,0]]),P=new Map,H=[[0,s]];while(H.length){H.sort((a,b)=>a[0]-b[0]);const[d,u]=H.shift();if(d>D.get(u))continue;for(const q of V.get(u)){const v=q.a===u?q.b:q.a,n=d+q.l;if(n<(D.get(v)??1e9)){D.set(v,n);P.set(v,[u,q]);H.push([n,v])}}}
  let t=s,b=0;const K=[...D.keys()];for(let k=0;k<14;k++){const c=K[Math.random()*K.length|0],d=D.get(c);if(d>b&&d<1500){b=d;t=c;if(d>250&&k>3)break}}const o=[];while(t!==s){const[u,q]=P.get(t);o.unshift(q.a===u?q.c:q.c.slice().reverse());t=u}this.P=o.flat();this.i=0},
 // si repite en el mismo sitio, recula cada vez más y al final en recto, y deja de esperar a la gente, que se aparta sola
 atras(c,g){this.rn=dist2(c.x,c.z,this.rx??1e9,this.rz??1e9)<8?(this.rn||0)+1:0;this.rx=c.x;this.rz=c.z;this.re=1.3+clamp(this.rn-2,0,3)*.7;this.rg=this.rn%3===2?0:g;this.ne++},
 lee(dt){const c=YO,m=this.m,e=c.era;m.g=m.a=m.f=m.h=0;if(this.re>0){this.re-=dt;m.f=1;m.g=this.rg;return m}if(!this.P.length||this.i>=this.P.length-2){if(this.fija)return m;this.ruta(e,c.x,c.z);if(!this.P.length)return m}
  let b=1e9;for(let k=Math.max(0,this.i-3);k<Math.min(this.P.length,this.i+14);k++){const d=dist2(...this.P[k],c.x,c.z);if(d<b){b=d;this.i=k}}if(b>70&&!this.fija){this.P=[];return m}
  const v=Math.abs(c.v),mi=r=>{let k=this.i,l=0;while(k<this.P.length-1&&l<r){l+=dist2(...this.P[k],...this.P[k+1]);k++}return this.P[k]},A=mi(3.2+v*.42),B=mi(8+v),bn=Math.abs(wrapA(Math.atan2(B[0]-c.x,B[1]-c.z)-c.ya)),T=cara(c),I=Math.max(1,this.i),J=Math.min(I+1,this.P.length-1),dr=Math.atan2(this.P[J][0]-this.P[I-1][0],this.P[J][1]-this.P[I-1][1]),O=(TRA.O||[]).filter(o=>o[3]!==c&&o[4]===e&&(o[2]>.3||!(this.rn>1))&&dist2(o[0],o[1],c.x,c.z)<18);let g=99,mej=A,mc=1e9;
  for(const of of[-.9,0,.9,-1.8,1.8,2.7,-2.7]){const X=A[0]+Math.cos(dr)*of,Z=A[1]-Math.sin(dr)*of,L=dist2(X,Z,c.x,c.z)||1,ux=(X-c.x)/L,uz=(Z-c.z)/L;let co=Math.abs(of+.9)*.6,gg=99;for(let t=1;t<=L+3;t++){const x=c.x+ux*t,z=c.z+uz*t,p=pushOut(e,x,z,c.y+.2,T.rc+.1,1.2,T.paso);if(dist2(p[0],p[1],x,z)>.02){co+=t<L?14:3;break}}
    for(const o of O){const dx=o[0]-c.x,dz=o[1]-c.z,f=dx*ux+dz*uz,l=Math.abs(dx*uz-dz*ux);if(f>-.5&&f<16&&l<T.an+o[2]+.18){co+=30-f;gg=Math.min(gg,f-T.L/2-o[2])}}if(co<mc){mc=co;mej=[X,Z];g=gg}}
  m.g=clamp(-wrapA(Math.atan2(mej[0]-c.x,mej[1]-c.z)-c.ya)*2.1,-1,1);const vm=Math.min(clamp(this.vmax-bn*9,3,20),Math.sqrt(14*Math.max(0,g-.8)));if(v<vm-.4)m.a=1;else if(v>vm+1.2)m.f=1;if(vm<.6&&v>.3)m.f=1;if(this.fin!==undefined){const r=this.fin,q=Math.sqrt(Math.max(0,9*(r-1.6)));if(v>q+.3){m.a=0;m.f=v>q+1.5?1:.5}if(r<2.4){m.a=0;if(v>.25)m.f=1;else m.h=1}}
  this.tq=(this.tq||0)+dt;if(this.tq>1.8){const q=dist2(c.x,c.z,this.ax??1e9,this.az??1e9);this.tq=0;this.ax=c.x;this.az=c.z;if(q<.5&&m.a&&g>2.5){this.atras(c,-m.g||1);return m}}
  if(v<.5){this.qu+=dt;if(this.qu>(g<2.5?5:1.6)){this.qu=0;this.atras(c,-m.g||(Math.random()<.5?1:-1))}}else this.qu=Math.max(0,this.qu-dt*2);return m}};
{const l=leeCoche;leeCoche=dt=>{const m=l(dt);return ROB.on?Object.assign(m,ROB.lee(dt)):m};const g=grua;grua=()=>{const c=YO||PL;ROB.gruas.push([Math.round(c.x+OX),Math.round(c.z+OZ),+c.y.toFixed(1),c.era]);return g()};
 window.anda=(s,d=1/30)=>{for(let t=0;t<s-1e-6;t+=d){const x=PL.x,y=PL.y,z=PL.z,e=PL.era;tick(d,33,false);const r=dist2(x,z,PL.x,PL.z);if(r<5)ROB.met+=r;if(PL.y<y-2.5&&PL.era===e)ROB.caidas++;if(PL.x!==PL.x)throw Error('posición perdida')}}};0'''
ok=0; mal=[]
def ver(n,c,x=''):
    global ok
    if c: ok+=1; print('  bien ',n,x if x!='' else '')
    else: mal.append(n); print('  MAL  ',n,x)
def entra(pg):
    pg.evaluate("for(let i=0;i<10;i++)tick(1/30,33,false);document.querySelector('[data-f=entra]').click();tick(1/30,33,false)"); pg.evaluate(ROBOT)
# se pone de pie junto a un vehículo aparcado, sin estar dentro de nada
JUNTO='''c=>{const T=cara(c),s=Math.sin(c.ya),k=Math.cos(c.ya);for(const[l,f]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=c.x+k*l*(T.an+.9)+s*f*(T.L/2+.9),Z=c.z-s*l*(T.an+.9)+k*f*(T.L/2+.9),g=groundY(c.era,X,Z,c.y+.6,.6);if(!insideSolid(c.era,X,Z,g+.05)&&Math.abs(g-c.y)<1&&!hayCoche(c.era,X,Z,1.2,c)){PL.era=c.era;if(SIGLO.e!==c.era)SIGLO.pon(c.era);placeSafe(X,Z,g);return true}}return false}'''
def conduce(a):
    mins=float(a[0]) if a else 10
    def f(pg):
        err=[]; pg.on('pageerror',lambda e:err.append(str(e))); entra(pg); pg.evaluate("AJ.mun=0;0") # sin multas a mitad de la prueba
        # subir y bajar de los seis, con los botones de verdad
        for t in range(6):
            r=pg.evaluate('''t=>{const c=COC.find(c=>c.tipo===t&&c.era===1),j=('''+JUNTO+''')(c);ROB.on=false;anda(.4);const lab=Game.near&&Game.near.lab;IN.act=1;anda(.3);const sub=YO===c&&PL.mode==='coche',x=c.x,z=c.z;IN.keys.w=1;anda(1.8);IN.keys.w=0;const m=dist2(x,z,c.x,c.z);IN.act=1;anda(4);ROB.on=true;return{n:VEH[t].n,j,lab,sub,m:+m.toFixed(1),baja:!YO&&PL.mode==='pie'&&!insideSolid(1,PL.x,PL.z,PL.y+.05)&&dist2(PL.x,PL.z,c.x,c.z)<5}}''',t)
            ver('sube y baja: '+r['n'],r['sub'] and r['baja'] and r['m']>3,r)
        # arrancar cuesta arriba desde parado, en los dos siglos
        r=pg.evaluate('''()=>{ROB.on=false;AJ.mun=0;const o={n:0,mal:[]};for(let k=0;k<900&&o.n<48;k++){const e=o.n%2+1,t=(o.n>>1)%6,c=COC.find(c=>c.tipo===t&&c.fila),T=e===2?ANT[VEH[t].past]:VEH[t],R=red(e).S,p=R[Math.random()*R.length|0].p;if(caballo({era:e,tipo:t})){o.n++;continue}if(p.length<2)continue;
          let a=p[p.length>>1],b=p[(p.length>>1)-1];if(hAt(...b)<hAt(...a))[a,b]=[b,a];const w=Math.atan2(b[0]-a[0],b[1]-a[1]),s=Math.sin(w),q=Math.cos(w),cu=(hAt(a[0]+s*3,a[1]+q*3)-hAt(a[0]-s*3,a[1]-q*3))/6,y=hAt(...a);if(cu<.03||cu>.20||[0,1,2,3,4.5].some(d=>cabe(e,a[0]+s*d,a[1]+q*d,w,T,y+.6+d*cu)===null))continue;
          if(YO)baja();PL.era=e;SIGLO.pon(e);Object.assign(c,{era:e,x:a[0],z:a[1],y,ya:w,vx:0,vz:0,vy:0,v:0,w:0,suelo:true});/* solo la física: sin tráfico que se cruce */for(let i=0;i<30;i++)conduce(c,1/60,{g:0,a:0,f:0,h:1});const x=c.x,z=c.z;for(let i=0;i<100;i++)conduce(c,1/60,{g:0,a:1,f:0,h:0});const m=dist2(x,z,c.x,c.z);o.n++;if(m<1.5)o.mal.push([T.n,e,+(cu*100).toFixed(0)+' %',Math.round(x+OX),Math.round(z+OZ),+m.toFixed(1)])}if(YO)baja();ROB.on=true;return o}''')
        ver('arranca cuesta arriba desde parado',r['n']==48 and not r['mal'],r)
        # diez minutos por la ciudad, cambiando de vehículo
        pg.evaluate("AJ.mun=0;MUN.limpia();ROB.met=0;ROB.ne=0;ROB.gruas=[];ROB.caidas=0;0"); t0=time.time(); n=max(6,round(mins))
        for k in range(n): pg.evaluate('''([t,s])=>{if(YO){baja();anda(.2)}const L=COC.filter(c=>c.tipo===t&&c.era===1&&red(1).S.some(q=>dist2(...q.p[q.p.length>>1],c.x,c.z)<60)),c=L[Math.random()*L.length|0];sube(c);ROB.P=[];anda(s)}''',[k%6,mins*60/n])
        r=pg.evaluate("({km:+(ROB.met/1000).toFixed(2),gruas:ROB.gruas,caidas:ROB.caidas,marchaAtras:ROB.ne})"); ver(f'{mins:g} minutos conduciendo sin atascos ni caídas',not r['gruas'] and not r['caidas'] and r['km']>mins*.35,{**r,'segundos de prueba':round(time.time()-t0)})
        # cambio de siglo en marcha: de hoy al XV y vuelta, con cada vehículo y en sitios distintos
        r=pg.evaluate('''()=>{const o=[];for(let k=0;k<18;k++){if(YO){baja();anda(.2)}PL.era=1;SIGLO.pon(1);const L=COC.filter(c=>c.tipo===k%6&&c.era===1),c=L[k%L.length];sube(c);ROB.P=[];anda(4+k%5);const v=Math.abs(c.v),x=PL.x,z=PL.z;IN.time=1;anda(.1);const a=PL.era;let r={k,t:VEH[c.tipo].id,v:+v.toFixed(1),ida:a===2,modo:PL.mode,salto:+dist2(x,z,PL.x,PL.z).toFixed(0)};if(a===2){r.libre=!insideSolid(2,PL.x,PL.z,PL.y+.05);ROB.on=false;IN.keys.w=1;anda(2);r.sigue=+Math.hypot(PL.vx,PL.vz).toFixed(1);IN.keys.w=0;anda(1.5);IN.time=1;anda(.1);r.vuelta=PL.era===1;r.libre2=!insideSolid(1,PL.x,PL.z,PL.y+.05);ROB.on=true;ROB.P=[];const g=ROB.gruas.length;anda(6);r.gruas=ROB.gruas.length-g;r.modo2=PL.mode}else r.aviso=$('toast').textContent;o.push(r)}return o}''')
        van=[q for q in r if q['ida']]; ver('cambia de siglo conduciendo',len(van)>=12 and all(q['libre'] and q['vuelta'] and q['libre2'] and q['modo2']=='coche' and (q['modo']=='ride')==(q['t']=='moto') for q in van),f'{len(van)} de {len(r)}')
        for q in r:
            if not q['ida'] or not(q['libre'] and q.get('vuelta') and q.get('libre2')): print('      ',q)
        # nadie dentro de un coche, ni coches metidos en las casas
        r=pg.evaluate('''()=>{let d=0,m=0,n=0;PL.era=1;SIGLO.pon(1);sube(COC.find(c=>c.tipo===0&&c.era===1));ROB.P=[];for(let k=0;k<240;k++){anda(.25);TRA.avisa();for(const c of TRA.cerca){const T=cara(c);for(const a of NPC[1].arr)if(a.live&&a.y+(a.alto||0)<c.y+T.al*.7){const[l,f]=enCoche(c,a.x,a.z);if(Math.abs(l)<T.an-.15&&Math.abs(f)<T.L/2-.15&&Math.abs(a.y-c.y)<2)d++}}for(const c of TRA.L){n++;const T=cara(c),s=Math.sin(c.ya),k=Math.cos(c.ya);for(const l of[T.zf,T.zr]){const x=c.x+s*l,z=c.z+k*l,q=pushOut(1,x,z,c.y,T.rc-.25,1.2,.4);if(dist2(q[0],q[1],x,z)>.05){m++;break}}}}return{personasDentro:d,cochesEnMuro:m,muestras:n}}'''); ver('la gente se aparta y el tráfico cabe',r['personasDentro']<=2 and r['cochesEnMuro']<r['muestras']*.02,r)
        ver('sin errores',not err,err[:3]); print(ok,'de',ok+len(mal))
    session(f,320,200,url=URL)
# el mismo robot, haciendo encargos: habla, sube, sigue la estela, para, toca la bocina, cambia de siglo y hace fotos
RECADO='''window.CUMPLE=(id,max,foto)=>{const d=ENCARGOS.find(q=>q.id===id),o=ENC.sitioDe(d),R={id,t:0,pasos:0,siglos:0,bocina:0,fotos:0,errores:[]};ROB.on=false;ROB.gruas=[];if(YO)baja();if(PL.mode==='ride')apea();anda(.2);PL.era=d.e;SIGLO.pon(d.e);if(SIGLO.on)throw 1;
  const y=o.g.ya;let ok=0;for(const a of[0,.7,-.7,1.4,-1.4]){const x=o.g.x+Math.sin(y+a)*2,z=o.g.z+Math.cos(y+a)*2,g=groundY(d.e,x,z,o.g.y+.6,.6);if(!insideSolid(d.e,x,z,g+.05)){placeSafe(x,z,g);ok=1;break}}anda(.5);const lab=Game.near&&Game.near.lab;if(!/^Hablar/.test(lab||''))return{...R,mal:'no se puede hablar: '+lab+' '+ok};IN.act=1;anda(.1);if(UI.p!=='encargo'||!UI.modal)return{...R,mal:'no sale el encargo'};document.querySelector('[data-f=empieza]').click();anda(.2);
  let ux=1e9,uz=0,rod=0,rl=1;const m0=AJ.mon,suelta=()=>{IN.keys.w=IN.keys.Shift=0;ROB.on=false;ROB.fin=undefined},sigue=(r=0)=>{ // a pie o a caballo: camina por la estela
     const P=DEST.P;if(!P.length)return;let b=1e9,i0=0;for(let i=0;i<Math.min(P.length,30);i++){const q=dist2(...P[i],PL.x,PL.z);if(q<b){b=q;i0=i}}let j=i0,l=0;const v=PL.mode==='ride'?5:2.6;while(j<P.length-1&&l<v){l+=dist2(...P[j],...P[j+1]);j++}CAM.yaw=Math.atan2(P[j][0]-PL.x,P[j][1]-PL.z);
     // si hay un coche parado delante, lo rodea
     if(dist2(PL.x,PL.z,ux,uz)<.4&&IN.keys.w)rod=5;ux=PL.x;uz=PL.z;if(rod>0){rod--;CAM.yaw+=rl*(rod>2?1.5:.7);if(!rod)rl*=-1}CAM.man=1;IN.keys.w=1;IN.keys.Shift=PL.mode==='pie'?1:0};
  const maneja=(para)=>{if(PL.mode==='coche'){IN.keys.w=0;ROB.on=true;ROB.fija=1;ROB.P=DEST.P;ROB.i=0;ROB.fin=para?DEST.m:undefined}else{ROB.on=false;const D=DEST.d;if(para&&D&&DEST.m<(PL.mode==='ride'?2.4:1.4)){/* el camino acaba en la calle y el sitio puede estar a un lado */const l=dist2(D.x,D.z,PL.x,PL.z);CAM.yaw=Math.atan2(D.x-PL.x,D.z-PL.z);CAM.man=1;IN.keys.Shift=0;IN.keys.w=l>1&&l<6?1:0}else sigue()}};let esp=0,qx=0,qz=0,qt=0;
  while(ENC.a&&R.t<max){const m=ENC.meta(),a=ENC.a,s=a.s;R.pasos=a.i;if(foto&&foto(R))break;
    if(m.co){suelta();if(m.e!==PL.era){IN.time=1;R.siglos++}else if(YO||PL.mode==='ride'){IN.act=1}else if(Game.near&&/^Subir/.test(Game.near.lab)&&dist2(PL.x,PL.z,m.co.x,m.co.z)<5)IN.act=1;else sigue()}
    else if(m.e!==PL.era){if(esp<=0){const e=PL.era;IN.time=1;anda(.1);R.t+=.1;if(PL.era!==e){R.siglos++;esp=0}else{esp=2.5;R.errores.push('no cabe')}}else{esp-=.25;maneja(false)}}
    else if(s.t==='foto'){if(ENC.enSitio&&Math.hypot(PL.vx,PL.vz)<1.2){suelta();const x=a.l.a[0]-OX,z=a.l.a[1]-OZ;CAM.yaw=Math.atan2(x-PL.x,z-PL.z);CAM.man=1;anda(.4);R.t+=.4;const n=Game.near;if(n&&n.lab==='Hacer la foto'){IN.act=1;R.fotos++;anda(.1);tick(.0001,33,true);anda(1.2);R.t+=1.2}else if(n&&n.gira){CAM.yaw-=n.gira*.12}}else if(ENC.enSitio)suelta();else maneja(true)}
    else if(s.t==='cabra'&&a.cb&&dist2(a.cb.x,a.cb.z,PL.x,PL.z)<9){suelta();if(YO&&Math.abs(YO.v)<1){if(!a.cb.sal){Game.callHorse();R.bocina++}}else ROB.on=true,ROB.fin=0}
    else maneja(s.t!=='arcos');
    anda(.25);R.t+=.25;if(UI.modal&&UI.p==='falla'){R.mal='se acabó el tiempo';UI.cierra();break}
    qt+=.25;if(qt>=20){if(dist2(PL.x,PL.z,qx,qz)<3){R.quieto=(R.quieto||0)+1;R.errores.push('quieto en '+Math.round(PL.x+OX)+','+Math.round(PL.z+OZ)+' '+PL.mode+': '+m.n+', a '+Math.round(DEST.m)+' m'+(DEST.no?', sin camino':''));if(R.quieto>3)break;/* a pie, si un vehículo cierra la calle, se sube a él */if(PL.mode==='pie'&&!m.co&&s.t==='va'&&Game.near&&/^Subir/.test(Game.near.lab))IN.act=1}qt=0;qx=PL.x;qz=PL.z}}
  suelta();anda(1.8);R.t=Math.round(R.t);R.hecho=!!AJ.hec[id]&&!R.mal&&!ENC.a;R.monedas=AJ.mon-m0;R.gruas=ROB.gruas.length;R.panel=UI.modal?UI.p:'';if(ENC.a){R.mal=R.mal||'sin terminar: paso '+ENC.a.i+' '+(ENC.a.s&&ENC.a.s.x);ENC.deja()}if(UI.modal)UI.cierra();ROB.fija=0;return R};0'''
def encargos(a):
    ids=a[0].split(',') if a else None
    def f(pg):
        err=[]; pg.on('pageerror',lambda e:err.append(str(e)[:300])); entra(pg); pg.evaluate(RECADO); L=ids or pg.evaluate('ENCARGOS.map(d=>d.id)')
        for i in L:
            r=pg.evaluate('([i])=>CUMPLE(i,700)',[i]); ver(i,r.get('hecho') and r.get('panel')=='hecho',r)
        t=pg.evaluate("({hechos:ENC.hechos(),mon:AJ.mon,oro:AJ.com.includes(PINTURAS.length-1),fotos:Object.keys(FOTO.A).length})"); print('      ',t)
        if not ids:
            ver('los diez, con la pintura dorada',t['hechos']==10 and t['oro'],t)
            pg.reload(); t0=time.time()
            while time.time()-t0<120 and not pg.evaluate('window.READY===true'): time.sleep(.3)
            q=pg.evaluate("({hechos:ENC.hechos(),mon:AJ.mon,oro:AJ.com.includes(PINTURAS.length-1),fotos:Object.keys(FOTO.A).length})"); ver('la partida sigue ahí al volver',q==t,q)
        ver('sin errores',not err,err[:3]); print(ok,'de',ok+len(mal))
    session(f,320,200,url=URL)
# una persecución de principio a fin: se mete con el coche por la Alameda, le caen los municipales y acaba de una de las cuatro maneras
CAZA='''window.CAZA=(fin,max=170)=>{if(UI.modal)UI.atras();if(YO)baja();ENC.deja();DEST.quita();MUN.limpia(0);MUN.U.length=0;MUN.fin='';PL.era=1;SIGLO.pon(1);const c=COC.find(c=>c.fila&&c.tipo===0),ta=fin==='pintado',es=fin==='escondido'||fin==='multa',tl=TALLER.l,sg=cabe(1,tl.x-Math.sin(tl.ya)*24,tl.z-Math.cos(tl.ya)*24,tl.ya,VEH[0],tl.y+.5)===null?1:-1,x=ta?tl.x+Math.sin(tl.ya)*24*sg:(es?320:256)-OX,z=ta?tl.z+Math.cos(tl.ya)*24*sg:(es?996:1001)-OZ;Object.assign(c,{era:1,x,z,y:groundY(1,x,z,hAt(x,z)+1,1),ya:ta?tl.ya+(sg>0?Math.PI:0):es?Math.PI/2:0,vx:0,vz:0,v:0,col:VEH[0].col});delete AJ.pin[0];sube(c);const R={fin,t:0,estrellas:0,coches:0,muro:0,visto:0};
  const paso=s=>{anda(s);R.t+=s;R.estrellas=Math.max(R.estrellas,MUN.e);R.coches=Math.max(R.coches,MUN.U.length);if(MUN.ve)R.visto+=s;for(const u of MUN.U)if(insideSolid(1,u.x,u.z,u.y+.05)||u.y<hAt(u.x,u.z)-1)R.muro++},pul=k=>{IN.keys[k]=1};
  // el del taller empieza en su misma calle y el de esconderse, en una de paso, con las faltas ya puestas
  ROB.on=false;ROB.fin=undefined;ROB.fija=0;pul('w');if(ta||es){MUN.falta('golpes',1.01);if(ta){MUN.f=1.99;MUN.falta('golpes',.1)}}while(!MUN.e&&R.t<14)paso(.25);IN.keys.w=0;R.aviso=+R.t.toFixed(1);if(!MUN.e)return{...R,mal:'no salta el aviso'};const m0=AJ.mon;R.t=0;
  if(fin==='multa'){while(!UI.modal&&MUN.e&&R.t<max)paso(.25);R.panel=UI.p;R.debe=MUN.mu&&MUN.mu.paga;const b=document.querySelector('[data-f=multa]');if(b)b.click();R.pagado=m0-AJ.mon;R.bien=R.panel==='multa'&&R.pagado===R.debe&&R.debe===Math.min(m0,10*R.estrellas)&&!MUN.e&&!UI.modal;return R}
  ROB.on=true;ROB.vmax=15;ROB.P=[];
  if(fin==='siglo'){paso(5);while(MUN.e&&R.t<max){if(PL.era===1){IN.time=1;paso(.2);if(PL.era===1)paso(2)}else{ROB.on=PL.mode==='coche';paso(.25)}}R.alla=PL.era===2;ROB.on=true;paso(1);for(let i=0;i<12&&PL.era===2;i++){IN.time=1;paso(.2);if(PL.era===2)paso(1.5)}paso(4);R.vuelta=PL.era===1;R.bien=MUN.fin==='siglo'&&R.alla&&R.vuelta&&!MUN.e;return R}
  // huir es alejarse: de diez rutas, la que menos se acerca a ellos; y al perderlos de vista, quieto
  if(fin==='escondido'){let q=0,ru=0;const huye=()=>{let b=null,m=-1e9;for(let i=0;i<10;i++){ROB.ruta(1,c.x,c.z);const P=ROB.P;let l=0,d=1e9;for(let k=1;k<P.length&&l<110;k++){l+=dist2(...P[k-1],...P[k]);for(const u of MUN.U)d=Math.min(d,dist2(P[k][0],P[k][1],u.x,u.z))}if(d>m){m=d;b=P}}ROB.P=b||[];ROB.i=0;ru=6};while(MUN.e&&!UI.modal&&R.t<max){q=MUN.ve?0:q+.25;ru-=.25;const J=ROB.P[Math.min(ROB.i+9,ROB.P.length-1)];if(ru<=0&&(!J||ROB.i>ROB.P.length-6||MUN.U.some(u=>dist2(u.x,u.z,J[0],J[1])<dist2(u.x,u.z,c.x,c.z)&&dist2(u.x,u.z,c.x,c.z)<60)))huye();ROB.fin=q>2.5?0:undefined;paso(.25)}ROB.fin=undefined;R.panel=UI.modal?UI.p:'';R.bien=MUN.fin==='escondido'&&!UI.modal;return R}
  // al taller: si le ven al llegar, da otra vuelta
  const l=TALLER.l;let vu=0;AJ.mon=Math.max(AJ.mon,60);while(MUN.e&&!UI.modal&&R.t<max){if(vu>0){vu-=.25;ROB.fija=0;ROB.fin=undefined;if(vu<=0){ROB.P=[];DEST.quita()}}else{if(!DEST.d)DEST.pon({x:l.x,z:l.z,y:l.y,e:1,n:'Taller',ico:'taller',r:4,punto:1});if(!DEST.P.length)DEST.traza();ROB.fija=1;ROB.P=DEST.P;ROB.i=0;ROB.fin=DEST.m;const n=Game.near;if(n&&/^Pintar/.test(n.lab)){IN.act=1}else if(n&&/viendo/.test(n.lab)){vu=11;ROB.P=[]}}paso(.25)}
  R.panel=UI.modal?UI.p:'';if(UI.p==='garaje'&&UI.modal){document.querySelector('[data-pi="2"]').click();const b=document.querySelector('[data-f=compra]');if(b)b.click();document.querySelector('[data-f=sale]').click()}ROB.fija=0;ROB.fin=undefined;DEST.quita();R.color=c.col[0];R.bien=MUN.fin==='pintado'&&!MUN.e&&!UI.modal;return R};0'''
def persecucion(a):
    def f(pg):
        err=[]; pg.on('pageerror',lambda e:err.append(str(e)[:300])); entra(pg); pg.evaluate(CAZA); pg.evaluate("AJ.mon=45;AJ.vis={hola:1,sube:1};0")
        r=pg.evaluate("CAZA('multa')"); ver('si te paras, multa',r.get('bien') and not r['muro'],r)
        # huir es cosa de maña: el robot tiene hasta cuatro intentos por final
        for q in ('siglo','escondido','pintado'):
            for i in range(4):
                r=pg.evaluate('q=>CAZA(q)',q)
                if r.get('bien') or i==3: break
                print('       otra vez:',r)
            ver('se despistan: '+q,r.get('bien') and not r['muro'],r)
        r=pg.evaluate('''()=>{if(YO)baja();MUN.limpia(0);ENC.empieza(ENCARGOS[0]);MUN.falta('golpes',1.2);const a=MUN.e;ENC.deja();AJ.mun=0;MUN.falta('golpes',1.2);const b=MUN.e;AJ.mun=1;return[a,b]}'''); ver('con un encargo, o con los municipales quitados, no hay aviso',r==[0,0],r)
        # parado en doce calles al azar: ¿llegan?
        L=pg.evaluate('''()=>{const o=[];for(let k=0;k<12;k++){if(UI.modal)MUN.paga();if(YO)baja();MUN.limpia(0);MUN.U.length=0;TRA.vacia();const S=red(1).S.filter(q=>q.l>10),q=S[Math.random()*S.length|0],m=q.c[q.c.length>>1],a=q.c[0],y=deckY(1,...m)??hAt(...m),c=COC[0];Object.assign(c,{era:1,x:m[0],z:m[1],y:groundY(1,m[0],m[1],y+.4,.8),ya:Math.atan2(m[0]-a[0],m[1]-a[1]),vx:0,vz:0,v:0});sube(c);ROB.on=false;anda(.3);MUN.falta('golpes',1.01);if(k%3){MUN.f=k%3+.99;MUN.falta('golpes',.1)}let t=0,muro=0;while(t<60&&!UI.modal&&MUN.e){anda(.5);t+=.5;for(const u of MUN.U)if(insideSolid(1,u.x,u.z,u.y+.05))muro++}o.push([Math.round(m[0]+OX),Math.round(m[1]+OZ),1+k%3,t,UI.modal?UI.p:MUN.fin,muro])}if(UI.modal)MUN.paga();ROB.on=true;return o}''')
        ver('llegan hasta ti',sum(q[4]=='multa' for q in L)>=11 and not any(q[5] for q in L),L)
        ver('sin errores',not err,err[:3]); print(ok,'de',ok+len(mal))
    session(f,320,200,url=URL)
def tajo(_):
    def f(pg):
        entra(pg)
        for e in (1,2):
            for t in (0,3):
                r=pg.evaluate('''([e,t])=>{const A=AVI;AVI=()=>{};let n=0;const mal=[];for(const E of TER.edges)for(let i=0;i<E.length;i++){const p=E[i],a=E[(i-1+E.length)%E.length],b=E[(i+1)%E.length];if(p[2]>10.2)continue;let nx=b[1]-a[1],nz=a[0]-b[0];const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;if(!inPoly(p[0]+nx,p[1]+nz,E)){nx=-nx;nz=-nz}
                 for(const an of[0,.6,-.6]){const c=nuevoCoche({tipo:t,era:e,sinH:1}),T=cara(c),x=p[0]+nx*8,z=p[1]+nz*8,ya=Math.atan2(-nx,-nz)+an,g=cabe(e,x,z,ya,T,hAt(x,z)+.3);if(g===null)continue;Object.assign(c,{x,z,y:g,ya,vx:Math.sin(ya)*T.v*.8,vz:Math.cos(ya)*T.v*.8});n++;for(let s=0;s<4;s+=1/30){const y=c.y;conduce(c,1/30,{g:0,a:1,f:0,h:0});const so=groundY(e,c.x,c.z,c.y+.4,.6);if(c.y<y-1.6||sdB(c.x,c.z)<-4&&!_gs&&deckY(e,c.x,c.z)===null&&hAt(c.x,c.z)<g-9){mal.push([Math.round(p[0]+OX),Math.round(p[1]+OZ),+c.y.toFixed(1),+g.toFixed(1)]);break}}}}AVI=A;return{n,mal}}''',[e,t]); ver(f'época {e}, tipo {t}: {r["n"]} intentos de caer al Tajo',not r['mal'],r['mal'][:12])
    session(f,320,200,url=URL)
def foto(a):
    X,Y,R,e,t=float(a[0]),float(a[1]),float(a[2]),int(a[3]),int(a[4]); s=float(a[5]) if len(a)>5 else 1
    def f(pg):
        entra(pg); pg.evaluate('''([X,Y,r,e,t,s])=>{ROB.on=false;const x=X-OX,z=Y-OZ;PL.era=e;SIGLO.pon(e);if(t>=0){const c=COC.find(c=>c.tipo===t);c.era=e;c.x=x;c.z=z;c.ya=r/57.3;c.y=groundY(e,x,z,(deckY(e,x,z)??hAt(x,z))+1,1);sube(c)}else{placeSafe(x,z);PL.ya=r/57.3}CAM.yaw=r/57.3;CAM.px=1e6;$('toast').classList.remove('on');anda(s);$('toast').style.display='none';tick(.0001,33,true)}''',[X,Y,R,e,t,s]); n=f'libre_{int(X)}_{int(Y)}'; pg.screenshot(path=str(CAPTURAS/f'{n}.jpg'),type='jpeg',quality=88); print('foto',n)
    session(f,1100,620,url=URL)
# móviles de pie y tumbados, con y sin las barras del navegador, tabletas y ordenadores
TAM=[(390,664),(375,553),(360,640),(360,740),(390,844),(430,932),(768,1024),(568,320),(667,331),(812,325),(844,340),(896,364),(667,375),(740,360),(844,390),(932,430),(1024,768),(1180,820),(1100,620),(1366,650),(1440,900),(1920,1080)]
PANEL={'portada':"SOLO();UI.codP='';UI.ve('portada')",'enlace':"UI.codP='ABC234';UI.ve('portada')",'con amigos':"UI.codP='';UI.ve('sala')",'sala':"CINCO();UI.ve('sala')",'ayuda':"UI.ve('ayuda')",'ajustes':"UI.ve('ajustes')",
 'pausa':"SOLO();AJ.mon=1245;UI.ve('pausa')",'pausa en sala':"CINCO();UI.ve('pausa')",'sala, jugando':"UI.ve('sala')",'resultado':"JUE.fin={j:'carrera',n:'Santa María la Mayor',L:[['f0',61,'Joaquín'],['00',66,'Casilda'],['f1',70,'Constanza'],['f2',null,'Juan'],['f3',null,'Pilar']]};UI.ve('res')",
 'plano':"UI.ve('mapa')",'álbum':"UI.ve('album')",'multa':"MUN.mu={e:2,q:'golpes',pide:20,paga:20,v:60};UI.ve('multa')",'encargo':"SOLO();ENC.of=ENCARGOS[7];UI.ve('encargo')",'sin tiempo':"UI.ve('falla')",'hecho':"ENC.fin={d:ENCARGOS[0],pa:40,pr:12,t:90,rec:true,cae:1,gol:0,ya:true};UI.ve('hecho')",'taller':"TALLER.c=COC[0];TALLER.sel=-1;TALLER.de=TALLER.c0=COC[0].col;UI.ve('garaje')",
 'hazañas':"SOLO();AJ.haz={aros:{m:3,t:[42.1,51,0]},gatos:{m:2,t:[0,88,0]}};UI.ve('hazanas')",'hazaña':"AJ.av=PL.av=0;UI.hz(HAZANAS[4])",'hazaña, sin traje':"AJ.av=PL.av=4;UI.hz(HAZANAS[0],1)",'premio':"AJ.av=PL.av=1;HAZ.fin={d:HAZANAS[5],m:2,t:71.34,i:1,an:80,rec:true,g:10,todo:0};UI.ve('premio')",'pausa en una hazaña':"HAZ.a={d:HAZANAS[0],f:1,i:0,t:3};UI.ve('pausa');HAZ.a=null"}
MIDE='''()=>{const p=document.querySelector('#menu .pan'),r=p.getBoundingClientRect(),o=[];if(p.scrollHeight-p.clientHeight>1)o.push('sobran '+(p.scrollHeight-p.clientHeight)+' px');if(r.top<0||r.bottom>innerHeight+1||r.left<0||r.right>innerWidth+1)o.push('panel fuera');
 for(const b of p.querySelectorAll('button,a,input')){const q=b.getBoundingClientRect(),t=(b.textContent||b.id).trim().slice(0,20);if(!q.width||b.closest('.cuer,.lis,.lam'))continue;if(q.bottom>r.bottom-6||q.right>r.right-4||q.left<r.left+4)o.push('cortado: '+t);if(q.height<36)o.push('bajo: '+t);if(b.scrollWidth>b.clientWidth+1&&!b.querySelector('em')&&b!==document.activeElement)o.push('no cabe el texto: '+t)}
 const c=p.querySelector('.cuer');if(c&&c.clientHeight<76&&c.scrollHeight>c.clientHeight+4)o.push('solo se ven '+c.clientHeight+' px del texto');return o}'''
def pantallas(_):
    def f(pg):
        err=[]; pg.on('pageerror',lambda e:err.append(str(e)[:300])); pg.evaluate("window.SOLO=()=>{SALA.cod='';SALA.G.clear()};window.CINCO=()=>{SALA.cod='ABC234';SALA.id='00';SALA.cab=[{vivo:true}];['Joaquín','Constanza','Juan','Pilar'].forEach((n,i)=>SALA.G.set('f'+i,{id:'f'+i,f:{n,a:[2,0,3,4][i]},t0:1,cr:0,ult:1e12,des:0}))};0")
        for n,js in PANEL.items():
            if n=='pausa': pg.evaluate("SOLO();UI.ve('portada');entra();0")
            q=[]
            for w,h in TAM:
                pg.set_viewport_size({'width':w,'height':h}); pg.evaluate('()=>{'+js+';0}'); pg.wait_for_timeout(50); r=pg.evaluate(MIDE)
                if r: q.append([w,h]+r)
            ver(n,not q,q)
        ver('sin errores',not err,err[:3]); print(ok,'de',ok+len(mal))
    session(f,667,375,url=URL)
if __name__=='__main__':
    {'conduce':conduce,'tajo':tajo,'foto':foto,'encargos':encargos,'persecucion':persecucion,'pantallas':pantallas}[sys.argv[1]](sys.argv[2:])
    if mal: raise SystemExit('Fallan: '+', '.join(mal))
