/* ───────── en joaco.org: se guarda para abrir sin conexión con el sw.js general ───────── */
if(document.querySelector('link[data-sw]')&&'serviceWorker'in navigator&&isSecureContext){const q=setInterval(()=>{if(!window.READY)return;clearInterval(q);
  navigator.serviceWorker.register('/sw.js').then(async()=>{const w=navigator.serviceWorker;await w.ready;if(!w.controller)await new Promise(r=>{w.addEventListener('controllerchange',r,{once:true});setTimeout(r,4000)});
    for(const u of[location.pathname,...[...document.querySelectorAll('link[data-sw]')].map(l=>l.href)])fetch(u).catch(()=>{})}).catch(()=>{})},2500)}
