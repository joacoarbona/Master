/* ───────── el día y la noche, los faros y la radio del coche ───────── */
/* h: hora del juego. Con AJ.dia en 'auto' pasa sola: el día dura unos diez minutos y la noche, cinco; 'dia' y 'noche' la dejan quieta */
const DIA={h:10.4,t:0,FIJA:{dia:12.5,noche:22.4},
  pon(h){this.h=(h%24+24)%24;this.t=0;setHour(this.h,true)},
  /* después de tocar los ajustes */
  ajusta(){const f=this.FIJA[AJ.dia];if(f&&this.h!==f)this.pon(f)},
  paso(dt){if(AJ.dia==='auto'){this.h=(this.h+dt*(this.h>7&&this.h<20?1/46:1/27))%24;this.t-=dt;if(this.t<=0){this.t=2.4;setHour(this.h)}}sunOccStep(4);
    if(UN.uNight.value>.6&&!AJ.vis.noche&&!UI.modal&&!MUN.e&&!ENC.a){AJ.vis.noche=1;guarda();UI.toast('Se hace de noche','Los faros se encienden solos. En los ajustes puedes dejar siempre de día.',5200)}},
  reloj(){const m=Math.floor(this.h*6)*10;return(m/60|0)+':'+String(m%60).padStart(2,'0')}};
/* la luz que llevas: los faros del coche o, en el siglo XV, un farol que alumbra alrededor */
const FARO={l:[0,-999,0,2,.8],ini(){LAMPS.push(this.l)},
  paso(){const p=PL,c=p.mode==='coche'?YO:null,[A,B]=UN.uFaro.value,l=this.l;A.w=0;l[1]=-999;if(UN.uNight.value<.03)return;
    if(c&&c.era===1){const T=cara(c),s=Math.sin(c.ya),k=Math.cos(c.ya),q=Math.cos(c.pi),y=-Math.sin(c.pi),d=T.L*.5;A.set(c.x+s*d,c.y+.75+y*d,c.z+k*d,T.pose===3?1.7:2.2);B.set(s*q,y-.05,k*q,T.pose===3?.90:.86)}
    else if(p.era===2){const d=c?cara(c).L*.42:.5;l[0]=p.x+Math.sin(p.ya)*d;l[2]=p.z+Math.cos(p.ya)*d;l[1]=p.y+(p.mode==='pie'?1.5:2.1);l[4]=p.mode==='pie'?.42:.70}}};
/* ───── instrumentos ───── */
const VOZ={hz:m=>440*Math.pow(2,(m-69)/12),
  /* oscilador con filtro: ti forma, t cuándo, m nota, d duración, v volumen, fc brillo, at ataque, vi vibrato */
  o(ti,t,m,d,v,fc,at=.012,vi=0,de=0){const c=AU.cx,o=c.createOscillator(),l=c.createBiquadFilter(),g=c.createGain(),f=this.hz(m);o.type=ti;o.frequency.value=f;o.detune.value=de;l.type='lowpass';l.frequency.setValueAtTime(Math.min(9000,fc*2.2),t);l.frequency.exponentialRampToValueAtTime(fc,t+Math.min(.18,d));g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.setValueAtTime(v,Math.max(t+at,t+d*.72));g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(l);l.connect(g);g.connect(AU.gM);
    if(vi&&d>.28){const w=c.createOscillator(),a=c.createGain();w.frequency.value=5.4;a.gain.setValueAtTime(0,t+.10);a.gain.linearRampToValueAtTime(f*vi,t+.30);w.connect(a);a.connect(o.frequency);w.start(t);w.stop(t+d+.02)}o.start(t);o.stop(t+d+.03)},
  /* trompeta: dos sierras algo desafinadas */
  tr(t,m,d,v){this.o('sawtooth',t,m,d,v,1900,.022,.010,-5);this.o('sawtooth',t,m,d,v*.8,1500,.03,.010,7)},
  /* golpe de ruido: platillo, escobilla o plato */
  r(t,d,f,v,ti='highpass'){const c=AU.cx,s=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.nb;l.type=ti;l.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(l);l.connect(g);g.connect(AU.gM);s.start(t,Math.random()*1.4,d+.02)}};
