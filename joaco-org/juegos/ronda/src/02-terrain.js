/* ───────── terreno: meseta, Tajo y vega ───────── */
/* borde de la zona alta: [x,y del plano, ancho de la caída]. ≤10 = pared de roca */
const EDGE_M=[[-60,-60,40],[420,-60,40],[392,60,42],[400,190,42],[450,215,40],[512,225,40],[562,345,42],[580,440,42],[660,470,40],[712,520,36],[726,590,34],[722,646,30],[772,684,28],[800,735,22],[800,790,16],[796,818,10],[782,828,8],[766,838,7],[746,848,7],[728,862,7],[708,875,7],[688,888,7],[669,904,7],[655,917,7],[638,921,7],[622,923,7],[603,931,7],[585,945,7],[573,965,7],[566,990,7],[564,1012,7],[566,1030,7],[575,1050,7.5],[580,1075,8],[574,1095,8],[555,1106,8],[525,1108,8],[505,1101,8],[489,1106,8],[479,1128,8],[471,1150,8],[458,1167,8],[438,1172,8],[424,1161,8],[412,1141,8],[392,1125,8],[370,1119,8],[340,1129,8],[300,1141,8],[255,1153,8],[228,1169,8],[200,1187,8],[165,1198,9],[130,1194,9],[95,1182,9],[60,1182,9],[20,1170,9],[-60,1150,9]];
const EDGE_C=[[778,855,10],[765,866,8],[750,878,7],[734,892,7],[719,905,7],[706,914,7],[695,925,7],[687,940,7],[675,952,7],[661,958,7],[640,963,7],[622,970,7],[613,985,7],[611,1005,7],[613,1024,7],[624,1038,7],[645,1052,7],[662,1075,7],[676,1098,7],[690,1118,8],[712,1138,8],[738,1160,8],[757,1178,9],[767,1200,9],[772,1226,9],[790,1243,9],[812,1241,9],[823,1223,9],[846,1218,8],[869,1207,8],[890,1199,8],[915,1189,8],[945,1186,8],[975,1179,9],[1000,1166,9],[1030,1156,9.5],[1075,1167,12],[1108,1160,14],[1128,1176,14],[1096,1202,20],[1072,1210,22],[1070,1246,25],[1145,1288,25],[1200,1390,30],[1480,1390,30],[1480,1080,30],[1345,1128,22],[1300,1072,20],[1250,1052,18],[1215,1043,14],[1170,1038,13],[1122,1032,12],[1085,1049,14],[1035,1041,16],[1012,1023,16],[985,1003,16],[955,983,16],[915,963,16],[872,943,16],[848,935,16],[828,921,16],[812,902,14],[800,884,12],[790,868,11]];
/* caminos excavados: puntos [x,y,altura], semiancho */
const PATHS={
 zigzag:{w:2.1,p:[[789,1190,97.6],[782,1198,95.5],[771,1217,88.5],[764,1201,84.5],[757,1185,80.5],[751,1189,78.5],[737,1176,74.5],[722,1163.5,70],[716,1168,68],[724.5,1181,63.5],[711,1177,59.5],[697.5,1173,55.5],[704,1190,49.5],[713,1209,43],[716.5,1228,37.5],[718,1246,32.5],[719,1268,28.5],[721,1287,25]]},
 vega:{w:2.6,p:[[574,1216.5,4.6],[600,1224,7],[625,1235,9.2],[655,1238,12],[682,1242,15],[705,1262,20],[721,1287,25],[745,1311,30],[772,1311,33.5],[800,1303,37],[850,1303,42.5],[900,1303,48],[928,1278,53],[960,1250,59],[995,1228,64],[1030,1212,67.5],[1065,1200,71],[1100,1192,74.5],[1150,1182,79],[1188,1174,81.5]]},
 ermita:{w:2.0,p:[[600,1224,7],[588,1245,8.2],[572,1270,9.4],[552,1291,10.3],[540,1296,10.6]]},
 oeste:{w:2.8,p:[[553,1217,4.6],[530,1222,6.5],[500,1224,9.5],[435,1227,14],[390,1245,12.5],[350,1265,9.5],[270,1272,10.5],[200,1270,15],[120,1250,25],[40,1243,37],[-20,1240,43]]},
 molino:{w:1.9,p:[[553,1217,4.6],[570,1184,6],[581,1152,7.2],[595,1122,8.8],[596,1092,10.8],[591,1064,13],[584,1044,14.6],[580,1030,15.4]]},
 banos:{w:2.4,p:[[796,890,62.6],[812,886,58],[831,882,53],[846,878,51.2]]},
 smiguel:{w:2.6,p:[[798,842,51.4],[808,852,51.4],[822,863,51.4],[846,875,51.2],[888,896,57.5],[930,912,64],[985,930,74],[1060,952,84],[1150,972,92],[1250,985,95],[1412,990,98]]},
 nmiguel:{w:2.6,p:[[790,832,51.4],[784,822,54.5],[780,806,58],[783,780,62.5]]},
 ne:{w:3.4,p:[[688,528,85],[720,500,86],[750,455,91],[790,400,99],[830,355,105],[880,325,111],[960,295,117]]},
 marbella:{w:4,p:[[1250,1088,83],[1290,1062,86.5],[1330,1036,90.5],[1420,1014,97.5]]},
};
/* zonas donde la obra manda sobre la roca: [x,y del plano, radio] y rebajes [x,y,ancho,fondo,giro,altura máxima] */
const NOROCK=[[708,911,11]];
const CARVES=[[701.5,907,17,9.5,-42,25.6],[794.5,838.8,7.6,11,50,41.5],[786.7,838.8,8,5,50,41]];
/* explanadas: [x,y,ancho,fondo,giro,altura] (fondo 0 = círculo); con un séptimo dato, la pendiente a lo largo, no se salen de la meseta */
const PADS=[[866,871,33,18,24.8,50.55],[403,1042,43,0,0,100.95],[884,1092,77,43,7,106.6],[588.5,1010,58,9,-8.5,null],[764.8,1174.5,35,14.4,42,100.05,-.022],[806.5,1081,17.4,15.4,16,104],[842.5,1187.5,32,27,178,102.4]];
/* bajo los tableros de los puentes el suelo no asoma: [x,y,largo,ancho,giro,altura] */
const DECKS=[[588.5,1009.7,64,12.5,-8.5,97.9],[758.5,856.6,32.5,5.8,41,61.95],[794.5,838.8,24,4.6,50,51.3],[563.5,1216.8,25,2.8,-2,4.5]];
const LOWROCK=[[568,1036,24,.86],[578,1068,20,.7],[574,1092,16,.6],[566,1000,14,.5],[612,1005,14,.5],[758.5,856.6,17,.97],[794.5,838.8,15,.95],[779,846,10,.6]];
const TER={st:2,x0:-606,z0:-1030,nx:0,nz:0,h:null};
function buildTerrain(D){
  const t=TER,st=t.st;t.nx=Math.floor((840-t.x0)/st)+1;t.nz=Math.floor((336-t.z0)/st)+1;const nx=t.nx,nz=t.nz,N=nx*nz;
  const H=t.h=new Float32Array(N),SD=t.sd=new Float32Array(N).fill(-99),SW=new Float32Array(N).fill(9);
  const cg=D.height,cs=(A,X,Y)=>{let fx=(X-cg.x0)/cg.st,fy=(Y-cg.y0)/cg.st;fx=clamp(fx,1,cg.nx-2.001);fy=clamp(fy,1,cg.ny-2.001);const i=fx|0,j=fy|0,u=fx-i,v=fy-j;
    const w=(q)=>[.5*(-q+2*q*q-q*q*q),.5*(2-5*q*q+3*q*q*q),.5*(q+4*q*q-3*q*q*q),.5*(-q*q+q*q*q)],a=w(u),b=w(v);let r=0;for(let m=0;m<4;m++){const o=(j-1+m)*cg.nx+i-1;r+=b[m]*(a[0]*A[o]+a[1]*A[o+1]+a[2]*A[o+2]+a[3]*A[o+3])}return r/100};
  t.edges=[EDGE_M,EDGE_C].map(e=>chaikin(e,2,true).map(p=>[p[0]-OX,p[1]-OZ,p[2]]));
  // máscara interior por barrido
  const inside=new Uint8Array(N);
  for(const e of t.edges)for(let j=0;j<nz;j++){const z=t.z0+j*st+1e-4,xs=[];for(let i=0,k=e.length-1;i<e.length;k=i++){const a=e[i],b=e[k];if((a[1]>z)!==(b[1]>z))xs.push((b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])}
    xs.sort((a,b)=>a-b);for(let q=0;q+1<xs.length;q+=2){const i0=Math.max(0,Math.ceil((xs[q]-t.x0)/st)),i1=Math.min(nx-1,Math.floor((xs[q+1]-t.x0)/st));for(let i=i0;i<=i1;i++)inside[j*nx+i]=1}}
  // distancia al borde cerca de él
  const D2=new Float32Array(N).fill(1e9);
  const splat=(a,b,R,f)=>{const i0=Math.max(0,Math.floor((Math.min(a[0],b[0])-R-t.x0)/st)),i1=Math.min(nx-1,Math.ceil((Math.max(a[0],b[0])+R-t.x0)/st)),j0=Math.max(0,Math.floor((Math.min(a[1],b[1])-R-t.z0)/st)),j1=Math.min(nz-1,Math.ceil((Math.max(a[1],b[1])+R-t.z0)/st));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=segD(t.x0+i*st,t.z0+j*st,a[0],a[1],b[0],b[1]);if(d<R*R)f(j*nx+i,d,_st)}};
  for(const e of t.edges)for(let i=0,k=e.length-1;i<e.length;k=i++){const a=e[k],b=e[i];splat(a,b,Math.max(a[2],b[2])+10,(o,d,q)=>{if(d<D2[o]){D2[o]=d;SW[o]=lerp(a[2],b[2],q)}})}
  for(let o=0;o<N;o++){const d=D2[o]<1e8?Math.sqrt(D2[o]):99;SD[o]=inside[o]?d:-d}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const o=j*nx+i,x=t.x0+i*st,z=t.z0+j*st,X=x+OX,Y=z+OZ;let d=SD[o];const w=SW[o];
    if(d>12){H[o]=cs(cg.U,X,Y);continue}
    let L=cs(cg.L,X,Y)+(fbm(x*.03,z*.03,3,5)-.5)*2.2*sst(10,30,-d);
    if(d<-w-6){H[o]=L;continue}
    const U=cs(cg.U,X,Y);let m;
    if(w<=10.2){const q=-d+(fbm(x*.09,z*.09,3,3)-.5)*3*sst(1.5,5,-d);m=q<.4?1:q<3.6?lerp(1,.24,sst(.4,3.6,q)):.24*(1-sst(3.2,w+2.4,q))}
    else m=sst(-w,2,d);
    H[o]=lerp(L,U,m)}
  // cauce del río
  t.river=chaikin(cg.river,2).map(p=>[p[0]-OX,p[1]-OZ,p[2],p[3]]);
  const RD=t.rd=new Float32Array(N).fill(99),RW=new Float32Array(N),RH=new Float32Array(N);
  for(let i=1;i<t.river.length;i++){const a=t.river[i-1],b=t.river[i];splat(a,b,24,(o,d,q)=>{d=Math.sqrt(d);if(d<RD[o]){RD[o]=d;RW[o]=lerp(a[2],b[2],q);RH[o]=lerp(a[3],b[3],q)}})}
  for(let o=0;o<N;o++)if(RD[o]<24&&SD[o]<0){const hw=RH[o],d=RD[o],bed=RW[o]-1.3*(1-sst(hw*.35,hw+1.2,d)*.9);const k=sst(hw+.4,hw+9,d);H[o]=Math.min(H[o],Math.max(lerp(bed,H[o],k),bed))}
  // caminos
  t.paths={};
  for(const n in PATHS){const P=PATHS[n],p=chaikin(P.p,2).map(q=>[q[0]-OX,q[1]-OZ,q[2]]);t.paths[n]=p;const bd=new Map;
    for(let i=1;i<p.length;i++)splat(p[i-1],p[i],P.w+9,(o,d,q)=>{d=Math.sqrt(d);const c=bd.get(o);if(!c||d<c[0])bd.set(o,[d,lerp(p[i-1][2],p[i][2],q)])});
    for(const[o,[d,y]]of bd){const steep=Math.abs(H[o]-y),k=1-sst(P.w,P.w+2.2+Math.min(6.5,steep*.55),d);H[o]=lerp(H[o],y,k)}}
  for(const c of PADS){if(c[5]===null)continue;const a=c[4]*Math.PI/180,C=Math.cos(a),S=Math.sin(a),cx=c[0]-OX,cz=c[1]-OZ,R=Math.max(c[2],c[3])+8;for(let j=Math.max(0,Math.floor((cz-R-t.z0)/st));j<Math.min(nz,(cz+R-t.z0)/st);j++)for(let i=Math.max(0,Math.floor((cx-R-t.x0)/st));i<Math.min(nx,(cx+R-t.x0)/st);i++){const x=t.x0+i*st-cx,z=t.z0+j*st-cz;const d=c[3]?Math.max(Math.abs(x*C+z*S)-c[2]/2,Math.abs(-x*S+z*C)-c[3]/2):Math.hypot(x,z)-c[2];if(d<6){const o=j*nx+i,q=c[6]!==undefined;H[o]=lerp(H[o],q?c[5]+c[6]*clamp(x*C+z*S,-c[2]/2,c[2]/2):c[5],(1-sst(.5,6,d))*(q?sst(-.6,1.4,SD[o]):1))}}}
  for(const c of DECKS){const a=c[4]*Math.PI/180,C=Math.cos(a),S=Math.sin(a),cx=c[0]-OX,cz=c[1]-OZ,R=c[2]/2+4;for(let j=Math.floor((cz-R-t.z0)/st);j<(cz+R-t.z0)/st;j++)for(let i=Math.floor((cx-R-t.x0)/st);i<(cx+R-t.x0)/st;i++){const x=t.x0+i*st-cx,z=t.z0+j*st-cz;if(Math.abs(x*C+z*S)<c[2]/2&&Math.abs(-x*S+z*C)<c[3]/2+1){const o=j*nx+i;H[o]=Math.min(H[o],c[5])}}}
  for(const c of CARVES){const a=c[4]*Math.PI/180,C=Math.cos(a),S=Math.sin(a),cx=c[0]-OX,cz=c[1]-OZ;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=t.x0+i*st-cx,z=t.z0+j*st-cz,u=Math.abs(x*C+z*S)-c[2]/2,v=Math.abs(-x*S+z*C)-c[3]/2;if(u<1&&v<1){const o=j*nx+i;H[o]=Math.min(H[o],c[5])}}}
  return t}
function hAt(x,z){const t=TER;let fx=(x-t.x0)/t.st,fz=(z-t.z0)/t.st;fx=clamp(fx,0,t.nx-1.001);fz=clamp(fz,0,t.nz-1.001);const i=fx|0,j=fz|0,u=fx-i,v=fz-j,o=j*t.nx+i,h=t.h;
  const a=h[o],b=h[o+1],c=h[o+t.nx],d=h[o+t.nx+1];return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v)}
function sdAt(x,z){const t=TER,i=clamp(Math.round((x-t.x0)/t.st),0,t.nx-1),j=clamp(Math.round((z-t.z0)/t.st),0,t.nz-1);return t.sd[j*t.nx+i]}
function rdAt(x,z){const t=TER,i=clamp(Math.round((x-t.x0)/t.st),0,t.nx-1),j=clamp(Math.round((z-t.z0)/t.st),0,t.nz-1);return t.rd[j*t.nx+i]}
function nrmAt(x,z,o=[0,1,0],e=1.6){const a=hAt(x+e,z)-hAt(x-e,z),b=hAt(x,z+e)-hAt(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}
