/* ───────── materiales: luz, niebla, farolas y la burbuja del tiempo ───────── */
const V3=(x,y,z)=>new THREE.Vector3(x,y,z), COL=c=>new THREE.Color(c);
const UN={uT:{value:0},uC:{value:V3(0,0,0)},uR:{value:0},uIn:{value:2},uRing:{value:0},uNight:{value:0},uSun:{value:V3(0,1,0)},
  uFog:{value:COL('#d8dfe6')},uFogS:{value:COL('#ffe2b0')},uFogD:{value:.0011},uKit:{value:null},uFac:{value:null},uGA:{value:null},uGB:{value:null},uAO:{value:null},
  uHs:{value:null},uHsR:{value:new THREE.Vector4(0,0,1,1)},uLamp:{value:Array.from({length:6},()=>new THREE.Vector4(0,-999,0,0))},/* faros: [sitio, fuerza] y [hacia dónde, coseno del borde]; con fuerza 0 no hay */uFaro:{value:[new THREE.Vector4(0,-999,0,0),new THREE.Vector4(0,0,1,.86)]},uWind:{value:1},uCloud:{value:.25},uSat:{value:1},uPZ:{value:null},uPZr:{value:new THREE.Vector4(0,0,1,1)}};
const GL_COMMON=`
uniform float uT,uR,uIn,uRing,uNight,uFogD,uCloud;uniform vec3 uC,uSun,uFog,uFogS;uniform sampler2D uHs;uniform vec4 uHsR;uniform vec4 uLamp[6];uniform vec4 uFaro[2];
varying vec3 vWp;varying vec3 vWn;
#ifndef FMAX
#define FMAX .9
#endif
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y);}
float fragEra(){return distance(vWp,uC)<uR?uIn:3.-uIn;}
float sunLit(){vec2 u=(vWp.xz-uHsR.xy)*uHsR.zw;float h=texture2D(uHs,u).r;float a=smoothstep(h-3.,h+3.5,vWp.y+.6);
  float c=vnoise(vWp.xz*.0065+uT*.013)*.65+vnoise(vWp.xz*.019-uT*.017)*.35;return a*mix(1.,smoothstep(.30,.62,c),uCloud);}
vec3 bumpN(vec3 P,vec3 N,float h,float s){vec3 dx=dFdx(P),dy=dFdy(P);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);return normalize(abs(d)*N-s*sign(d)*(hx*r1+hy*r2));}
vec3 bumpG(vec3 P,vec3 N,vec2 g){vec3 dx=dFdx(P),dy=dFdy(P);vec3 r1=cross(dy,N),r2=cross(N,dx);float d=dot(dx,r1);return normalize(abs(d)*N-sign(d)*(g.x*r1+g.y*r2));}
vec3 lampLight(vec3 alb,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=uLamp[i].xyz-vWp;float d2=dot(l,l);if(d2<900.){float a=uLamp[i].w/(1.+d2*.045)*smoothstep(900.,300.,d2);s+=a*(max(dot(n,l/sqrt(d2)),0.)*.75+.25);}}float f=0.;if(uFaro[0].w>0.){vec3 l=vWp-uFaro[0].xyz;float d=length(l);l/=d;f=uFaro[0].w*smoothstep(uFaro[1].w,uFaro[1].w+.10,dot(l,uFaro[1].xyz))*smoothstep(62.,16.,d)/(1.+d*.05)*(max(-dot(n,l),0.)*.6+.4);}return alb*(vec3(1.,.63,.30)*s+vec3(1.,.90,.70)*f)*uNight;}
vec3 aerial(vec3 c){vec3 v=vWp-cameraPosition;float d=length(v);v/=d;float f=1.-exp(-pow(d*uFogD,1.25));f*=mix(1.,.80,smoothstep(60.,170.,vWp.y));float s=pow(max(dot(v,uSun),0.),5.);vec3 fc=mix(uFog,uFogS,s*.8);fc*=mix(vec3(1.),vec3(.80,.87,1.),smoothstep(500.,3600.,d)*(1.-s*.6));return mix(c,fc,clamp(f,0.,1.)*FMAX);}
vec3 ringGlow(vec3 c){if(uRing<=0.)return c;float d=abs(distance(vWp,uC)-uR);float n=vnoise(vWp.xz*1.3+vWp.y*1.7+uT*3.);float g=smoothstep(3.2,0.,d+n*1.6);float t=smoothstep(26.,0.,d)*.22;return c+uRing*(vec3(1.,.74,.28)*g*3.2+vec3(.95,.62,.25)*t);}
`;
const LFB=()=>THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= sunLit();');
/* o: {era, key, vd, vb (tras begin_vertex), fd, map, nrm, emi, un} */
function patch(m,o={}){const era=o.era||0;m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,UN,o.un||{});
    sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>\nuniform float uT,uWind;varying vec3 vWp;varying vec3 vWn;\n${o.vd||''}`)
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>\n${o.vn||''}`)
      .replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>\nvWn=inverseTransformDirection(transformedNormal,viewMatrix);')
      .replace('#include <begin_vertex>',`#include <begin_vertex>\n${o.vb||''}`)
      .replace('#include <project_vertex>',`vec4 wp4=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp4=instanceMatrix*wp4;
#endif
wp4=modelMatrix*wp4;${o.vw||''}vWp=wp4.xyz;vec4 mvPosition=viewMatrix*wp4;gl_Position=projectionMatrix*mvPosition;`)
      .replace('#include <worldpos_vertex>','vec4 worldPosition=wp4;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>\n${o.def||''}\n${GL_COMMON}\n${o.fd||''}`)
      .replace('#include <clipping_planes_fragment>',era?`if(fragEra()!=${era}.)discard;`:'')
      .replace('#include <map_fragment>',o.map||'#include <map_fragment>')
      .replace('#include <normal_fragment_maps>',o.nrm||'')
      .replace('#include <emissivemap_fragment>',o.emi||'')
      .replace('#include <lights_fragment_begin>',LFB())
      .replace('#include <opaque_fragment>',`outgoingLight+=lampLight(diffuseColor.rgb,normalize(vWn)*faceDirection);${o.post||''}outgoingLight=ringGlow(aerial(outgoingLight));gl_FragColor=vec4(outgoingLight,diffuseColor.a);`);
  };m.customProgramCacheKey=()=>'r'+era+(o.key||'');return m}
