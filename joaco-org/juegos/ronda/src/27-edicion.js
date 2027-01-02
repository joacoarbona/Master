/* ───────── edición: qué versión es esta página y si en la web hay otra más nueva (botón de Ajustes, igual en los tres juegos) ───────── */
/* montar.mjs pone aquí { id, dia, web } y deja lo mismo en edicion.json, al lado de la página; en un artefacto de Claude se queda en null y no hay botón */
const EDICION=/*__EDICION__*/null;
const NUEVA={est:'',n:null,bt:null,cuando:t=>new Date(t).toLocaleString('es-ES',{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}).replace(', ',' a las '),
  /* la fila: bt(texto, destacado) pinta el botón al modo de cada juego */
  fila(bt){if(!EDICION)return'';this.bt=bt;const e=this.est,[t,b]={'':['Es la del '+this.cuando(EDICION.dia)+'.','Buscar actualizaciones'],mira:['Mirando en la web…','Buscando…'],igual:['Tienes la última, la del '+this.cuando(EDICION.dia)+'.','Buscar actualizaciones'],hay:['Hay una nueva, del '+(this.n?this.cuando(this.n.dia):'')+'. Tu partida se guarda.','Actualizar ahora'],baja:['Descargando la nueva…','Un momento…'],sin:['No se ha podido. ¿Tienes conexión?','Probar otra vez']}[e];return`<div class="fil" data-nueva><span>Versión del juego<small role="status">${t}</small></span>${bt(b,e==='hay')}</div>`},
  pinta(){const e=document.querySelector('[data-nueva]');if(!e)return;const f=e.contains(document.activeElement);e.outerHTML=this.fila(this.bt);if(f){const b=document.querySelector('[data-nueva] button');if(b)b.focus({preventScroll:true})}},
  pon(e){this.est=e;this.pinta()},
  /* primer toque: mira si hay otra; si la hay, el segundo la trae */
  async toca(){const e=this.est;if(e==='mira'||e==='baja'||!EDICION)return;if(e==='hay')return this.trae();this.pon('mira');const t=Date.now();let r='sin';
    try{const q=await fetch(`/${EDICION.web}/edicion.json?${t.toString(36)}`,{cache:'no-store'}),j=q.ok&&await q.json();if(j&&j.id){this.n=j;r=j.id===EDICION.id?'igual':'hay'}}catch(_){}
    this.limpia();setTimeout(()=>this.pon(r),Math.max(0,500-(Date.now()-t)))},
  /* la página nueva tiene que llegar entera antes de soltar la que hay */
  async trae(){this.pon('baja');try{typeof guarda==='function'?guarda():Game.save()}catch(_){}
    try{const q=await fetch(location.pathname+location.search,{cache:'reload'});if(!q.ok||!(await q.text()).includes(this.n.id))throw 0;try{sessionStorage.setItem('ronda-nueva',this.n.id)}catch(_){}location.reload()}catch(_){this.pon('sin')}},
  /* el service worker de la web guarda una copia de cada consulta: fuera */
  async limpia(){try{for(const k of await caches.keys()){const c=await caches.open(k);for(const r of await c.keys())if(r.url.includes('/edicion.json?'))c.delete(r)}}catch(_){}},
  /* recién actualizado, se dice una vez, cuando la ciudad ya está puesta */
  saluda(){let v=null;try{v=sessionStorage.getItem('ronda-nueva');sessionStorage.removeItem('ronda-nueva')}catch(_){}if(!v||!EDICION||v!==EDICION.id)return;const e=document.createElement('div');e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:99;padding:10px 18px;border-radius:12px;background:#12301f;color:#fff;font:600 17px/1.3 "Barlow Condensed",sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.35);max-width:88vw;text-align:center';e.textContent='Juego actualizado: ya tienes la versión del '+this.cuando(EDICION.dia)+'.';const t=setInterval(()=>{if(!window.READY)return;clearInterval(t);document.body.appendChild(e);setTimeout(()=>e.remove(),7000)},300)}};
NUEVA.saluda();
