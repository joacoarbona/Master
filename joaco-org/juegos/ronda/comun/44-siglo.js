/* ───────── cambio de siglo: SIGLO.pon(e) lo deja puesto; SIGLO.cruza(e,x,y,z) abre la otra ciudad como una onda; SIGLO.paso(dt) en cada fotograma ───────── */
/* usa #flash y la clase .ayer del body */
/* cambio de siglo al cruzar el arco: la otra ciudad se abre desde el kart como una onda */
const SIGLO={e:1,r:0,on:false,pon(e){this.on=false;this.e=e;eraNow(e);document.body.classList.toggle('ayer',e===2)},
  cruza(e,x,y,z){if(e===this.e)return;this.e=e;document.body.classList.toggle('ayer',e===2);AU.sfx('time');const f=$('flash');f.className='';void f.offsetWidth;f.className='on';if(QL.lv<2){eraNow(e);return}this.on=true;this.r=1;eraG[1].visible=eraG[2].visible=true;UN.uIn.value=e;UN.uC.value.set(x,y,z);UN.uRing.value=1;VEG.era=-1;UN.uR.value=1},
  paso(dt){if(!this.on)return;this.r+=dt*(60+this.r*4.2);UN.uR.value=this.r;UN.uRing.value=clamp(1.2-this.r/240,0,1);if(this.r>520){this.on=false;eraNow(this.e)}}};
