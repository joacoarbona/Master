/* ───────── girar inclinando el móvil o la tableta, y que la pantalla no se apague en carrera ───────── */
/* Mide cuánto se ladea la pantalla respecto al horizonte, así que da igual llevarla de pie o casi tumbada.
   Usa deviceorientation, que da los mismos signos en iPhone y en Android. El iPhone y el iPad piden permiso, solo
   dejan preguntar tras un toque y lo olvidan al cerrar: por eso se vuelve a pedir con el primer toque. */
const INC={on:false,est:'',a:0,f:0,ult:0,base:0,des:0,pr:false,
  hay(){return typeof DeviceOrientationEvent!=='undefined'&&navigator.maxTouchPoints>0},
  pide(){return typeof DeviceOrientationEvent.requestPermission==='function'},
  /* cómo está girada la pantalla: 0, 90 (borde de arriba a la izquierda), 180 o 270 */
  giro(){const o=typeof window.orientation==='number'?window.orientation:screen.orientation&&screen.orientation.angle||0;return(Math.round(o/90)*90%360+360)%360},
  /* grados que baja el lado derecho de la pantalla; beta y gamma, del aparato; g, el giro de la pantalla */
  ladea(b,c,g){b*=Math.PI/180;c*=Math.PI/180;const X=-Math.cos(b)*Math.sin(c),Y=Math.sin(b),q=g===90?[-Y,X]:g===270?[Y,-X]:g===180?[-X,-Y]:[X,Y];return Math.atan2(-q[0],Math.max(q[1],.75))*180/Math.PI},
  oye(e){const b=e.beta,c=e.gamma;if(!Number.isFinite(b)||!Number.isFinite(c))return;const t=performance.now(),g=this.giro(),n=this.ladea(b,c,g);this.ult=t;
    // si la pantalla gira en plena carrera es que te has pasado de volante: se sigue midiendo con la de antes hasta que la sujetes recta
    if(g===this.base||PAN.modal())this.base=g,this.des=0;else if(Math.abs(n)>12)this.des=0;else if(!this.des)this.des=t;else if(t-this.des>800)this.base=g,this.des=0;
    this.a=this.ladea(b,c,this.base)},
  /* volante de −1 a 1: sin temblor en el centro y a tope antes de que el móvil llegue a girar la pantalla */
  paso(dt){const A=[36,27,19][AJ.incS];this.f+=(this.a-this.f)*Math.min(1,dt*22);const q=clamp((Math.abs(this.f)-2.5)/(A-2.5),0,1);return Math.sign(this.f)*Math.pow(q,1.2)},
  /* Sí o No en Ajustes; tiene que llamarse desde un toque */
  async pon(v){if(!v){this.on=false;this.est='';AJ.inc=0;return this.dice()}
    AJ.inc=1;this.est='pide';this.dice();if(this.pide()){let r='';try{r=await DeviceOrientationEvent.requestPermission()}catch(_){r='toque'}if(r!=='granted'){this.on=false;this.est=r==='toque'?'':'no';if(r!=='toque')AJ.inc=0;return this.dice()}}
    this.escucha();const t=performance.now();setTimeout(()=>{if(this.ult<t&&AJ.inc){this.on=false;this.est='sin';AJ.inc=0;this.dice()}},1800)},
  escucha(){this.on=true;this.est='';this.base=this.giro();if(!this.fn)addEventListener('deviceorientation',this.fn=e=>this.oye(e));this.dice()},
  dice(){document.body.classList.toggle('inclina',this.on);guarda();if(MD.nudo&&!this.on)MD.nudo(0);PAN.refresca()},
  ini(){if(!AJ.inc||!this.hay())return;if(!this.pide())return this.escucha();
    // si ya se dio permiso en esta sesión, no hace falta el toque
    DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')this.escucha()}).catch(()=>{});
    document.addEventListener('click',()=>{if(AJ.inc&&!this.on&&this.est==='')this.pon(1)},{capture:true,once:true})},
  /* filas de Ajustes y de la pausa */
  fila(seg){if(!this.hay())return'';const e=this.est,t={pide:'Pulsa «Permitir» cuando te pregunte.',no:'No hay permiso. Cierra del todo Safari (o el juego, si lo tienes como app), ábrelo otra vez y pulsa «Permitir».',sin:'Este aparato no envía el movimiento.'}[e]||'El móvil o la tableta hacen de volante.';return`<div class="fil" data-inc><span>Girar inclinando<small role="status">${t}</small></span>${seg('inc',[[1,'Sí'],[0,'No']])}</div>${this.on?`<div class="fil" data-inc><span>Cuánto hay que inclinar</span>${seg('incS',[[0,'Mucho'],[1,'Normal'],[2,'Poco']])}</div>`:''}`}};
/* con un mando, o inclinando, nadie toca la pantalla y el aparato la apagaría a media carrera */
const VELA={w:null,q:false,async pon(v){this.q=v;try{if(v&&!this.w&&navigator.wakeLock&&!document.hidden){const w=await navigator.wakeLock.request('screen');if(!this.q){w.release();return}this.w=w;w.addEventListener('release',()=>{if(this.w===w)this.w=null})}else if(!v&&this.w){const w=this.w;this.w=null;await w.release()}}catch(_){}}};