/* ───── emisoras: cada función toca un compás desde MUS.t, a c pulsos por minuto ───── */
/* pasodoble de feria: melodías de ocho compases, [paso, nota, duración en pasos] */
const PASO_A=[[[0,76,4],[4,81,3],[7,83,1],[8,84,4],[12,83,2],[14,81,2]],[[0,84,3],[3,83,1],[4,81,4],[8,76,6]],[[0,74,4],[4,79,3],[7,81,1],[8,83,4],[12,81,2],[14,79,2]],[[0,83,3],[3,81,1],[4,79,4],[8,74,6]],[[0,72,4],[4,77,3],[7,79,1],[8,81,4],[12,79,2],[14,77,2]],[[0,81,2],[2,79,2],[4,77,2],[6,76,2],[8,74,2],[10,76,2],[12,77,4]],[[0,76,2],[2,77,1],[3,76,1],[4,74,2],[6,76,2],[8,80,4],[12,83,4]],[[0,76,8]]],
 PASO_B=[[[0,73,2],[2,76,2],[4,81,4],[8,80,2],[10,81,2],[12,83,2],[14,81,2]],[[0,76,6],[6,78,2],[8,76,6]],[[0,74,2],[2,76,2],[4,80,4],[8,78,2],[10,80,2],[12,81,2],[14,80,2]],[[0,76,6],[6,74,2],[8,71,6]],[[0,71,2],[2,74,2],[4,80,4],[8,83,2],[10,81,2],[12,80,2],[14,78,2]],[[0,76,2],[2,78,2],[4,80,2],[6,81,2],[8,83,6]],[[0,85,3],[3,83,1],[4,81,2],[6,80,2],[8,81,2],[10,76,2],[12,73,4]],[[0,81,8]]];
