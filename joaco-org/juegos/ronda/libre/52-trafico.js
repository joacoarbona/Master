/* ───────── tráfico: calles donde caben coches, sentidos, vehículos que circulan y gente que se aparta ───────── */
const RED=[null,null,null];
/* red(e) → T: todos los tramos medidos {i,a,b,p,l,w ancho,su escalón,pe cuesta}; V: nudo → tramos por los que se circula.
   En las calles estrechas el sentido es único: se orientan de una pasada para que siempre se pueda salir */
function red(e){if(RED[e])return RED[e];const G=grafo(e),MIN=e===1?4.5:3.1,T=G.L.map(([a,b,p],i)=>{let l=0,w=99,su=0,pe=0,y=deckY(e,...p[0])??hAt(...p[0]);const c=[],lar=p.reduce((s,q,k)=>k?s+dist2(...p[k-1],...q):0,0);for(let k=1;k<p.length;k++){const A=p[k-1],B=p[k],d=dist2(...A,...B),ux=(B[0]-A[0])/d,uz=(B[1]-A[1])/d,st=Math.max(1,Math.round(d/2.5));for(let j=0;j<st+(k===p.length-1?1:0);j++){const x=lerp(A[0],B[0],j/st),z=lerp(A[1],B[1],j/st),dk=deckY(e,x,z);let g=groundY(e,x,z,y+1.2,.3);if(dk!==null&&dk>g)g=dk;if(j||k>1){const q=Math.abs(g-y);pe=Math.max(pe,q/(d/st));su=Math.max(su,q-(d/st)*.30)}y=g;const h=hueco(e,x,z,g,uz,-ux,5)[0],r=hueco(e,x,z,g,-uz,ux,5)[0],t=l+d*j/st,m=clamp((h-r)/2,-1.5,1.5)*Math.min(1,Math.min(t,lar-t)/5+.15);w=Math.min(w,h+r,2*Math.min(h-m,r+m)+.8);c.push([x+uz*m,z-ux*m])}l+=d}return{i,a,b,p,c,l,w,su,pe,dir:0,uno:0}});
  // la Alameda, el Parador y los paseos del borde del Tajo son para andar
  const paseo=p=>e===1&&p[0]<600-OX&&p[1]>1018-OZ;let S=new Set(T.filter(q=>q.w>=MIN&&q.su<.3&&q.pe<.34&&q.a!==q.b&&!paseo(q.p[q.p.length>>1])));const vec=()=>{const V=new Map;for(const q of S)for(const v of[q.a,q.b]){if(!V.has(v))V.set(v,[]);V.get(v).push(q)}return V};let V;
  for(let pasa=0;pasa<14;pasa++){ // fuera callejones
    for(let c=1;c;){c=0;V=vec();for(const q of[...S])if(V.get(q.a).length<2||V.get(q.b).length<2){S.delete(q);c=1}}
    // sentidos: hacia abajo por el árbol y hacia arriba por lo demás. Lo que uniría dos mitades por un solo carril se quita
    const o=new Map,lo=new Map;let n=0,q0=0;for(const q of S)q.dir=q.pte=0;const ve=(u,de)=>{o.set(u,++n);lo.set(u,n);for(const q of V.get(u)){if(q===de)continue;const v=q.a===u?q.b:q.a;if(!o.has(v)){q.dir=q.a===u?1:-1;ve(v,q);lo.set(u,Math.min(lo.get(u),lo.get(v)));if(lo.get(v)>o.get(u))q.pte=1}else if(!q.dir){q.dir=q.a===u?1:-1;lo.set(u,Math.min(lo.get(u),o.get(v)))}}};for(const v of V.keys())if(!o.has(v))ve(v,null);
    for(const q of[...S]){q.uno=q.w<(e===1?7.4:4.6)?q.dir:0;if(q.uno&&q.pte){S.delete(q);q0=1}}if(!q0)break}
  // cada barrio puede tener su circuito; los de menos de 200 m no dan para circular
  {const vi=new Set;for(const v of V.keys()){if(vi.has(v))continue;const P=[v],C=new Set;let l=0;vi.add(v);while(P.length)for(const q of V.get(P.pop())){if(!C.has(q)){C.add(q);l+=q.l}for(const u of[q.a,q.b])if(!vi.has(u)){vi.add(u);P.push(u)}}if(l<200)for(const q of C)S.delete(q)}}
  for(const q of T)q.va=S.has(q);let y=0;for(const q of S)y+=q.l;return RED[e]={T,V:vec(),S:[...S],m:y}}
