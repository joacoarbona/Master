/* ───────── puertas abiertas en el mundo abierto: monedas por mirarlo todo, plano y álbum ───────── */
ICO.casa='M3 11.500L12 4l9 7.500M5.500 9.800V20.500h13V9.800M9.800 20.500v-6.300h4.400v6.300';
const PUERTAS={hechas(){return CASAS.L.filter(c=>CASAS.ve(c)===c.total).length},
  ini(){for(const k in AJ.cas)if(!CASAS.V[k])delete AJ.cas[k];else AJ.cas[k]=(AJ.cas[k]|0)&(1<<CASAS.V[k].total)-1;CASAS.vio=AJ.cas;CASAS.guarda=guarda},
  /* primero se lee lo que cuenta la última cosa; luego, el premio */
  paso(dt){if(!(this.t>0))return;this.t-=dt;if(this.t>0)return;const c=this.c,n=this.hechas();MON.suma(25);AU.sfx('star');estallido(PL.x,PL.y+1.800,PL.z,['#ffcf1a','#ffffff','#7fc4ff'],26,4,.13,2);if(n===CASAS.L.length&&!(AJ.vis.casas>=n)){AJ.vis.casas=n;MON.suma(100);UI.toast('¡Todas las casas!','Te conoces Ronda por dentro. 125 monedas para ti.',6500)}else UI.toast('Casa vista entera',`${c.n}. 25 monedas, y van ${n} de ${CASAS.L.length}.`,5000);guarda()},
  lista(){return`<h3>Puertas abiertas: ${this.hechas()} de ${CASAS.L.length} casas</h3><p>Busca las chispas doradas de cada casa y mírala entera: son 25 monedas.</p><ul class="cas">${CASAS.L.map(c=>{const v=CASAS.ve(c);return`<li class="${v===c.total?'ya':''}"><i>${icono(v===c.total?'hecho':'casa')}</i><span><b>${c.n}</b>${c.era===2?'Siglo XV':'Hoy'} · ${v} de ${c.total} cosas</span></li>`}).join('')}</ul>`},
  pines(){return CASAS.L.map(c=>({ico:'casa',x:c.puerta[0],z:c.puerta[2],y:c.puerta[1],e:c.era,n:c.n,sub:`Se puede entrar · ${CASAS.ve(c)} de ${c.total} cosas vistas`,punto:1,he:CASAS.ve(c)===c.total}))}};
CASAS.entera=c=>{PUERTAS.c=c;PUERTAS.t=5};
CASAS.premio=()=>MON.suma(15);
/* quien va deprisa o está en otra cosa no oye la historia: se la cuentan cuando vuelva */
{const c=CASAS.calla;CASAS.calla=()=>c()||!!(ENC.a||JUE.j||HAZ.a||MUN.e)||!!YO&&Math.abs(YO.v)>7}
{const a=UI.h_album;UI.h_album=()=>a().replace('<div class="cuer">','<div class="cuer">'+PUERTAS.lista())}
