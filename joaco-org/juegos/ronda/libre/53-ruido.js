/* ───────── sonido de la calle: motor, rodada, derrape, cascos, bocinas y sustos ───────── */
const RUI={n:null,gal:0,
  nodos(){if(this.n||!AU.cx)return this.n;const c=AU.cx,g=()=>{const q=c.createGain();q.gain.value=0;q.connect(AU.gF);return q},lazo=(tipo,f,q)=>{const s=c.createBufferSource();s.buffer=AU.nb;s.loop=true;const fl=c.createBiquadFilter();fl.type=tipo;fl.frequency.value=f;fl.Q.value=q;const a=g();s.connect(fl);fl.connect(a);s.start(0,Math.random()*1.5);return{fl,a}};
    const motor=()=>{const mg=g(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=500;lp.Q.value=1.1;lp.connect(mg);const O=[['sawtooth',1],['square',.45],['sawtooth',.30]].map(([t,v])=>{const o=c.createOscillator(),a=c.createGain();o.type=t;a.gain.value=v;o.connect(a);a.connect(lp);o.start();return o});return{mg,lp,O}};
    // sirena en dos tonos
    const sg=g(),so=c.createOscillator(),sl=c.createBiquadFilter();so.type='square';sl.type='lowpass';sl.frequency.value=1500;so.connect(sl);sl.connect(sg);so.start();return this.n={yo:motor(),ot:motor(),rod:lazo('lowpass',260,.8),der:lazo('bandpass',980,2),vie:lazo('bandpass',650,.6),sg,so}},
  pon(m,f,lp,v,S){S(m.O[0].frequency,Math.max(18,f),.05);S(m.O[1].frequency,Math.max(9,f*.5),.05);S(m.O[2].frequency,Math.max(18,f*1.503),.05);S(m.lp.frequency,lp);S(m.mg.gain,v)},
  /* motor de tres marchas a partir de la velocidad */
  tono(v,vm,mo){const q=v/vm,m=q<.30?0:q<.62?1:2,r=[q/.30,.45+(q-.30)/.32*.55,.45+(q-.62)/.38*.55][m];return[mo*(1+r*1.75),clamp(r,0,1.1)]},
  paso(dt,m,quieto){const n=this.nodos();if(!n)return;const t=AU.cx.currentTime,S=(p,v,q=.06)=>p.setTargetAtTime(v,t,q),c=enQue();
    if(quieto){for(const q of[n.yo.mg,n.ot.mg,n.rod.a,n.der.a,n.vie.a,n.sg])S(q.gain,0,.10);return}
    // sirena: la tuya o la del coche de los municipales que tengas más cerca
    {let v=c&&c.sirena>0?.030:0;if(PL.era===1)for(const u of MUN.U)if(u.sirena>0)v=Math.max(v,.027*Math.max(0,1-dist2(u.x,u.z,PL.x,PL.z)/100));S(n.sg.gain,v,.05);if(v)S(n.so.frequency,t%.9<.45?660:880,.01)}
    if(c){const T=cara(c),v=Math.abs(c.v),past=c.era===2,[f,r]=this.tono(v,T.v,T.mo||40);this.pon(n.yo,f,260+r*780+m.a*260,past?0:.026+.020*r+.016*m.a,S);S(n.rod.a.gain,c.suelo?Math.min(.5,v*(past?.032:.010)):0);S(n.rod.fl.frequency,past?170+v*10:110+v*7);S(n.der.a.gain,c.suelo&&!past&&c.der>2.2?Math.min(.17,c.der*.026):0,.04);S(n.vie.a.gain,clamp((v-12)/70,0,.14));S(n.vie.fl.frequency,380+v*22)}
    else for(const q of[n.yo.mg,n.rod.a,n.der.a,n.vie.a])S(q.gain,0,.10);
    // cascos: del carro que llevas o del caballo que tira de él
    const h=c&&c.era===2?Math.abs(c.v):0;if(h>.6){this.gal-=dt*(1.1+h*.42);if(this.gal<=0){this.gal=.42;AU.step(PL,1.6,true)}}
    // el coche ajeno más cercano
    let o=null,d=34;for(const L of[TRA.L,AMI.C])for(const q of L)if(q!==c&&q.era===1&&PL.era===1){const e=dist2(q.x,q.z,PL.x,PL.z);if(e<d){d=e;o=q}}if(o){const[f,r]=this.tono(Math.abs(o.v),14,VEH[o.tipo].mo);this.pon(n.ot,f,300+r*500,.030*(1-d/34),S)}else S(n.ot.mg.gain,0,.15)},
  pito(c,v=1){if(!AU.cx)return;const t=AU.cx.currentTime,past=c.era===2;if(past){AU.sfx('neigh');return}const B={furgo:[[392,494],.42],campo:[[330,415],.40],moto:[[720,725],.24],taxi:[[466,587],.32],municipal:[[466,587],.30],utilitario:[[523,659],.30]}[VEH[c.tipo].id];for(const f of B[0]){AU.tone(f,t,B[1],.050*v,'square');AU.tone(f*2,t,B[1],.016*v,'sawtooth')}},
  /* ladridos cortos y agudos, de perro pequeño */
  guau(k,n=2){if(!AU.cx)return;const t0=AU.cx.currentTime,v=clamp(1-dist2(k.x,k.z,PL.x,PL.z)/40,0,1);for(let i=0;i<n;i++){const t=t0+i*.19;AU.tone(640,t,.10,.11*v,'sawtooth',300);AU.tone(980,t,.07,.05*v,'square',420);AU.noise(t,.07,1500,1.1,.16*v,'bandpass',700)}},
  bee(k){if(!AU.cx)return;const t0=AU.cx.currentTime,v=clamp(1-dist2(k.x,k.z,PL.x,PL.z)/60,.2,1);for(let i=0;i<8;i++)AU.tone(470-i*9+(i%2)*46,t0+i*.062,.075,.060*v,'sawtooth',430-i*9)},
  ev(q,k,a){if(!AU.cx)return;const t=AU.cx.currentTime,T=(...x)=>AU.tone(...x),N=(...x)=>AU.noise(...x),d=dist2(k.x,k.z,PL.x,PL.z),v=k===YO?1:clamp(1-d/45,0,.75);if(v<=0)return;
    ({golpe:()=>{N(t,.20,360,.9,Math.min(.7,.12+a*.06)*v);N(t+.02,.12,1900,1.4,Math.min(.25,a*.022)*v);T(120,t,.16,Math.min(.28,a*.035)*v,'triangle',52)},cae:()=>{N(t,.18,160,1,Math.min(.6,a*.07)*v);T(74,t,.16,.18*v,'sine',40)},plof:()=>{T(210,t,.16,.16*v,'sine',760);N(t+.05,.05,1400,1.2,.14*v)},agua:()=>N(t,.7,1100,.5,.5*v,'bandpass',380),puerta:()=>{N(t,.07,300,1.2,.40);T(105,t,.09,.20,'triangle',60)},pito:()=>this.pito(k,v),grua:()=>[330,440,554,659].forEach((f,i)=>T(f,t+i*.09,.3,.06,'triangle')),
      uy:()=>{const f=430+Math.random()*260;T(f,t,.20,.075*v,'triangle',f*1.75);T(f*2,t,.18,.020*v,'sine',f*3.4)},cae2:()=>N(t,.07,420,1,.12*v),
      silbato:()=>[0,.30].forEach((q,i)=>{for(let k=0;k<(i?9:5);k++)T(k&1?2350:2520,t+q+k*.036,.045,.055,'square')}),alto:()=>{[0,.30].forEach((q,i)=>{for(let k=0;k<(i?9:5);k++)T(k&1?2350:2520,t+q+k*.036,.045,.045,'square')});[659,880].forEach((f,i)=>T(f,t+.62+i*.13,.35,.09,'triangle'))}}[q]||(()=>{}))()}};