/* ───── quienes circulan ───── */
const TRA={L:[],n:0,id:0,on:true,
  /* de 10 a 14 coches, o menos si las calles de alrededor no dan para tantos */
  cuantos(e,f){if(this.tc===undefined||(this.tc-=1)<0||this.te!==e){this.tc=40;this.te=e;let m=0;for(const q of red(e).S){const p=q.p[q.p.length>>1];if(dist2(p[0],p[1],f.x,f.z)<125)m+=q.l}this.cu=e===2?Math.min(6,Math.round(m/70)):Math.min(QL.lv===1?10:QL.lv===2?12:14,Math.round(m/48))}return this.cu},
  /* pone en marcha un vehículo en un tramo, lejos de la vista */
  nuevo(e,fx,fz,ini){const R=red(e);if(!R.S.length)return null;for(let k=0;k<26;k++){const q=R.S[Math.random()*R.S.length|0],m=q.p[q.p.length>>1],d=dist2(m[0],m[1],fx,fz);if(d<(ini?26:38)||d>(e===2?150:112))continue;if(!ini&&d<78&&this.seve(m[0],hAt(m[0],m[1])+1,m[1]))continue;if(hayCoche(e,m[0],m[1],11))continue;
      const t=e===2?[0,0,1,3,1][Math.random()*5|0]:[0,0,0,0,4,4,1,1,2,2,3,3,5][Math.random()*13|0],c=nuevoCoche({tipo:t,era:e,sinH:e===1,col:t===4||t===5?undefined:PINC[Math.random()*PINC.length|0]});Object.assign(c,{tr:1,id:++this.id,Q:[],s:0,ox:0,oz:0,evx:0,evz:0,eya:0,lat:0,latT:0,latS:0,cede:0,par:0,por:null,ign:0,susto:0,pit:2,vis:0,ro2:Math.random(),quien:Math.random()*46|0});
      const s=q.uno||(Math.random()<.5?1:-1);this.mete(c,q,s);this.alarga(c);c.s=Math.min(c.Q[c.Q.length-1][2]*.5,q.l*.45)+2.5;c.v=e===2?2:5;this.pon(c,0);this.L.push(c);return c}return null},
  /* añade un tramo al recorrido, por el carril de la derecha */
  mete(c,q,s){const p=s>0?q.c:q.c.slice().reverse(),of=q.uno?0:Math.min(q.w/4,1.65),n=p.length,o=[],T0=Math.min(2.7,q.l*.28);for(let i=0;i<n;i++){const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],l=dist2(...a,...b)||1;o.push([p[i][0]-(b[1]-a[1])/l*of,p[i][1]+(b[0]-a[0])/l*of])}
    // se recortan las puntas para que las esquinas salgan redondas
    const rec=(P)=>{let f=T0;while(P.length>2){const d=dist2(...P[0],...P[1]);if(d>f)break;f-=d;P.shift()}const d=dist2(...P[0],...P[1])||1,u=Math.min(.9,f/d);P[0]=[lerp(P[0][0],P[1][0],u),lerp(P[0][1],P[1][1],u)]};rec(o);o.reverse();rec(o);o.reverse();
    for(const r of o){const u=c.Q[c.Q.length-1],d=u?dist2(u[0],u[1],r[0],r[1]):0;if(u&&d<.05)continue;c.Q.push([r[0],r[1],u?u[2]+d:0,q])}c.fin=s>0?q.b:q.a;c.ult=q},
  alarga(c){const V=red(c.era).V;for(let k=0;k<8&&c.Q[c.Q.length-1][2]-c.s<34;k++){let O=(V.get(c.fin)||[]).filter(q=>q!==c.ult&&(!q.uno||(q.uno>0?q.a:q.b)===c.fin));if(!O.length)O=[c.ult];const q=O[Math.random()*O.length|0];this.mete(c,q,q.a===c.fin?1:-1)}
    while(c.Q.length>3&&c.Q[2][2]<c.s-9)c.Q.shift()},
  /* punto del recorrido a s metros, y suavizado */
  en(c,s,o){const Q=c.Q;let i=1;while(i<Q.length-1&&Q[i][2]<s)i++;const a=Q[i-1],b=Q[i],u=clamp((s-a[2])/((b[2]-a[2])||1),-1,1);o[0]=lerp(a[0],b[0],u);o[1]=lerp(a[1],b[1],u);return o},
  suave(c,s,o){let x=0,z=0;for(const k of[-2.3,-1.15,0,1.15,2.3]){this.en(c,s+k,_tq);x+=_tq[0];z+=_tq[1]}o[0]=x/5;o[1]=z/5;return o},
  /* coloca la chapa sobre el recorrido: los dos ejes van por él */
  pon(c,dt){const T=cara(c),A=this.suave(c,c.s+T.ej[0],_ta),B=this.suave(c,c.s+T.ej[1],_tb),ya0=Math.atan2(A[0]-B[0],A[1]-B[1]),u=-T.ej[1]/(T.ej[0]-T.ej[1]),lx=Math.cos(ya0)*c.lat,lz=-Math.sin(ya0)*c.lat;c.gir+=(clamp(-wrapA(ya0-(c.y0??ya0))/Math.max(dt,.001)*.35,-1,1)-c.gir)*Math.min(1,dt*6);c.y0=ya0;let x=lerp(B[0],A[0],u)+lx+c.ox,z=lerp(B[1],A[1],u)+lz+c.oz;
    if(c.ox||c.oz){const y=c.y;for(const l of[T.zf,T.zr]){const X=x+Math.sin(c.ya)*l,Z=z+Math.cos(c.ya)*l,q=pushOut(c.era,X,Z,y,T.rc,T.al*.8,T.paso);const ex=q[0]-X,ez=q[1]-Z;x+=ex;z+=ez;c.ox+=ex;c.oz+=ez}}
    c.x=x;c.z=z;c.ya=ya0+c.eya+Math.atan((c.latS||0)*.9)*.35;const pr=!c.vis;if(pr)c.y=Math.max(deckY(c.era,x,z)??-99,groundY(c.era,x,z,hAt(x,z)+.6,.8));const hf=_piso(c,T,T.ej[0],0),hr=_piso(c,T,T.ej[1],0),g=lerp(hr,hf,u),k=pr?1:Math.min(1,dt*14);c.y+=(g-c.y)*k;c.pi+=(clamp(-Math.atan2(hf-hr,T.ej[0]-T.ej[1]),-.5,.5)-c.pi)*k;c.vis=1;c.vx=Math.sin(c.ya)*c.v+c.evx;c.vz=Math.cos(c.ya)*c.v+c.evz},
  /* ¿lo ve la cámara? */
  seve(x,y,z){const d=cam.getWorldDirection(_tv),dx=x-cam.position.x,dy=y-cam.position.y,dz=z-cam.position.z,l=Math.hypot(dx,dy,dz);return l<8||(dx*d.x+dy*d.y+dz*d.z)/l>.50},
  /* estorbos cerca de quien juega: chapa y personas, una vez por fotograma */
  bultos(f){const O=this.O=[];for(const L of RUEDAN)for(const c of L){if(dist2(c.x,c.z,f.x,f.z)>150)continue;const T=cara(c),s=Math.sin(c.ya),k=Math.cos(c.ya);for(const l of[T.zf,T.zr])O.push([c.x+s*l,c.z+k*l,T.rc,c,c.era,c.y])}for(const e of[1,2]){if(!NPC[e])continue;for(const a of NPC[e].arr)if(a.live&&(!a.sal||a.sal.t>.6))O.push([a.x,a.z,.28,a,e,a.y])}if(!YO&&PL.mode!=='copi'||PL.mode==='ride')O.push([PL.x,PL.z,PL.mode==='ride'?.9:.40,PL,PL.era,PL.y]);for(const p of AMI.en())if(p.a.m===0||p.a.m===2)O.push([p.a.x,p.a.z,p.a.m?.9:.4,p.a,p.a.e,p.a.y])},
  tramo(c){let i=1;while(i<c.Q.length-1&&c.Q[i][2]<c.s)i++;return c.Q[i][3]},
  piensa(c,dt){const T=cara(c),L=T.L/2,past=c.era===2,q=this.tramo(c),cr=(past?2.6:clamp(3.6+q.w*.45,5.4,8.6))*(.88+c.ro2*.24);let vm=cr;
    // curvas
    this.en(c,c.s+L+1,_ta);this.en(c,c.s+L+4.5,_tb);const an=Math.abs(wrapA(Math.atan2(_tb[0]-_ta[0],_tb[1]-_ta[1])-c.ya));vm=Math.min(vm,lerp(cr,past?1.5:2.9,clamp(an/.9,0,1)));
    // lo que hay delante, siguiendo el recorrido
    let por=null,gap=99;const mira=lat=>{let g=99,p=null;for(let k=0;k<9&&g>90;k++){const s=c.s+L+.2+k*1.5;this.en(c,s,_ta);this.en(c,s+.8,_tb);const w=Math.atan2(_tb[0]-_ta[0],_tb[1]-_ta[1]),x=_ta[0]+Math.cos(w)*lat+c.ox,z=_ta[1]-Math.sin(w)*lat+c.oz;for(const o of this.O){if(o[3]===c||o[4]!==c.era)continue;const dx=o[0]-x,dz=o[1]-z,r=T.an+.18+o[2];if(dx*dx+dz*dz<r*r&&Math.abs(o[5]-c.y)<2.4){if(o[3].tr&&(c.ign>0||o[3].por===c&&c.id<o[3].id))continue;const q=k*1.5;if(q<g){g=q;p=o[3]}}}}return[g,p]};
    [gap,por]=mira(c.lat);if(por)vm=Math.min(vm,gap<.4?0:Math.sqrt(2*4.6*Math.max(0,gap-.9)));c.por=por&&vm<1?por:null;if(c.ign>0)c.ign-=dt;
    // si algo no se quita, lo rodea; si vienes tú de frente y no caben dos, se arrima y recula; entre coches del tráfico, pasa quien lleva más rato
    if(c.por){c.par+=dt;const co=c.por.tipo!==undefined&&!c.por.tr,sit=Math.max(0,q.w/2-T.an-.2-(q.uno?0:Math.min(q.w/4,1.65)));
      if(co&&c.par>.5&&!c.latT){for(const la of q.uno?[-sit,sit]:[2.15,-sit]){if(Math.abs(la)<.3||mira(la)[0]<gap+2.5)continue;let ok=true;for(let k=0;ok&&k<8;k++){this.en(c,c.s+L+k*1.6,_ta);this.en(c,c.s+L+k*1.6+.8,_tb);const w=Math.atan2(_tb[0]-_ta[0],_tb[1]-_ta[1]),x=_ta[0]+Math.cos(w)*la,z=_ta[1]-Math.sin(w)*la,p=pushOut(c.era,x,z,c.y,T.rc,1.2,.4);if(dist2(p[0],p[1],x,z)>.25)ok=false}if(ok){c.latT=la;c.latH=c.s+15;break}}
        if(!c.latT&&c.por===YO&&c.par>.9){c.latT=-Math.max(sit,.01);c.latH=c.s+9;c.cede=3}}
      // si sigues ahí, vuelve a recular
      if(c.por===YO&&c.latT&&c.cede<=0&&c.par>4&&(c.nc=(c.nc||0)+1)<4){c.cede=3;c.par=1}
      // si se cortan el paso unos a otros, uno pasa a través; en una cola detrás de ti o de algo parado, se espera
      if(c.por.tr&&c.par>5.5){let r=c.por,n=0;while(r&&r.tr&&n++<9)r=r.por;if(!r||n>8){c.ign=2.2;c.par=0}}c.pit-=dt;if(c.par>1.6&&c.pit<0&&(c.por===YO||c.por===PL||co)&&dist2(c.x,c.z,PL.x,PL.z)<40){c.pit=2.6+Math.random()*3;AVI('pito',c)}}else if(!(c.par=Math.max(0,c.par-dt*2)))c.nc=0;
    if(c.cede>0){c.cede-=dt;if(gap<3.4&&c.s>1){const b=this.O.find(o=>{if(o[3]===c||o[4]!==c.era)return false;const[l,f]=enCoche(c,o[0],o[1]);return f<-L&&f>-L-o[2]-1.6&&Math.abs(l)<T.an+o[2]});
      // el de detrás recula también
      if(!b)vm=-1.7;else if(b[3].tr&&b[3].cede<.5)b[3].cede=1.8}}
    if(MUN.e&&c.era===1&&this.arrima(c,q))vm=Math.min(vm,2);
    if(c.latT&&c.s>c.latH)c.latT=0;return vm},
  paso(dt,f){if(!this.on)return;for(const e of[1,2]){const act=e===PL.era||SIGLO.on;let n=0;for(let i=this.L.length-1;i>=0;i--){const c=this.L[i];if(c.era!==e)continue;const d=dist2(c.x,c.z,f.x,f.z);if(!act||d>(e===2?175:135)||c.par>9&&d>24&&!this.seve(c.x,c.y+1,c.z)){this.L.splice(i,1);this.suelta(c);continue}n++}if(act&&n<this.cuantos(e,f)){this.nt=(this.nt||0)-dt;if(this.nt<=0){this.nt=.12;this.nuevo(e,f.x,f.z)}}}
    this.bultos(f);for(const c of this.L){let vm=this.piensa(c,dt);if(c.susto>0){c.susto-=dt;vm=0;if(c.susto<=0)AVI('pito',c)}const v0=c.v;c.v=vm<c.v?Math.max(vm,c.v-(vm<.1?13:8)*dt):Math.min(vm,c.v+(c.era===2?1.4:3.2)*dt);
      // si hay alguien pegado al morro, se clava
      if(c.v>0)for(const o of this.O)if(o[3].tipo===undefined&&o[4]===c.era&&Math.abs(o[0]-c.x)<4&&Math.abs(o[1]-c.z)<4){const[l,f]=enCoche(c,o[0],o[1]),T=cara(c);if(f>0&&f<T.L/2+.55&&Math.abs(l)<T.an+.2){c.v=0;break}}
      c.s+=c.v*dt;c.rod+=c.v*dt;c.luz=(c.v<v0-.02||c.v<.1?1:0)|(c.tipo===4?4:0);
      const la=c.lat;c.lat+=clamp(c.latT-c.lat,-1.7*dt,1.7*dt)*Math.min(1,Math.abs(c.v)+.15);c.latS+=(clamp((c.lat-la)/Math.max(dt,.001)/Math.max(Math.abs(c.v),1),-1,1)*(c.v<0?-1:1)-c.latS)*Math.min(1,dt*5);c.ox+=c.evx*dt;c.oz+=c.evz*dt;const r=Math.exp(-3.4*dt);c.evx*=r;c.evz*=r;if(c.susto<=0){const q=Math.exp(-1.5*dt*Math.min(1,c.v*.5));c.ox*=q;c.oz*=q;c.eya*=q;if(Math.hypot(c.ox,c.oz)<.02)c.ox=c.oz=0}
      this.alarga(c);this.pon(c,dt);c.bal+=(-c.gir*.03*Math.min(1,c.v/6)-c.bal)*Math.min(1,dt*5);c.cab+=(clamp(-(c.v-v0)/Math.max(dt,.001)*.004,-.03,.045)-c.cab)*Math.min(1,dt*7);if(VEH[c.tipo].id==='moto'&&c.era===1)c.ro=c.gir*.32*Math.min(1,c.v/6);c.sqv+=(-c.sq*150-c.sqv*12)*dt;c.sq=clamp(c.sq+c.sqv*dt,-.2,.24);if(c.aboT>0){c.aboT-=dt;if(c.aboT<=0){AVI('plof',c);c.sqv+=2.4}}else if(c.abo>0)c.abo=Math.max(0,c.abo-dt*4)}},
  /* si viene una sirena detrás, se arrima a la derecha y la deja pasar */
  arrima(c,q){for(const u of MUN.U)if(u.sirena>0&&Math.abs(u.y-c.y)<3){const[l,f]=enCoche(u,c.x,c.z);if(f>2&&f<22&&Math.abs(l)<4){const T=cara(c);c.latT=-Math.max(.01,q.w/2-T.an-.2-(q.uno?0:Math.min(q.w/4,1.65)));c.latH=c.s+8;return true}}return false},
  suelta(c){const i=HORSE.list.indexOf(c.h);if(i>=0)HORSE.list.splice(i,1)},
  vacia(){for(const c of this.L)this.suelta(c);this.L.length=0}};
