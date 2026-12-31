/* ───────── pilotos del juego: leen la línea buena, derrapan, buscan farolillos y tiran con intención ───────── */
function piensa(k,T,dt){const b=k.bot,N=T.N,v=Math.max(4,k.v),c=b.c;c.hp=false;c.a=1;c.f=0;b.t-=dt;if(b.t<=0){b.t=.8+Math.random()*1.6;b.off=(Math.random()-.5)*2*(1.5-b.hab)*1.6}
  const mira=clamp(3.5+v*.36,5,13),q=k.i+Math.round(mira/PASO),j=q%N;let d=T.v[j]?b.off*2:T.o[j]+b.off*.55;
  // farolillos, monedas y charcos cercanos
  if(!k.obj&&k.objT<=0){let m=99,o=null;for(const f of T.caj){if(f.t>0||f.e!==k.era)continue;const a=((f.i-k.i)%N+N)%N;if(a>1&&a<15){const e=Math.abs(f.d-k.d)+a*.05;if(e<m){m=e;o=f}}}if(o)d=lerp(d,o.d,.85)}
  else if(k.mon<10){for(const f of T.mon){if(f.t>0||f.e!==k.era)continue;const a=((f.i-k.i)%N+N)%N;if(a>1&&a<7&&Math.abs(f.d-k.d)<1.8){d=lerp(d,f.d,.5);break}}}
  for(const p of PRO)if(p.t==='aceite'&&p.e===k.era){const a=((p.s-k.s)%T.L+T.L)%T.L;if(a<14&&Math.abs(p.d-d)<1.3)d=p.d+(p.d>0?-1.7:1.7)}
  for(const o of CAR.K)if(o!==k&&o.era===k.era){const a=((o.s-k.s)%T.L+T.L)%T.L;if(a>.6&&a<7&&o.v<k.v+1&&Math.abs(o.d-d)<1.25)d=o.d+(o.d-(T.r[j]-T.l[j])/2>0?-1.5:1.5)}
  d=clamp(d,-T.l[j]+1,T.r[j]-1);const p=enT(T,j,d),an=wrapA(Math.atan2(p[0]-k.x,p[1]-k.z)-k.ya);let g=clamp(-an*(k.der?2.2:3),-1,1);
  // curva que viene: media de giro entre 4 y 16 m
  let kc=0,r=400,n=0;const i0=Math.round((3+v*.12)/PASO),i1=Math.round((6+v*.62)/PASO);for(let a=i0;a<=i1;a++){const h=(k.i+a)%N;kc+=T.kg[h];r=Math.min(r,T.rad[h]);n++}kc/=n;
  const lim=k.der?r*3.5:r*(2.0+.12*b.hab);if(v>lim*1.18&&v>9)c.f=v>lim*1.5?1:0,c.a=c.f?0:v>lim*1.3?0:1;
  b.cd=(b.cd||0)-dt;if(!k.der){if(b.cd<=0&&b.hab>.55&&Math.abs(kc)>.058&&v>10&&k.suelo&&Math.sign(-g)===Math.sign(kc)&&Math.abs(g)>.22&&!c.h){c.h=1;c.hp=true;b.dt=0;b.cd=1.1}else if(k.suelo&&!k.brinco)c.h=0}
  else{b.dt+=dt;c.h=1;const s=-Math.sign(kc);if(Math.abs(kc)<.026||s!==k.der&&Math.abs(kc)>.03||b.dt>3.4||Math.abs(an)>.9&&Math.sign(-an)!==k.der){c.h=0;b.cd=.5}}
  if(k.enRampa&&!k.suelo&&k.aire>.12&&!k.truco&&Math.random()<b.hab*.08)c.hp=true;c.g=g;
  // objetos
  if(k.obj){b.ob=(b.ob??(1+Math.random()*4))-dt;if(b.ob<=0){let ok=false,at=0;const ad=CAR.K.some(o=>o!==k&&o.era===k.era&&(a=>a>3&&a<38)(((o.s-k.s)%T.L+T.L)%T.L)&&Math.abs(o.d-k.d)<1.6),de=CAR.K.some(o=>o!==k&&(a=>a>1.5&&a<16)(((k.s-o.s)%T.L+T.L)%T.L));
      if(k.obj==='naranja')ok=ad||(de&&(at=1));else if(k.obj==='aceite')ok=de||Math.random()<.01;else if(k.obj==='guindilla')ok=r>45&&!k.vuela;else if(k.obj==='vencejo')ok=k.pos>1;else if(k.obj==='escudo')ok=PRO.some(p=>p.quien!==k&&p.t!=='aceite')||Math.random()<.02;else ok=true;if(k.vuela)ok=false;if(ok){usaObjeto(k,at);b.ob=.6+Math.random()*3}}}else b.ob=undefined;
  return c}
/* la carrera se mantiene viva: quien se escapa afloja un poco y quien se queda aprieta */
function goma(K,T){let h=null;for(const k of K)if(!k.bot&&!k.fin)h=h?Math.max(h,k.prog):k.prog;for(const k of K)if(k.bot){const e=h===null?0:clamp((h-k.prog)/130,-1,1);k.fac=CAR.ritmo.bot*(.955+.05*k.bot.hab)*(1+(e>0?e*.075:e*.055))}}
const nuevoBot=hab=>({hab,t:0,off:0,dt:0,c:{g:0,a:1,f:0,h:0,hp:false}});
