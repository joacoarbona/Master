/* Tarjeta en directo · app sin conexión. Lo genera src/build_pages.py a partir de src/pwa/sw_card.js: no editar la copia de joaco.org a mano.
   - Es aparte del service worker del juego (su ámbito, /sedberghprep/tarjeta/, es más concreto y gana en las páginas de la tarjeta) y pesa poco: la página,
     los datos de los campos (card.json), la foto aérea del mapa, el suelo del plan del hoyo, los iconos, el QR y las fuentes.
   - Su caché empieza por «vt-», así no la borran ni el juego (vg-…) ni la web de joaco.org (joaco-…).
   - La tarjeta se abre siempre desde la copia (al momento, con o sin cobertura en el campo). Cuando hay versión nueva, el navegador instala este
     fichero en segundo plano y la tarjeta enseña «Versión nueva lista · Actualizar» (mensaje skip): la partida está guardada en el móvil y sigue igual.
   - Lo demás (directo por MQTT, la nube del grupo en Supabase, el viento) va por la red como siempre. */
const V='f63d06ac58', PRE='vt-sedberghprep-', CACHE=PRE+V, SCOPE='/sedberghprep/tarjeta/', CORE=[["/sedberghprep/tarjeta/", "da57fe1eaeab8c90"], ["/sedberghprep/data/card.json", "57f1eea4c365c1e8"], ["/sedberghprep/data/ortho_map_2048.jpg", "d36d9d8e773f52b8"], ["/sedberghprep/data/surface_core.rle", "b7ade486ab3ad27b"], ["/sedberghprep/tarjeta/icons/icon-180.png", "f68ced8d2ce323f0"], ["/sedberghprep/tarjeta/icons/icon-192.png", "9219ab81dae3dd14"], ["/sedberghprep/tarjeta/icons/icon-512.png", "427fe4639a1ef6af"]], OPT=["https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js", "/sedberghprep/tarjeta/manifest.webmanifest"], FONTS=["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Figtree:wght@400;500;600;700;800&display=swap"], MB=1.9;
const HK='x-vg-h';
function say(m){ return self.clients.matchAll({includeUncontrolled:true,type:'window'}).then(cs=>cs.forEach(c=>c.postMessage(m))).catch(()=>{}); }
async function getOne(u,h,c,old){
  for(const k of old){ const o=await caches.open(k), r=await o.match(u); if(r&&r.headers.get(HK)===h){ await c.put(u,r); return; } }
  let err=null;
  for(let i=0;i<3;i++){ try{ const r=await fetch(u,{mode:'cors',credentials:'omit',cache:i?'reload':'default'}); if(!r.ok) throw new Error(u+' '+r.status);
      const hd=new Headers(r.headers); hd.set(HK,h); await c.put(u,new Response(await r.blob(),{status:200,statusText:'OK',headers:hd})); return; }catch(e){ err=e; } }
  throw err; }
self.addEventListener('install',e=>{ e.waitUntil((async()=>{
  const c=await caches.open(CACHE), old=(await caches.keys()).filter(k=>k.startsWith(PRE)&&k!==CACHE), tot=CORE.length; let n=0;
  say({t:'ct',v:V,n:0,tot});
  const q=CORE.slice(); await Promise.all([0,1,2].map(async()=>{ while(q.length){ const [u,h]=q.shift(); await getOne(u,h,c,old); n++; say({t:'ct',v:V,n,tot}); } }));
  for(const u of OPT){ try{ const r=await fetch(u,{mode:'cors',credentials:'omit'}); if(r.ok) await c.put(u,r); }catch(e){} }
  for(const u of FONTS){ try{ const r=await fetch(u); if(!r.ok) continue; const css=await r.clone().text(); await c.put(u,r);
      await Promise.all([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>fetch(m[1],{mode:'cors'}).then(x=>x.ok?c.put(m[1],x):0).catch(()=>{}))); }catch(e){} }
  say({t:'ct',v:V,n:tot,tot,done:1}); })()); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PRE)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>say({t:'ct',v:V,active:1}))); });
self.addEventListener('message',e=>{ const d=e.data||{}; if(d.t==='skip') self.skipWaiting(); else if(d.t==='status'&&e.source){ const src=e.source; e.waitUntil(caches.open(CACHE).then(async c=>{ let n=0; for(const [u] of CORE) if(await c.match(u)) n++;
    src.postMessage({t:'ct',v:V,n,tot:CORE.length,mb:MB,st:1}); })); } });
function fromCache(req,ign){ return caches.open(CACHE).then(c=>c.match(req,{ignoreSearch:!!ign})); }
function store(req,res){ if(res&&res.ok&&(res.type==='basic'||res.type==='cors')){ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(req,cp)).catch(()=>{}); } return res; }
self.addEventListener('fetch',e=>{
  const q=e.request; if(q.method!=='GET') return; const u=new URL(q.url), same=u.origin===self.location.origin;
  if(q.mode==='navigate'){ if(same&&u.pathname.startsWith(SCOPE)) e.respondWith(fromCache(SCOPE).then(r=>r||fetch(q))); return; }
  if(same){ const k=CORE.find(x=>x[0]===u.pathname); if(k||u.pathname.startsWith(SCOPE)) e.respondWith(fromCache(q,true).then(r=>r||fetch(q))); return; }
  if(/(^|\.)(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)) e.respondWith(fromCache(q).then(r=>r||fetch(q).then(x=>store(q,x))));
});