const KIT_VD='attribute vec3 auv;varying vec3 vAuv;', KIT_VB='vAuv=auv;';
const mats={};
function buildMats(){
  const kit=era=>patch(new THREE.MeshLambertMaterial({vertexColors:true}),{era,key:'kit',vd:KIT_VD,vb:KIT_VB,un:{},
    fd:'uniform highp sampler2DArray uKit;varying vec3 vAuv;vec2 kG;',
    map:'vec4 kt=texture(uKit,vAuv);diffuseColor.rgb*=kt.rgb;kG=vec2(texture(uKit,vec3(vAuv.xy+dFdx(vAuv.xy),vAuv.z)).a,texture(uKit,vec3(vAuv.xy+dFdy(vAuv.xy),vAuv.z)).a)-kt.a;',
    nrm:'normal=bumpG(-vViewPosition,normal,kG*.062/(1.+length(vViewPosition)*.05));'});
  const fac=era=>patch(new THREE.MeshLambertMaterial({vertexColors:true}),{era,key:'fac',vd:'attribute vec3 auv;attribute float aid;varying vec3 vAuv;varying float vId;',vb:'vAuv=auv;vId=aid;',
    fd:'uniform highp sampler2DArray uFac;varying vec3 vAuv;varying float vId;float gM;',
    map:'vec4 kt=texture(uFac,vAuv);gM=kt.a;diffuseColor.rgb*=mix(vColor,vec3(min(1.,vColor.g*1.2)),gM)*kt.rgb;',
    emi:'float vi=floor(vId+.5),on=step(.42,hash12(vec2(vi,floor(vi*7.3)+2.)));float fl=.85+.15*sin(uT*1.7+vi*9.);totalEmissiveRadiance+=vec3(1.,.66,.30)*gM*on*fl*uNight*.95;',
    post:'{vec3 vv=normalize(cameraPosition-vWp);vec3 nn=normalize(vWn);float fr=pow(1.-max(dot(vv,nn),0.),3.);vec3 rr=reflect(-vv,nn);vec3 sk=mix(uFog,uFog*.75+vec3(.05,.10,.18),clamp(rr.y*2.,0.,1.));outgoingLight=mix(outgoingLight,sk*(1.-uNight*.8),gM*(.05+.42*fr));outgoingLight+=gM*uFogS*pow(max(dot(rr,uSun),0.),60.)*1.6*(1.-uNight);}'});
  // el color de vértice ya se multiplica en map: anulamos color_fragment en fachadas
  const f2=m=>{const b=m.onBeforeCompile;m.onBeforeCompile=s=>{b(s);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','')};return m};
  const iron=(era,t)=>patch(new THREE.MeshLambertMaterial({map:t,alphaTest:.45,side:THREE.DoubleSide,vertexColors:true}),{era,key:'iron',emi:'totalEmissiveRadiance+=step(.86,diffuseColor.r)*step(diffuseColor.b,.72)*step(.6,diffuseColor.g)*vec3(1.,.72,.36)*uNight*2.2;'});
  mats.ironTex=buildIronTex();mats.rejaTex=buildRejaTex();
  for(const e of[1,2,0]){mats['kit'+e]=kit(e);mats['iron'+e]=iron(e,mats.ironTex);mats['reja'+e]=iron(e,mats.rejaTex)}
  mats.fac1=f2(fac(1));mats.fac2=f2(fac(2));
  mats.agu1=patch(new THREE.MeshPhongMaterial({vertexColors:true,shininess:240,specular:'#6d8794'}),{era:1,key:'agu',map:'{vec2 q=vWp.xz*1.55;float a=vnoise(q+vec2(uT*.34,uT*.20)),b=vnoise(q*1.45+vec2(7.3-uT*.27,uT*.31)),l=smoothstep(.80,1.,1.-abs(a-b)*3.4);diffuseColor.rgb*=.82+.34*a;diffuseColor.rgb+=l*vec3(.20,.27,.25)*(1.-uNight*.5);}',emi:'totalEmissiveRadiance+=diffuseColor.rgb*uNight*.62;'});
  mats.glow=new THREE.MeshBasicMaterial({color:'#ffd27a'});
  mats.terrain=patch(new THREE.MeshLambertMaterial({}),{key:'ter',vd:'attribute vec3 aux;varying vec3 vAux;',vb:'vAux=aux;',
    fd:`uniform highp sampler2DArray uKit;uniform sampler2D uGA,uGB,uAO,uPZ;uniform vec4 uPZr;varying vec3 vAux;float tH;vec2 rG=vec2(0.);
vec4 K(vec2 u,float l){return texture(uKit,vec3(u,l));}vec4 KG(vec2 u,vec2 a,vec2 b,float l){return textureGrad(uKit,vec3(u,l),a,b);}`,
    map:`vec2 W=vWp.xz;vec2 gu=(W+vec2(590.,1012.))/vec2(1412.,1332.);vec3 nW=normalize(vWn);float era=fragEra();
float inb=step(0.,gu.x)*step(gu.x,1.)*step(0.,gu.y)*step(gu.y,1.);
float n1=vnoise(W*.045),n2=vnoise(W*.31+7.);float edge=(K(W/5.,13.).a-.5)*.22;
vec4 gr=K(W/4.6,10.),ea=K(W/5.5,11.);
float dry=smoothstep(.25,.8,n1*.7+n2*.3);vec3 c=mix(gr.rgb*vec3(.86,.95,.72),ea.rgb*vec3(.92,.90,.80),dry*.72+.08);tH=mix(gr.a,ea.a,dry);
vec3 ao3=texture2D(uAO,gu).rgb;float ao;vec2 wx=dFdx(W),wy=dFdy(W);
if(era<1.5){vec3 g=texture2D(uGA,gu).rgb*inb;ao=ao3.r;
  float city=smoothstep(1.,14.,vAux.z);c=mix(c,ea.rgb*vec3(.93,.90,.84),city*.55);
  float gn=smoothstep(.42,.58,g.b+edge*.6);vec3 lawn=gr.rgb*vec3(.80,1.0,.62)*(.84+.32*n1);c=mix(c,lawn,gn);tH=mix(tH,gr.a,gn);
  float as=smoothstep(.44,.56,g.g);vec4 A=K(W/4.7,9.);c=mix(c,A.rgb*1.02,as);tH=mix(tH,A.a*.3,as);
  float pv=smoothstep(.44,.56,g.r);float old=smoothstep(-40.,20.,W.x);vec4 cb=K(W/2.5,7.),ls=K(W/2.1,8.);cb.rgb=mix(vec3(.62,.585,.53),cb.rgb,.62);float mx=clamp(old+smoothstep(.62,.75,n1)*.0,0.,1.);
  vec3 pc=mix(ls.rgb*vec3(1.,.965,.90),cb.rgb*vec3(1.02,.96,.86),mx);float ph=mix(ls.a,cb.a,mx);
  float pathy=smoothstep(4.,-6.,vAux.z);pc=mix(pc,ea.rgb*vec3(1.04,.98,.86),pathy);ph=mix(ph,ea.a*.5,pathy);
  c=mix(c,pc,pv);tH=mix(tH,ph,pv);
  float bord=smoothstep(.10,.44,g.r)*(1.-pv)*as;c=mix(c,vec3(.52,.50,.47),bord*.6);
  // plaza de María Auxiliadora: canto en hiladas (r), albero (g), losas (b); sin nada, tierra de los macizos
  vec2 pu=(W-uPZr.xy)*uPZr.zw;if(pu.x>0.&&pu.x<1.&&pu.y>0.&&pu.y<1.){vec4 z=textureGrad(uPZ,pu,wx*uPZr.zw,wy*uPZr.zw);if(z.a>.004){const mat2 G=mat2(-.66913,.74314,.74314,.66913);vec2 q=G*W,qa=G*wx,qb=G*wy;
    vec4 pc=KG(q/2.05,qa/2.05,qb/2.05,17.),pf=KG(q.yx/7.3,qa.yx/7.3,qb.yx/7.3,15.),pl=KG(q/2.4,qa/2.4,qb/2.4,8.),pt=KG(q/3.1,qa/3.1,qb/3.1,11.);
    vec3 m=pt.rgb*vec3(.47,.335,.25)*(.8+.4*n2);float h=pt.a;float w=smoothstep(.25,.75,z.g);m=mix(m,vec3(.73,.685,.60)*(.52+.42*dot(pf.rgb,vec3(.5,.4,.1))+.16*pt.a)*(.93+.14*n1),w);h=mix(h,pf.a*.25+pt.a*.12,w);
    w=smoothstep(.10,.55,z.b);m=mix(m,pl.rgb*mix(vec3(.80,.77,.70),vec3(1.05,1.02,.95),smoothstep(.5,.85,z.b)),w);h=mix(h,pl.a*.6,w);w=smoothstep(.25,.75,z.r);m=mix(m,pc.rgb*vec3(1.10,1.08,1.04)*(.90+.18*n2),w);h=mix(h,pc.a,w);c=mix(c,m,z.a);tH=mix(tH,h,z.a);}}
}else{vec3 g=texture2D(uGB,gu).rgb;if(inb<.5)g=vec3(0.,.35,.3);ao=ao3.g;
  float ty=g.g;vec2 tz=vec2(textureSize(uGB,0));float ang=(textureLod(uGB,(floor(gu*tz)+.5)/tz,0.).b-.08)*3.74;vec2 fd=vec2(cos(ang),sin(ang));float fd2=1./(1.+length(vViewPosition)*.006);float fu=.5+.5*sin(dot(W,fd)*2.9+n2*1.2)*fd2;
  vec3 wheat=vec3(.74,.54,.21)*(.62+.42*gr.a+.16*fu),fal=ea.rgb*vec3(.70,.52,.37)*(.72+.42*fu),oli=mix(ea.rgb*vec3(.86,.72,.52),gr.rgb*vec3(.9,1.,.7),smoothstep(.45,.8,n2)*.6),hu=mix(fal*.9,vec3(.27,.41,.15)*(.6+gr.a*.8),smoothstep(.40,.80,fu)*.8);
  vec3 f=c;f=mix(f,oli,smoothstep(.2,.32,ty));f=mix(f,hu,smoothstep(.24,.29,ty)*(1.-smoothstep(.31,.34,ty)));f=mix(f,fal*1.05,smoothstep(.44,.5,ty));f=mix(f,fal,smoothstep(.6,.68,ty));f=mix(f,wheat,smoothstep(.82,.9,ty));
  c=f;tH=mix(tH,fu*.5,smoothstep(.2,.5,ty));
  float pv=smoothstep(.36,.62,g.r+edge);vec4 cb=K(W/2.7,7.);float st=smoothstep(.45,.7,n2);vec3 dc=mix(ea.rgb*vec3(1.03,.97,.86),cb.rgb*vec3(.98,.90,.76),st*.65);c=mix(c,dc,pv);tH=mix(tH,mix(ea.a*.6,cb.a,st),pv);}
float peb=smoothstep(13.,6.5,vAux.x+edge*8.);vec4 pb=K(W/3.4,7.);c=mix(c,pb.rgb*vec3(.86,.84,.78),peb*.85);tH=mix(tH,pb.a,peb);
vec3 dX=dFdx(vWp),dY=dFdy(vWp);float sl=1.-nW.y;float rk=smoothstep(.20,.40,sl+edge*.5);if(rk>.001){vec3 an=abs(nW);an=an*an;float aw=an.x+an.y+an.z;
  vec2 jw=vec2(vnoise(W*.09+vWp.y*.05),vnoise(W*.07-vWp.y*.09+4.))*1.7;
  vec4 r=(K((vWp.zy+jw)/vec2(7.,6.5),12.)*an.x+K((vWp.xy+jw)/vec2(7.,6.5),12.)*an.z+K((W+jw)/7.,12.)*an.y)/aw;
  vec4 r2=(K((vWp.zy+jw*3.)/vec2(29.,24.)+.37,12.)*an.x+K((vWp.xy+jw*3.)/vec2(29.,24.)+.61,12.)*an.z+K(W/29.,12.)*an.y)/aw;
  float yb=vWp.y*.21+vnoise(W*.017)*1.3+vnoise(W*.12)*.35,b1=vnoise(vec2(yb*.6,1.7)),b2=vnoise(vec2(yb*2.9,9.1)),b3=vnoise(vec2(yb*8.,4.4)),st=vnoise(vec2(dot(W,vec2(.71,.69))*.22,vWp.y*.014)),big=vnoise(W*.03+vWp.y*.03);
  vec3 rc=mix(vec3(.80,.60,.40),vec3(.98,.84,.62),smoothstep(.2,.8,b1*.5+big*.5));rc=mix(rc,vec3(.80,.52,.32),smoothstep(.60,.95,b2)*.38);rc=mix(rc,vec3(.92,.86,.75),smoothstep(.60,.9,big)*.42);rc*=.90+.16*b3;
  rc*=1.-smoothstep(.58,.88,st)*.26;float lum=dot(r.rgb,vec3(.4,.4,.2)),lu2=dot(r2.rgb,vec3(.4,.4,.2));rc*=(.50+.70*lum)*(.58+.62*lu2);
  float moss=smoothstep(.45,.80,vnoise(vWp.xz*.13+vWp.y*.05)+edge)*smoothstep(.42,.80,nW.y);rc=mix(rc,gr.rgb*vec3(.62,.70,.42),moss*.75);rc*=mix(vec3(1.),vec3(.60,.60,.56),smoothstep(6.,1.5,vAux.x));c=mix(c,rc,rk);tH=mix(tH,.4,rk);
  vec2 ru,ra,rb,rs=vec2(7.,6.5);if(an.x>max(an.y,an.z)){ru=vWp.zy+jw;ra=dX.zy;rb=dY.zy;}else if(an.z>an.y){ru=vWp.xy+jw;ra=dX.xy;rb=dY.xy;}else{ru=W+jw;ra=dX.xz;rb=dY.xz;}ru/=rs;ra/=rs;rb/=rs;float h0=K(ru,12.).a;rG=vec2(K(ru+ra,12.).a,K(ru+rb,12.).a)-h0;rG*=2.4*rk;}
c*=1.-.50*smoothstep(.1,.95,ao);c*=mix(.34,1.,vAux.y);diffuseColor.rgb*=c;`,
    nrm:'{float vd=length(vViewPosition);normal=bumpG(-vViewPosition,normal,vec2(dFdx(tH),dFdy(tH))*.075/(1.+vd*.05)+rG*.16/(1.+vd*.012));}'});
}
/* ───── acumulador de geometría por época, material y trozo de ciudad ───── */
const CHK=150;
class Buf{constructor(fac){this.n=0;this.cap=1024;this.p=new Float32Array(3072);this.nm=new Float32Array(3072);this.u=new Float32Array(3072);this.c=new Float32Array(3072);this.fac=fac;if(fac)this.d=new Float32Array(1024);this.i=[]}
  grow(){this.cap*=2;for(const k of['p','nm','u','c']){const a=new Float32Array(this.cap*3);a.set(this[k]);this[k]=a}if(this.fac){const a=new Float32Array(this.cap);a.set(this.d);this.d=a}}
  v(x,y,z,nx,ny,nz,u,v,l,r,g,b,d=0){if(this.n>=this.cap)this.grow();const o=this.n*3;this.p[o]=x;this.p[o+1]=y;this.p[o+2]=z;this.nm[o]=nx;this.nm[o+1]=ny;this.nm[o+2]=nz;this.u[o]=u;this.u[o+1]=v;this.u[o+2]=l;this.c[o]=r;this.c[o+1]=g;this.c[o+2]=b;if(this.fac)this.d[this.n]=d;return this.n++}
  geo(){const g=new THREE.BufferGeometry,n=this.n;g.setAttribute('position',new THREE.BufferAttribute(this.p.slice(0,n*3),3));
    const nn=new Int8Array(n*4);for(let i=0;i<n;i++)for(let k=0;k<3;k++)nn[i*4+k]=Math.round(clamp(this.nm[i*3+k],-1,1)*127);const ib=new THREE.InterleavedBuffer(nn,4);g.setAttribute('normal',new THREE.InterleavedBufferAttribute(ib,3,0,true));
    const cc=new Uint8Array(n*4);for(let i=0;i<n;i++)for(let k=0;k<3;k++)cc[i*4+k]=Math.round(clamp(this.c[i*3+k],0,1)*255);g.setAttribute('color',new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(cc,4),3,0,true));
    if(this.fac!=='iron')g.setAttribute('auv',new THREE.BufferAttribute(this.u.slice(0,n*3),3));else{const u=new Float32Array(n*2);for(let i=0;i<n;i++){u[i*2]=this.u[i*3];u[i*2+1]=this.u[i*3+1]}g.setAttribute('uv',new THREE.BufferAttribute(u,2))}
    if(this.fac===true)g.setAttribute('aid',new THREE.BufferAttribute(this.d.slice(0,n),1));
    g.setIndex(n>65535?new THREE.Uint32BufferAttribute(this.i,1):new THREE.Uint16BufferAttribute(this.i,1));g.computeBoundingSphere();return g}}
const BATCH={};
function buf(era,mat,x,z){const k=era+'|'+mat+'|'+Math.floor(x/CHK)+'|'+Math.floor(z/CHK);return BATCH[k]||(BATCH[k]=new Buf(mat==='fac'?true:/^(iron|reja|lam|eti|agu)$/.test(mat)?'iron':false))}
const eraG={0:null,1:null,2:null};
function flushBatches(scene){for(const e of[0,1,2]){eraG[e]=eraG[e]||new THREE.Group;scene.add(eraG[e])}let tris=0,calls=0;
  for(const k in BATCH){const[e,m]=k.split('|'),b=BATCH[k];if(!b.i.length)continue;const mesh=new THREE.Mesh(b.geo(),mats[m+e]);mesh.castShadow=true;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;mesh.userData.m=m;eraG[e].add(mesh);tris+=b.i.length/3;calls++;delete BATCH[k]}
  return{tris,calls}}