/* la segunda voz va una tercera por debajo, dentro de la escala de cada parte */
const TERCERA=(n,E)=>{const p=n%12,i=E.indexOf(p);return i<0?n-3:i<2?n-p-12+E[i+5]:n-p+E[i-2]};
/* y el gancho de la electrónica */
const NEON=[[[0,76,3],[3,79,3],[6,81,5],[12,79,2],[14,76,2]],[[0,72,3],[3,74,3],[6,76,8]],[[0,76,3],[3,79,3],[6,84,5],[12,83,2],[14,79,2]],[[0,74,3],[3,79,3],[6,83,5],[12,81,4]]];
const EMI=[{n:'Compás',s:'Rumba y palmas',c:112,f(c){MUS.hoy(c)}},
 {n:'Verbena',s:'Banda de feria',c:116,f(c){const s=15/c,t=MUS.t,b=MUS.b++%32,B=b<16,k=b%8,rep=b%16>7,A=(B?[[45,57,60,64],[45,57,60,64],[43,55,59,62],[43,55,59,62],[41,53,57,60],[41,53,57,60],[40,52,56,59],[40,52,56,59]]:[[45,57,61,64],[45,57,61,64],[40,56,59,62],[40,56,59,62],[40,56,59,62],[40,56,59,62],[45,57,61,64],[45,57,61,64]])[k];
   for(const[p,n]of[[0,A[0]],[8,A[0]+(B&&k>5?7:-5)]]){VOZ.o('triangle',t+p*s,n,s*3,.20,900,.012);VOZ.o('sawtooth',t+p*s,n-12,s*2.6,.11,420,.012);AU.drum(t+p*s,.16)}
   for(const p of[4,12])for(let i=1;i<4;i++)VOZ.o('sawtooth',t+p*s,A[i],s*1.7,.075,1300,.014);for(const p of[6,14])for(let i=1;i<4;i++)VOZ.o('sawtooth',t+p*s,A[i],s*1.1,.042,1100,.014);
   for(const[p,v]of[[2,.05],[3,.05],[4,.17],[6,.07],[8,.05],[10,.05],[11,.05],[12,.19],[14,.08],[15,.06]])VOZ.r(t+p*s,.07,1900,v);if(k===7)for(let p=8;p<16;p++)VOZ.r(t+p*s,.06,1700,.04+(p-8)*.022);if(!k)VOZ.r(t,1.1,5200,.13);
   for(const[p,n,d]of(B?PASO_A:PASO_B)[k]){const q=t+p*s,l=d*s*.92;if(rep&&B){VOZ.o('square',q,n+12,l,.050,2900,.02,.008);VOZ.tr(q,n,l,.100)}else VOZ.tr(q,n,l,.150);if(rep||!B)VOZ.o('sawtooth',q,TERCERA(n,B?k>5?[0,2,4,5,8,9,11]:[0,2,4,5,7,9,11]:[1,2,4,6,8,9,11]),l,.085,1600,.025,.008)}MUS.t=t+16*s}},
 {n:'Neón',s:'Electrónica para la noche',c:114,f(c){const s=15/c,t=MUS.t,b=MUS.b++%32,k=b%4,A=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]][k],para=b>27,ar=[0,1,2,3,2,1,2,3,0,1,2,3,2,3,2,1];
   if(!para)for(const p of[0,4,8,12]){AU.drum(t+p*s,.40);VOZ.r(t+(p+2)*s,.045,7600,.11)}if(b>7)for(const p of[4,12])MUS.palma(t+p*s,.24);if(b%8===7)for(const p of[13,14,15])MUS.palma(t+p*s,.13);if(!(b%16))VOZ.r(t,1.5,4800,.12);
   for(const p of para?[0,8]:[0,3,6,8,11,14])VOZ.o('sawtooth',t+p*s,A[0]-24+(p===14||p===6?12:0),s*2.3,.15,420,.008);
   for(let p=0;p<16;p++){const n=A[ar[p]]+(b%16>7&&p%4===3?12:0);VOZ.o('square',t+p*s,n+12,s*.9,p%4?.034:.048,1500+900*Math.sin(b*.4),.006)}
   for(let i=0;i<3;i++)VOZ.o('sawtooth',t,A[i]+(i?0:12),s*16,.022,760,.35,0,i*6-6);
   if(b>15)for(const[p,n,d]of NEON[k]){VOZ.o('square',t+p*s,n,d*s*.95,.085,2300,.012,.009);VOZ.o('triangle',t+p*s,n+(b>23?12:0),d*s*.95,.13,3400,.012,.009)}MUS.t=t+16*s}}];
/* ───── la radio: suena al volante, hoy. Cada emisora va por su propio volumen, para cortarla en seco al bajar o al cambiar ───── */
const RAD={g:null,e:-1,t:0,
  puede:()=>PL.mode==='coche'&&!!YO&&YO.era===1,
  corta(){const g=this.g;if(!g)return;this.g=null;this.e=-1;g.gain.setTargetAtTime(0,AU.cx.currentTime,.05);setTimeout(()=>g.disconnect(),900)},
  cambia(){if(!this.puede()){if(PL.mode==='coche'||PL.mode==='ride')UI.toast('En el siglo XV no hay radio','Pero suena un laúd.',2600);return}AU.unlock();AJ.rad=(AJ.rad+1)%(EMI.length+1);guarda();const E=EMI[AJ.rad];if(AU.cx)AU.noise(AU.cx.currentTime,.22,2600,.8,.13,'bandpass',900);UI.emisora(E)},
  paso(){const c=AU.cx;if(!c)return;const E=EMI[AJ.rad];if(!E||AJ.mus<=0||!Game.on||!this.puede()){this.corta();return}
    if(this.e!==AJ.rad){this.corta();const g=this.g=c.createGain();g.gain.value=1;g.connect(AU.gM);this.e=AJ.rad;MUS.t=c.currentTime+.16;MUS.b=0;MUS.mo=null}
    // mientras suena, la guitarra de la calle calla
    AU.t=Math.max(AU.t,c.currentTime+.6);if(MUS.t<c.currentTime-1)MUS.t=c.currentTime+.08;const G=AU.gM;AU.gM=this.g;try{while(MUS.t<c.currentTime+.32)E.f(E.c)}finally{AU.gM=G}}};