RUEDAN.push(TRA.L);
const _tq=[0,0],_ta=[0,0],_tb=[0,0],_tv=V3();
/* ───── la gente ───── */
/* pasea por los lados de la calle, no por el medio, y rodea lo aparcado por el lado de la calzada */
NPC.lado=(e,a)=>{const q=red(e).T[a.e],s=a.off<0?-1:1;let o=clamp(q.w/2-.62,.25,4.2),m=o;for(const c of TRA.cerca){if(c.era!==e||c.tr||c.rap>.6)continue;const T=cara(c),[l,f]=enCoche(c,a.x,a.z);if(Math.abs(l)<T.an+1.3&&Math.abs(f)<T.L/2+2.8)m=Math.min(m,Math.max(-1.5,o-T.an*2-.95))}a.lx=lerp(a.lx??o,m,.10);return s*a.lx};
/* a = paseante. Si viene algo deprisa, salta a un lado; si no hay lado, salta por encima. Devuelve true mientras está en ello */
NPC.antes=(a,e,dt)=>{const j=a.sal;if(j){j.t+=dt;const f=Math.min(1,j.t/j.d),q=f*f*(3-2*f);a.x=lerp(j.x0,j.x1,q);a.z=lerp(j.z0,j.z1,q);a.y=lerp(j.y0,j.y1,q);a.alto=4*j.h*f*(1-f);a.pose=7;if(f>=1){a.sal=null;a.alto=0;a.pose=0;a.susto=1.1;AVI('cae2',a)}return true}
  if(a.susto>0){a.susto-=dt;a.pose=0;a.ya+=wrapA(Math.atan2((a.mx??0)-a.x,(a.mz??0)-a.z)-a.ya)*Math.min(1,dt*7)}
  for(const c of TRA.cerca){if(c.era!==e||Math.abs(c.y-a.y)>2.2)continue;const T=cara(c),[l,f]=enCoche(c,a.x,a.z),v=c.rap,al=Math.abs(l),F=T.L/2;if(al>T.an+1.4||Math.abs(f)>F+16)continue;
    if(v>2.2){const g=(f*c.sen)-F;if(g>-T.L&&g<v*(c===YO||c.h===PL.horse?.55:.34)+.8&&al<T.an+.55){aparta(a,c,T,l,f,e);return true}}}
  return a.susto>.35};
