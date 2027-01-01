/* ───────── hablar en la sala: micrófono y altavoz ───────── */
/* La voz va directa de un dispositivo a otro (WebRTC), cifrada; por la sala solo pasan las señas para encontrarse. Si la red no
   deja conectar, va en trozos por la propia sala, cifrada con el código y con calidad de teléfono. El micrófono empieza siempre
   apagado y no se graba nada.
   Cada juego pone: un botón #bMic y una lista #hablan en su marcador, HABLA.botones() en sus pantallas, HABLA.toca(d.z) al
   pulsar algo con data-z, y SALA.en.voz para volver a pintar cuando cambia algo. */
const icoVoz=(q,si)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${q==='mic'?'M9 6a3 3 0 0 1 6 0v5.5a3 3 0 0 1-6 0zM5.5 11.2a6.500 6.500 0 0 0 13 0M12 17.7V21M8.500 21h7':'M4 9.5v5h3.500L12 18.500v-13L7.500 9.500z'+(si?'M15.200 9a4.200 4.200 0 0 1 0 6M17.800 6.400a7.900 7.900 0 0 1 0 11.200':'')}${si?'':q==='mic'?'M4 3.500l16 17':'M15.500 9.500l5 5M20.500 9.500l-5 5'}"/></svg>`;
/* cuatro bits por muestra (ADPCM): sin librerías y sin perder el hilo si falta un trozo */
const PASOV=Array.from({length:89},(_,i)=>Math.min(32767,Math.round(7*Math.pow(1.1,i)))),SALTOV=[-1,-1,-1,-1,2,4,6,8];
function vozA(s,e){const o=new Uint8Array(s.length+1>>1);let p=e.p,x=e.x;for(let i=0;i<s.length;i++){const w=PASOV[x];let d=s[i]-p,c=0,q=w>>3;if(d<0){c=8;d=-d}if(d>=w){c|=4;d-=w;q+=w}if(d>=w>>1){c|=2;d-=w>>1;q+=w>>1}if(d>=w>>2){c|=1;q+=w>>2}p=clamp(p+(c&8?-q:q),-32768,32767);x=clamp(x+SALTOV[c&7],0,88);o[i>>1]|=i&1?c<<4:c}e.p=p;e.x=x;return o}
function vozDe(o,p,x){const s=new Float32Array(o.length*2);for(let i=0;i<s.length;i++){const c=i&1?o[i>>1]>>4:o[i>>1]&15,w=PASOV[x];let q=w>>3;if(c&4)q+=w;if(c&2)q+=w>>1;if(c&1)q+=w>>2;p=clamp(p+(c&8?-q:q),-32768,32767);x=clamp(x+SALTOV[c&7],0,88);s[i]=p/32768}return s}
const fuerza=s=>{let v=0;for(const x of s)v+=x*x;return Math.sqrt(v/(s.length||1))};
const TROZOS='registerProcessor("trozos",class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(sampleRate/10|0);this.n=0}process(e){const c=e[0][0];if(c)for(let i=0;i<c.length;i++){this.b[this.n++]=c[i];if(this.n===this.b.length){this.port.postMessage(this.b.slice());this.n=0}}return true}})';
/* L: enlace con cada persona; via 0 conectando, 1 directa, 2 por la sala. hab: quién habla ahora ('yo' incluido). cal: a quién has silenciado */
const HABLA={mic:0,oir:1,pide:0,st:null,L:new Map,cal:new Set,hab:new Set,n:0,nr:0,e:{p:0,x:0},cl:0,pend:0,err:'',an:null,fu:null,wk:null,LIM:7000,
  ICE:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}],bundlePolicy:'max-bundle'},
  vale:()=>SALA.vale()&&!!(window.RTCPeerConnection&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia),
  pista(){return this.st&&this.st.getAudioTracks()[0]||null},
  /* ─── botones ─── */
  async micro(v=!this.mic){if(this.pide||v===!!this.mic)return;this.err='';
    if(v){if(!SALA.dentro()||!this.vale())return;this.pide=1;this.modo(1);this.avisa();let s=null;try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){this.err={NotAllowedError:'No hay permiso para usar el micrófono. Actívalo en los permisos de esta página.',NotFoundError:'No se encuentra ningún micrófono.',NotReadableError:'Otra aplicación está usando el micrófono.'}[e&&e.name]||'No se ha podido encender el micrófono.'}
      this.pide=0;if(!s||!SALA.dentro()){if(s)for(const t of s.getTracks())t.stop();this.modo(0);this.avisa();if(this.err)SALA.avisa('nota',this.err);return}
      this.st=s;this.mic=1;this.pista().onended=()=>this.micro(false);this.oreja();if(!this.dicho){this.dicho=1;SALA.avisa('nota','Te oye toda la sala. Si estáis en la misma habitación, mejor con auriculares.')}}
    else this.apaga();
    for(const l of this.L.values())if(l.tx)l.tx.replaceTrack(this.pista()).catch(()=>{});this.dice();this.revisa();this.avisa()},
  apaga(){if(this.st)for(const t of this.st.getTracks()){t.onended=null;t.stop()}this.st=null;this.mic=0;for(const q of[this.fu,this.wk])if(q)try{q.disconnect()}catch(_){}this.fu=this.wk=this.an=null;this.hab.delete('yo');this.modo(0)},
  altavoz(v){this.oir=v?1:0;for(const l of this.L.values())this.sordina(l);this.dice();this.revisa();this.avisa()},
  calla(id){this.cal.has(id)?this.cal.delete(id):this.cal.add(id);const l=this.L.get(id);if(l)this.sordina(l);this.avisa()},
  toca(z){if(z==='mic')this.micro();else if(z==='oir')this.altavoz(!this.oir);else this.calla(z.slice(2))},
  sordina(l){if(l.au)l.au.muted=!this.oir||this.cal.has(l.id)},
  /* en el iPhone, el volumen y el altavoz dependen de avisar de que se va a hablar */
  modo(v){const a=navigator.audioSession;if(a)try{a.type=v?'play-and-record':'auto'}catch(_){}},
  dice(){this.tD=performance.now();SALA.voz=[this.mic,this.oir];if(SALA.dentro())SALA.di({t:'hola'})},
  avisa(){this.pinta();SALA.avisa('voz')},
  cuelga(){this.apaga();for(const l of[...this.L.values()])this.corta(l);this.cal.clear();this.hab.clear();this.err='';SALA.voz=[0,this.oir];this.baja(false);this.avisa()},
  /* ─── enlaces ─── */
  corta(l){this.suelta(l);if(l.au){l.au.srcObject=null;l.au.remove()}this.L.delete(l.id);this.hab.delete(l.id)},
  suelta(l){const p=l.pc;l.pc=l.tx=l.rx=null;l.ok=0;if(p){p.onconnectionstatechange=p.oniceconnectionstatechange=p.onicecandidate=p.ontrack=null;try{p.close()}catch(_){}}},
  nuevo(id,n){const l={id,k:0,pc:null,tx:null,rx:null,au:null,ok:0,via:0,int:0,t:n,tk:SALA.id<id?-1e9:n,fin:0,cola:[],dicho:0,hh:0,rt:0,nu:0,np:-1,mudo:0,tm:n};this.L.set(id,l);return l},
  rehaz(l){const n=performance.now();l.tk=n;if(SALA.id<l.id)this.ofrece(l);else SALA.di({t:'vo',a:l.id,k:l.k,d:'otra'})},
  /* puede haber enlace y no salir la voz: si en unos segundos no se ha enviado nada, se rehace */
  async saleVoz(l,n){if(!this.mic||!l.ok||!l.tx||n-l.tm<3000)return;l.tm=n;let c=0;try{(await l.tx.getStats()).forEach(s=>{if(s.type==='outbound-rtp')c+=s.packetsSent||0})}catch(_){return}if(c!==l.np){l.np=c;l.mudo=0}else if(++l.mudo>1){l.mudo=0;this.rehaz(l)}},
  /* hace falta un enlace si uno habla y el otro escucha; llama siempre quien tiene el identificador más bajo */
  revisa(){const n=performance.now(),d=SALA.dentro();if(d!==this.de){this.de=d;this.pinta()}
    // el iPhone interrumpe el sonido al encender y apagar el micrófono
    if(AU.cx&&AU.cx.state==='interrupted'&&!document.hidden)AU.cx.resume().catch(()=>{});if(!d){if(this.mic||this.L.size)this.cuelga();return}if(!this.vale())return;for(const l of[...this.L.values()])if(!SALA.G.has(l.id))this.corta(l);let c=0;
    for(const p of SALA.G.values()){if(!p.vz)continue;let l=this.L.get(p.id);if(!(this.mic&&p.vz[1]||p.vz[0]&&this.oir)){if(l){l.fin=l.fin||n;if(n-l.fin>12000)this.corta(l)}continue}
      if(!l)l=this.nuevo(p.id,n);else if(l.fin){l.fin=0;if(!l.ok)l.t=n}
      if(l.ok&&/closed|failed/.test(l.pc&&l.pc.connectionState)){l.ok=l.via=0;l.t=n;l.tk=-1e9;c=1}if(l.ok){this.saleVoz(l,n);continue}
      if(n-l.tk>(l.int<4?9000:45000)){l.int++;this.rehaz(l)}if(l.via!==2&&n-l.t>this.LIM){l.via=2;c=1}}
    // por si se pierde un aviso: quien habla lo repite de vez en cuando
    if(this.mic&&n-(this.tD||0)>5000)this.dice();this.radio();if(c)this.avisa()},
  monta(l,k){this.suelta(l);l.k=k;l.cola=[];l.dicho=0;l.np=-1;l.mudo=0;const pc=l.pc=new RTCPeerConnection(this.ICE);
    pc.onicecandidate=e=>{if(e.candidate&&l.pc===pc&&l.dicho)SALA.di({t:'vo',a:l.id,k,c:e.candidate.toJSON()})};
    pc.ontrack=e=>{if(l.pc!==pc)return;l.rx=e.receiver;const a=l.au||(l.au=document.createElement('audio'));a.autoplay=true;a.setAttribute('playsinline','');a.hidden=true;if(!a.parentNode)document.body.append(a);a.srcObject=new MediaStream([e.track]);this.sordina(l);this.suena(a)};
    pc.onconnectionstatechange=pc.oniceconnectionstatechange=()=>{if(l.pc!==pc)return;const s=pc.connectionState||pc.iceConnectionState;if(s==='connected'||s==='completed'){if(!l.ok){l.ok=l.via=1;l.int=0;this.avisa()}}else if(s==='failed'||s==='disconnected'){const n=performance.now();if(l.ok){l.ok=l.via=0;l.t=n;this.avisa()}l.tk=s==='failed'?-1e9:n-5000}};return pc},
  async ofrece(l){const pc=this.monta(l,++this.n);try{l.tx=pc.addTransceiver(this.pista()||'audio',{direction:'sendrecv'}).sender;await pc.setLocalDescription(await pc.createOffer());await this.manda(l,pc,'offer')}catch(e){console.warn('voz',e)}},
  /* las direcciones que tarden más van sueltas, detrás */
  async manda(l,pc,d){if(pc.iceGatheringState!=='complete')await new Promise(r=>{const q=setTimeout(r,1100);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(q);r()}})});if(l.pc!==pc)return;l.dicho=1;
    // en silencio no se envía nada, y 24 kbps bastan para hablar
    SALA.di({t:'vo',a:l.id,k:l.k,d,s:pc.localDescription.sdp.replace(/(a=fmtp:\d+ [^\r\n]*useinbandfec=1[^\r\n]*)/g,'$1;usedtx=1;maxaveragebitrate=24000')})},
  async vo(p,o){if(o.a!==SALA.id||!this.vale())return;let l=this.L.get(p.id);const s=typeof o.s==='string'&&o.s.length<30000?o.s:'';
    if(o.d==='offer'&&s){if(!this.oir&&!this.mic)return;if(!l)l=this.nuevo(p.id,performance.now());const pc=this.monta(l,o.k);await pc.setRemoteDescription({type:'offer',sdp:s});const t=pc.getTransceivers()[0];if(t){t.direction='sendrecv';l.tx=t.sender;if(this.pista())await l.tx.replaceTrack(this.pista())}await pc.setLocalDescription(await pc.createAnswer());for(const c of l.cola.splice(0))pc.addIceCandidate(c).catch(()=>{});await this.manda(l,pc,'answer');return}
    if(o.d==='otra'){const n=performance.now();if(l&&SALA.id<p.id&&n-l.tk>4000){if(l.ok){l.ok=l.via=0;l.t=n}l.tk=n;this.ofrece(l)}return}
    if(!l||!l.pc||l.k!==o.k)return;const pc=l.pc;if(o.d==='answer'&&s&&pc.signalingState==='have-local-offer'){await pc.setRemoteDescription({type:'answer',sdp:s});for(const c of l.cola.splice(0))pc.addIceCandidate(c).catch(()=>{})}
    else if(o.c&&typeof o.c==='object'){if(pc.remoteDescription)pc.addIceCandidate(o.c).catch(()=>{});else l.cola.push(o.c)}},
  /* si el navegador no deja sonar todavía, suena con el siguiente toque */
  suena(a){const q=a.play();if(q)q.catch(()=>{this.pend=1})},
  /* ─── por la sala, a trozos ─── */
  oreja(){AU.unlock();const c=AU.cx;if(!c||!this.st)return;if(c.state!=='running')c.resume().catch(()=>{});try{this.fu=c.createMediaStreamSource(this.st);this.an=c.createAnalyser();this.an.fftSize=512;this.bf=new Float32Array(512);this.fu.connect(this.an)}catch(_){this.an=null}},
  async radio(){const q=this.mic&&[...this.L.values()].some(l=>l.via===2&&!l.ok&&(SALA.G.get(l.id)||{vz:[]}).vz[1]);if(!q){if(this.wk){try{this.fu.disconnect(this.wk)}catch(_){}this.wk.disconnect();this.wk=null}return}if(this.wk||this.wp||!this.fu)return;const c=AU.cx;this.wp=1;
    try{if(!this.wm){await c.audioWorklet.addModule(URL.createObjectURL(new Blob([TROZOS],{type:'text/javascript'})));this.wm=1}if(this.fu){const w=this.wk=new AudioWorkletNode(c,'trozos');w.port.onmessage=e=>this.trozo(e.data,c.sampleRate);this.fu.connect(w);w.connect(c.destination)}}catch(e){console.warn('voz',e)}this.wp=0},
  trozo(f,sr){if(!this.mic||document.hidden)return;if(fuerza(f)>.012)this.cl=5;else if(!this.cl||!--this.cl)return;const m=Math.max(1,Math.round(sr/11500)),s=new Int16Array(f.length/m|0);for(let i=0;i<s.length;i++){let a=0;for(let k=0;k<m;k++)a+=f[i*m+k];s[i]=clamp(a/m,-1,1)*32767}const{p,x}=this.e,b=vozA(s,this.e);SALA.di({t:'vr',n:++this.nr,r:Math.round(sr/m),p,x,b:btoa(String.fromCharCode(...b))})},
  vr(p,o){if(!AU.cx)AU.unlock();const l=this.L.get(p.id),c=AU.cx,r=+o.r;if(!l||l.ok||!c||!this.oir||this.cal.has(p.id)||!(o.n>l.nu)||!(r>=8000&&r<=16000)||typeof o.b!=='string'||o.b.length>4000)return;l.nu=o.n;const s=vozDe(Uint8Array.from(atob(o.b),q=>q.charCodeAt(0)),clamp(o.p|0,-32768,32767),clamp(o.x|0,0,88)),t=c.currentTime;if(!s.length)return;
    if(!this.gv){this.gv=c.createGain();this.gv.gain.value=1.3;this.gv.connect(c.destination)}if(!(l.rt>t+.01))l.rt=t+.2;if(l.rt>t+1)return;const a=c.createBuffer(1,s.length,r);a.getChannelData(0).set(s);const q=c.createBufferSource();q.buffer=a;q.connect(this.gv);q.start(l.rt);l.rt+=s.length/r;l.lv=fuerza(s);l.vt=performance.now()+(l.rt-t)*1000},
  /* ─── quién habla ─── */
  mide(){if(!this.mic&&!this.L.size&&!this.hab.size)return;const n=performance.now();let c=0;const pon=(id,l,v,si)=>{if(v>.02)l.hh=n+450;const h=!!si&&l.hh>n;if(h!==this.hab.has(id)){h?this.hab.add(id):this.hab.delete(id);c=1}};
    for(const l of this.L.values()){let v=0;if(l.ok){const s=l.rx&&l.rx.getSynchronizationSources&&l.rx.getSynchronizationSources()[0];if(s&&s.timestamp!==l.ts){l.ts=s.timestamp;/* si no dice el volumen: callado casi no llega nada */v=s.audioLevel===undefined?n-(l.tv||0)<220?.05:0:s.audioLevel;l.tv=n}}else if(l.vt>n)v=l.lv;pon(l.id,l,v,this.oir&&!this.cal.has(l.id))}
    let v=0;if(this.an&&!document.hidden){this.an.getFloatTimeDomainData(this.bf);v=fuerza(this.bf)}pon('yo',this,v,this.mic);if(c)this.baja([...this.hab].some(i=>i!=='yo'));if(c||this.hab.size)this.pinta()},
  /* la música y los ruidos se apartan mientras alguien habla */
  baja(v){const c=AU.cx;if(!c||!AU.out||!v&&!this.gb)return;if(!this.gb){this.gb=c.createGain();this.gb.gain.value=1.7;AU.out.disconnect();AU.out.connect(this.gb);this.gb.connect(c.destination)}this.gb.gain.setTargetAtTime(v?.65:1.7,c.currentTime,v?.07:.5)},
  /* ─── lo que se ve ─── */
  pinta(){const b=$('bMic'),h=$('hablan');if(b){const s=SALA.dentro()&&this.vale(),k=(this.mic?'on':'')+(this.hab.has('yo')?' hab':'')+(this.pide?' pide':'');b.hidden=!s;if(b.className!==k)b.className=k;if(b._m!==this.mic){b._m=this.mic;b.innerHTML=icoVoz('mic',this.mic);b.setAttribute('aria-pressed',!!this.mic)}}
    if(h){const t=[...this.hab].map(i=>SALA.G.get(i)).filter(Boolean).map(p=>`<span>${icoVoz('oir',1)}${p.f.n||'Alguien'}</span>`).join('');if(h._t!==t)h.innerHTML=h._t=t}for(const e of document.querySelectorAll('[data-h]'))e.classList.toggle('hab',this.hab.has(e.dataset.h))},
  botones(){if(!this.vale())return'';const b=(z,on,t,s)=>`<button data-z="${z}" class="${on?'on':''}" aria-pressed="${!!on}">${icoVoz(z,on)}<span>${t}<small>${s}</small></span></button>`;return`<div class="voz" data-h="yo">${b('mic',this.mic,'Micrófono',this.pide?'Pidiendo permiso':this.mic?'Te oyen':'Apagado')}${b('oir',this.oir,'Altavoz',this.oir?'Les oyes':'Apagado')}</div>`},
  /* para la lista de la sala: cómo está la voz de cada cual, y el botón de silenciar */
  como(p){if(!p.vz||!p.vz[0])return'';if(this.cal.has(p.id))return'silenciado';const l=this.L.get(p.id);return!this.oir?'con micrófono':!l||!l.ok&&l.via!==2?'conectando la voz':'con micrófono'},
  callar(p){if(!p.vz||!p.vz[0]&&!this.cal.has(p.id))return'';const c=this.cal.has(p.id);return`<button class="mu" data-z="c:${p.id}" aria-pressed="${c}" aria-label="${c?'Volver a oír a':'Silenciar a'} ${p.f.n||'esta persona'}">${icoVoz('oir',!c)}</button>`}};
Object.assign(SALA.en,{fuera:()=>HABLA.cuelga(),vo:(p,o)=>{HABLA.vo(p,o).catch(e=>console.warn('voz',e))},vr:(p,o)=>HABLA.vr(p,o)});
if(typeof addEventListener==='function'&&$('bMic')){setInterval(()=>HABLA.revisa(),700);setInterval(()=>HABLA.mide(),130);
  $('bMic').addEventListener('click',()=>{AU.unlock();HABLA.micro()});
  addEventListener('keydown',e=>{if((e.key==='b'||e.key==='B')&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA/.test(e.target&&e.target.tagName)&&SALA.dentro())HABLA.micro()});
  for(const q of['pointerdown','touchend','click','keydown'])addEventListener(q,()=>{if(HABLA.pend){HABLA.pend=0;for(const l of HABLA.L.values())if(l.au)HABLA.suena(l.au)}},{capture:true,passive:true});
  // con la página escondida, el micrófono calla
  document.addEventListener('visibilitychange',()=>{const q=HABLA.pista();if(q)q.enabled=!document.hidden;if(!document.hidden)for(const l of HABLA.L.values())if(l.au&&l.au.paused)HABLA.suena(l.au)});HABLA.pinta()}