/* nadie se queda dentro de la chapa, salte o no */
NPC.luego=(a,e)=>{for(const c of TRA.cerca)if(c.era===e&&(a.alto||0)<cara(c).al*.7)fueraDe(c,a,a.sal?.12:.30)};
function aparta(a,c,T,l,f,e){const s=Math.sin(c.ya),k=Math.cos(c.ya),v=Math.max(3,c.rap),g=Math.max(0,f*c.sen-T.L/2);let L=null;for(const q of l>=0?[1,-1]:[-1,1]){if(q*l<-.45)continue;const d=q*(T.an+.95)-l,x=a.x+k*d,z=a.z-s*d,h=groundY(e,x,z,a.y+.8,.7);if(Math.abs(h-a.y)>.9||insideSolid(e,x,z,h+.05))continue;const p=pushOut(e,x,z,h,.34);if(dist2(p[0],p[1],x,z)<.45&&Math.abs(enCoche(c,p[0],p[1])[0])>T.an+.32){L=[p[0],p[1],h];break}}
  a.mx=c.x;a.mz=c.z;a.sal=L?{c,t:0,d:clamp(.62-v*.014,.34,.6),x0:a.x,z0:a.z,y0:a.y,x1:L[0],z1:L[1],y1:L[2],h:.75}:{c,t:0,d:clamp((2*g+T.L)/v,.5,2),x0:a.x,z0:a.z,y0:a.y,x1:a.x,z1:a.z,y1:a.y,h:T.al+1.3};a.alto=0;AVI('uy',a)}
/* quienes pueden asustar a alguien, con su rapidez y su sentido */
const JIN={tipo:3,era:1,x:0,y:0,z:0,ya:0,v:0,rap:0,sen:1};
TRA.cerca=[];TRA.avisa=()=>{const o=TRA.cerca;o.length=0;if(PL.mode==='ride'&&!YO)o.push(Object.assign(JIN,{era:PL.era,x:PL.x,y:PL.y,z:PL.z,ya:PL.ya,rap:Math.hypot(PL.vx,PL.vz)}));for(const L of RUEDAN)for(const c of L){if(dist2(c.x,c.z,PL.x,PL.z)>(c===YO?1e9:70))continue;const r=c===YO&&PL.mode==='ride';c.rap=r?Math.hypot(PL.vx,PL.vz):Math.abs(c.v);c.sen=c.v<0&&!r?-1:1;if(r){c.x=PL.x;c.y=PL.y;c.z=PL.z;c.ya=PL.ya}o.push(c)}};
