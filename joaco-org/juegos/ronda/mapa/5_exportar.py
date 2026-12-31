import os
import cv2, numpy as np, json, math, random, pickle, base64, io
from scipy import ndimage as ndi
from skimage.morphology import skeletonize
import shapely
from shapely.geometry import Polygon, Point, MultiPoint, LineString
from shapely.ops import unary_union
from shapely.strtree import STRtree
from PIL import Image
k=2; OX,OZ=590,1012
cls=np.load('mapa/tmp/cls2.npy'); H,W=cls.shape
C=pickle.load(open('mapa/tmp/city.pkl','rb'))
def b64(a): return base64.b64encode(a.tobytes()).decode()
def G(q): return [g for g in (q.geoms if hasattr(q,'geoms') else [q]) if isinstance(g,Polygon) and not g.is_empty]
rng=random.Random(11)
from shapely import affinity
from shapely.geometry import box
def orient_(cx,cy,w,h,deg): return affinity.translate(affinity.rotate(box(-w/2,-h/2,w/2,h/2),deg,origin=(0,0)),cx,cy)
def pack(PP,blocks,past):
    polys=[]
    for p,z,bi,l in PP:
        c=list(p.exterior.coords)[:-1]
        if len(c)>10: c=list(p.simplify(.8).exterior.coords)[:-1]
        if len(c)<3: continue
        if Polygon(c).exterior.is_ccw: c=c[::-1]   # sentido fijo en pantalla (y hacia abajo)
        polys.append((c,z,bi,l,Polygon(c).buffer(0)))
    tree=STRtree([q[4] for q in polys]); bl=[b for b in blocks]
    V=[];Mt=[];E=[]
    zi=dict(ciudad=0,merc=1,nuevo=2,pjesus=3,sfco=4)
    bf={}
    for i,(c,z,bi,l,pg) in enumerate(polys):
        if bi not in bf: bf[bi]=rng.random()
        cx,cy=pg.representative_point().coords[0]; r=rng.random(); q=bf[bi]
        if past: fl=1 if (l>0 and r<.7) or r<.3 else 2
        elif z=='ciudad': fl=1 if r<.12 else 3 if r>.86 else 2
        elif z=='sfco': fl=1 if r<.45 else 2
        elif z=='pjesus': fl=1 if r<.15 else 3 if r>.85 else 2
        elif z=='merc': fl=[2,2,3,3,4][int(q*3+r*2)] if cx<560 else (3 if r>.8 else 2)
        else: fl=[2,3,3,4,4][int(q*3.4+r*1.5)]
        ed=[]
        n=len(c)
        for j in range(n):
            a,b=c[j],c[(j+1)%n]; mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2; dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy) or 1
            # normal exterior para este sentido
            nx,ny=dy/L,-dx/L
            if pg.contains(Point(mx+nx*.3,my+ny*.3)): nx,ny=-nx,-ny
            pt=Point(mx+nx*.8,my+ny*.8); f=1
            hit=[h for h in tree.query(pt) if h!=i and polys[h][4].contains(pt)]
            if hit: f=0
            elif bl[bi].buffer(.5).contains(pt): f=2
            ed.append(f)
        for x,y in c: V+= [round((x-OX)*10),round((y-OZ)*10)]
        E+=ed; Mt+=[n,zi[z],fl,l]
    print('parcelas',len(polys),'vert',len(E),'calle',E.count(1),'patio',E.count(2),'medianera',E.count(0))
    return dict(n=len(polys),v=b64(np.array(V,np.int16)),m=b64(np.array(Mt,np.uint8)),e=b64(np.array(E,np.uint8)))
A=pack(C['PA'],C['B2'],False); B=pack(C['PB'],C['B3'],True)
# ---- suelo presente
def down(m): return cv2.resize(m.astype(np.float32),(W//k,H//k),interpolation=cv2.INTER_AREA)
def fillpoly(ps):
    m=np.zeros((H,W),np.uint8)
    for p in ps:
        for g in G(p):
            cv2.fillPoly(m,[(np.array(g.exterior.coords)*k).astype(np.int32)],1)
            for h in g.interiors: cv2.fillPoly(m,[(np.array(h.coords)*k).astype(np.int32)],0)
    return m
houseA=fillpoly([p[0] for p in C['PA']]); houseB=fillpoly([p[0] for p in C['PB']])
monA=fillpoly([C['MON'][n] for n in C['MON'] if n not in('pviejo','felipev','pnuevo')])
dist=ndi.distance_transform_edt(1-(houseA|monA))/k
white=cls==3; yellow=cls==4
walk=white&(dist<1.9)
erm=np.zeros((H,W),np.uint8); cv2.polylines(erm,[(np.array([(600,1224),(588,1245),(572,1270),(552,1291),(540,1296)])*k).astype(np.int32)],False,1,int(3.4*k))
paved=yellow|walk|(dist<1.0)|(erm>0)
asph=white&~walk&(dist>=1.0)
green=(cls==6)&(dist>.8)
green=ndi.binary_opening(green,iterations=3)
gA=np.stack([down(paved),down(asph),down(green)],-1)
# ---- pasado
med=Polygon([(778,870),(750,878),(719,905),(695,925),(675,952),(640,963),(613,985),(613,1024),(645,1052),(676,1098),(712,1138),(757,1178),(772,1226),(812,1241),(846,1218),(890,1199),(945,1186),(1000,1166),(1075,1160),(1120,1172),(1190,1172),(1290,1216),(1320,1140),(1290,1078),(1222,1058),(1213,1046),(1135,1036),(1086,1058),(1031,1050),(1006,1024),(957,984),(911,970),(863,952),(835,936),(810,910),(796,888)])
roads=[([(745,842),(724,800),(700,730),(640,690),(520,640),(400,560),(250,420),(100,300),(-10,200)],4.5),([(724,800),(640,800),(540,860),(430,960),(300,1040),(180,1100),(60,1120),(-10,1120)],3.6),([(790,832),(800,845),(808,854),(824,862),(846,877),(888,896),(930,912),(985,930),(1060,952),(1150,972),(1250,985),(1412,990)],3.6),([(790,884),(812,886),(831,882),(846,878)],3.6),
 ([(738,838),(752,850),(766,863),(776,872),(790,886),(797,898)],6),([(600,1224),(588,1245),(572,1270),(552,1291),(540,1296)],3.4),([(1245,1200),(1245,1262)],4),([(1196,1160),(1240,1240),(1300,1332)],4)]
rm=np.zeros((H,W),np.uint8)
for p,w in roads: cv2.polylines(rm,[(np.array(p)*k).astype(np.int32)],False,1,int(w*k))
for y0 in (cls,):  # camino de la vega también existe
    lower=(cls==4); lower[:int(1160*k)]=False
    lb,n=ndi.label(lower); 
vm=(cls==4).copy(); vm[:, int(792*k):int(1190*k)][:int(1190*k)]=False; vm[:int(1175*k)]=False; vm[:,int(1185*k):]=False
mm=fillpoly([med])
dirt=((mm>0)|(rm>0)|vm)
# parcelas de cultivo
rg=random.Random(21); pts=[]
gorge=unary_union([LineString([(757,852),(725,880),(698,905),(660,932),(625,945),(602,968),(590,1000),(592,1030),(605,1060),(628,1100)]).buffer(26)])
t=0
while t<6000:
    t+=1; p=(rg.uniform(-20,1430),rg.uniform(-20,1350))
    if med.buffer(12).contains(Point(p)) or gorge.contains(Point(p)): continue
    if all((p[0]-q[0])**2+(p[1]-q[1])**2>72**2 for q in pts): pts.append(p)
vor=shapely.voronoi_polygons(MultiPoint(pts),extend_to=Polygon([(-60,-60),(1480,-60),(1480,1400),(-60,1400)]))
fields=[];fm=np.zeros((H,W),np.float32);gm=np.zeros((H,W),np.float32)
frame=Polygon([(-10,-10),(1420,-10),(1420,1340),(-10,1340)])
for c in vor.geoms:
    for g in G(c.intersection(frame).difference(med.buffer(9)).difference(gorge).buffer(-1.6)):
        if g.area<400: continue
        cx,cy=g.representative_point().coords[0]
        r=rg.random(); ty=0 if r<.36 else 1 if r<.70 else 2 if r<.86 else 3   # trigo, olivar, viña, barbecho
        if cy>1130 and cx<1000: ty=1 if r<.55 else 4                           # vega: olivar / pasto
        if 860<cx<1120 and 780<cy<1000: ty=5 if r<.6 else 1                     # huertas junto a los baños
        ang=round(rg.uniform(0,3.14),2)
        fields.append([ty,ang,[[round(x-OX),round(y-OZ)] for x,y in g.simplify(1.2).exterior.coords[:-1]]])
        m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[(np.array(g.exterior.coords)*k).astype(np.int32)],1)
        fm[m>0]=[.95,.35,.5,.7,.12,.3][ty]
        gm[m>0]=.08+.84*ang/3.1416
fm[dirt]=0; gm[dirt]=0
gB=np.stack([down(dirt),down(fm),down(gm)],-1)
aoA=cv2.GaussianBlur(down(houseA|monA),(0,0),2.6); aoB=cv2.GaussianBlur(down(houseB|fillpoly(list(C['MONP'].values())[:1])),(0,0),2.2)
ao=np.stack([aoA,aoB,down(houseA|monA)],-1)
def enc(a,q=None):
    im=Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)); b=io.BytesIO()
    if q>1: im.save(b,'WEBP',quality=q,method=6)
    else:
        z=np.asarray(im); z=np.clip(np.round(z/255*7)/7*255,0,255).astype(np.uint8); Image.fromarray(z).save(b,'WEBP',lossless=True,quality=100,method=6)
    return b.getvalue()
imgs={}
for n,a,q in(('gA',gA,1),('gB',gB,1),('ao',ao,60)):
    d=enc(a,q); imgs[n]='data:image/webp;base64,'+base64.b64encode(d).decode(); print(n,len(d)//1024,'KB'); open(f'mapa/tmp/{n}.webp','wb').write(d)
# ---- grafo de calles
def graph(mask,extra,minspur=13,clear=.8,cut=None,smp=1.2,solid=None):
    m=ndi.distance_transform_edt(ndi.binary_closing(mask,iterations=2))/k>clear; m=m[::k,::k][:H//k,:W//k]
    for p,w in extra: 
        mm_=np.zeros(m.shape,np.uint8); cv2.polylines(mm_,[np.array(p).astype(np.int32)],False,1,int(w)); m|=mm_>0
    if cut is not None: m&=~cut[::k,::k][:H//k,:W//k]
    lb,n=ndi.label(m,np.ones((3,3))); sz=ndi.sum(m,lb,range(1,n+1)); m=lb==(np.argmax(sz)+1)
    # tapa huecos pequeños
    inv=~m; lb,n=ndi.label(inv); sz=ndi.sum(inv,lb,range(1,n+1)); ok=sz<160
    if solid is not None and cut is not None: solid=solid|cut
    if solid is not None: ok&=ndi.sum(solid[::k,::k][:H//k,:W//k],lb,range(1,n+1))<6
    m|=np.isin(lb,np.where(ok)[0]+1)
    sk=skeletonize(m); hh,ww=sk.shape
    N8=[(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
    pts={(y,x) for y,x in zip(*np.nonzero(sk))}
    nb=lambda p:[(p[0]+a,p[1]+b) for a,b in N8 if (p[0]+a,p[1]+b) in pts]
    deg={p:len(nb(p)) for p in pts}
    nodes={p for p in pts if deg[p]!=2}
    # agrupa nodos contiguos
    gid={};groups=[]
    for p in nodes:
        if p in gid: continue
        st=[p];gid[p]=len(groups);g=[p]
        while st:
            q=st.pop()
            for r in nb(q):
                if r in nodes and r not in gid: gid[r]=gid[p]; g.append(r); st.append(r)
        groups.append(g)
    cen=[np.mean(g,0) for g in groups]; edges=[];seen=set()
    for p in nodes:
        for q in nb(p):
            if q in nodes: continue
            path=[p,q]; prev,cur=p,q
            while cur not in nodes:
                nx=[r for r in nb(cur) if r!=prev and r not in path[-3:]]
                if not nx: break
                nn=[r for r in nx if r in nodes]; prev,cur=cur,(nn or nx)[0]; path.append(cur)
            if cur not in nodes: continue
            key=tuple(sorted([(p,q),(cur,path[-2])]));
            if key in seen: continue
            seen.add(key); a,b=gid[p],gid[cur]
            if a==b and len(path)<20: continue
            pl=[cen[a]]+[np.array(v,float) for v in path[1:-1]]+[cen[b]]
            edges.append([a,b,pl])
    # poda
    for _ in range(3):
        dg=np.zeros(len(cen),int)
        for a,b,p in edges: dg[a]+=1;dg[b]+=1
        def ln(p): return sum(np.hypot(*(p[i+1]-p[i])) for i in range(len(p)-1))
        edges=[e for e in edges if not ((dg[e[0]]==1 or dg[e[1]]==1) and ln(e[2])<minspur)]
        # fusiona nodos de grado 2
        ch=True
        while ch:
            ch=False; inc={}
            for i,e in enumerate(edges):
                inc.setdefault(e[0],[]).append(i); inc.setdefault(e[1],[]).append(i)
            for v,l in inc.items():
                if len(l)==2 and l[0]!=l[1]:
                    e,f=edges[l[0]],edges[l[1]]
                    p=e[2] if e[1]==v else e[2][::-1]; a=e[0] if e[1]==v else e[1]
                    q=f[2] if f[0]==v else f[2][::-1]; b=f[1] if f[0]==v else f[0]
                    if a==v or b==v: continue
                    edges=[x for i,x in enumerate(edges) if i not in l]+[[a,b,p+q[1:]]]; ch=True; break
    used=sorted({e[0] for e in edges}|{e[1] for e in edges}); mp={u:i for i,u in enumerate(used)}
    out=[]
    for a,b,p in edges:
        ls=LineString([(v[1]+.5,v[0]+.5) for v in p]).simplify(smp)
        out.append([mp[a],mp[b],[[round(x-OX,1),round(y-OZ,1)] for x,y in ls.coords]])
    print('grafo',len(used),'nodos',len(out),'aristas')
    return out
link=[([(556,1015),(588,1010),(616,1007),(640,1013)],5),([(740,840),(766,863),(790,886)],5),([(553,1217),(576,1216)],4),([(1150,1182),(1186,1174),(1200,1164),(1209,1150),(1213,1142)],4)]
ZZ=([(789,1190),(782,1198),(771,1217),(764,1201),(757,1185),(751,1189),(737,1176),(722,1163.5),(716,1168),(724.5,1181),(711,1177),(697.5,1173),(704,1190),(713,1209),(718,1246),(721,1287)],2.6); VG=([(574,1216.5),(600,1224),(625,1235),(655,1238),(682,1242),(705,1262),(721,1287),(745,1311),(800,1303),(850,1303),(900,1303),(928,1278),(960,1250),(995,1228),(1030,1212),(1065,1200),(1100,1192),(1150,1182)],3); UP=([(789,1190),(784,1178)],4)
mol=[([(553,1217),(570,1184),(581,1152),(594,1122),(594,1092),(588,1064),(583,1042),(581,1026)],3)]
def lines(L,w):
    m=np.zeros((H,W),np.uint8)
    for l in L: cv2.polylines(m,[(np.array(l)*k).astype(np.int32)],False,1,int(w*k))
    return m>0
W17a=[(801,895),(810,911),(824.5,932),(835,936.5),(850,946.3),(863,952.5),(880,957),(891,962),(903.6,968.6)]; W17b=[(914.4,973.8),(935,978.5),(956,986),(974,1009.5),(990.5,1016.5),(1006,1027),(1010,1038.5),(1031,1054.5),(1086,1064)]
mol.append(([(600,1224),(588,1245),(572,1270),(552,1291),(540,1296)],3))
monBlk=fillpoly([C['MON'][n] for n in C['MON'] if n not in('pviejo','felipev','pnuevo','toros','ocho')])
wallsA=lines([W17a,W17b,[(1086,1064),(1124,1046),(1135,1042),(1174,1051),(1213,1054.5),(1215,1070),(1206,1072),(1201,1094),(1199,1111)],[(1190,1141),(1182.5,1159),(1144,1165)]],4)
def discs(L):
    m=np.zeros((H,W),np.uint8)
    for x,y,r in L: cv2.circle(m,(int(x*k),int(y*k)),int(r*k),1,-1)
    return m>0
AT=discs([(1198,1127.1,4.9),(1194.6,1137.4,4.9)])
R_=int(3.4*k); yy_,xx_=np.mgrid[-R_:R_+1,-R_:R_+1]; disk=(xx_**2+yy_**2<=R_*R_).astype(np.uint8)
sm=(cv2.morphologyEx(((cls==3)|(cls==4)).astype(np.uint8),cv2.MORPH_CLOSE,disk)>0)&~(monBlk>0)&~(houseA>0)
gr=graph(sm,link+mol+[ZZ,VG,UP,([(398,996.5),(403,1000),(403,1031)],3),([(556,1012),(558,1022),(560,1035),(563,1050),(567,1064),(567.5,1078),(565,1090),(560,1097),(545,1099),(525,1099),(512,1096),(508,1085),(511,1079)],3),([(1180,1125),(1194,1131.5),(1212,1138)],3)],13,.7,wallsA&~discs([(1194,1131.5,3)])|AT&~lines([[(1180,1125.5),(1194,1131.5),(1212,1139)]],2.4),solid=(houseA>0)|(monBlk>0))
houseBig=ndi.binary_dilation(houseB,iterations=1)
wallsB=lines([W17a,W17b+[(1118,1041)],[(1118,1041),(1135,1035),(1174,1045),(1214,1050),(1213,1074),(1204,1100),(1199,1120)],[(1190,1143),(1183,1163),(1141,1170),(1123,1121),(1119,1106)],[(1113,1087),(1109,1072),(1118,1041)],[(1214,1050),(1250,1059),(1291,1073),(1326,1139),(1295,1221),(1251,1218)],[(1239,1217),(1204,1213),(1184,1176),(1183,1163)]],4)
keep=fillpoly([C['MONP'][n] for n in('mezquita','alminar','palacio','reymoro')]+[P1 for P1 in [orient_(1139,1086,15,15,-14),orient_(1165,1134,28,12,-14)]])
sB=(dirt&~(houseB>0)&~(keep>0)&~wallsB)
gates=[(1100,1090),(1116,1096),(1130,1102)],[(1180,1125.5),(1194,1131.5),(1212,1139)],[(1244,1205),(1245,1217),(1247,1236)]
grB=graph(sB,[link[1],link[2]]+[(g,3) for g in gates]+mol+[ZZ,VG,UP,([(1247,1234),(1204,1228),(1172,1194),(1150,1182)],3),([(745,842),(724,800),(700,730)],3),([(852.5,1027),(857.5,1020.5),(860,1012)],3)],14,1.2,(wallsB|AT)&~lines(gates,2.4),.45,(houseB>0)|(keep>0))
# ---- contornos para el mapa
def outl(ps,t=.9): 
    o=[]
    for p in ps:
        for g in G(p.simplify(t)): o.append([[round(x-OX),round(y-OZ)] for x,y in g.exterior.coords[:-1]])
    return o
mapA=outl(C['B2']); mapB=outl(C['B3']); monA=outl([C['MON'][n] for n in C['MON'] if n not in('pnuevo','pviejo','ocho','torre23','felipev','toros')],.6); monB=outl(list(C['MONP'].values()),.6)
greens=[]
cs,_=cv2.findContours(green.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
for c in cs:
    if cv2.contourArea(c)/4>70: greens.append([[round(x/k-OX),round(y/k-OZ)] for x,y in cv2.approxPolyDP(c,2.2,True)[:,0]])
def strs(mask,eps=1.6):
    o=[]; cs,h=cv2.findContours(mask.astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    for i,c in enumerate(cs):
        if cv2.contourArea(c)/4<30: continue
        o.append([1 if h[0][i][3]==-1 else 0,[[round(x/k-OX),round(y/k-OZ)] for x,y in cv2.approxPolyDP(c,eps*k*.6,True)[:,0]]])
    return o
ys=strs(ndi.binary_closing(yellow,iterations=2)); ws=strs(white)
# ---- fotos del cartel
def jpg(im,q): b=io.BytesIO(); im.save(b,'JPEG',quality=q); print('foto',im.size,len(b.getvalue())//1024,'KB'); return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
f2=cv2.imread(os.environ['RECREACION']); s=2576/2212
src=np.float32([(0,347),(2171,344),(66,1438),(2090,1307)])*s
M=cv2.getPerspectiveTransform(src,np.float32([(0,0),(1280,0),(0,700),(1280,700)])); rec=cv2.warpPerspective(f2,M,(1280,700),flags=cv2.INTER_AREA)
rec=Image.fromarray(rec[...,::-1]); rec.save('mapa/tmp/recreacion.jpg')
mp=Image.open('mapa/tmp/map_rect.png').convert('RGB').resize((900,849),Image.LANCZOS)
photos=dict(rec=jpg(rec,72),map=jpg(mp,70))
D=dict(A=A,B=B,graphA=gr,graphB=grB,fields=fields,mapA=mapA,mapB=mapB,monA=monA,monB=monB,med=[[round(x-OX),round(y-OZ)] for x,y in med.exterior.coords[:-1]],greens=greens,yel=ys,whi=ws)
h=json.load(open('mapa/tmp/height.json')); 
D['height']=dict(x0=h['x0'],y0=h['y0'],st=h['st'],nx=h['nx'],ny=h['ny'],U=b64(np.array(h['U'],np.int16)),L=b64(np.array(h['L'],np.int16)),river=h['river'])
js='const DATA='+json.dumps(D,separators=(',',':'))+';\nconst IMG='+json.dumps({**imgs,**photos},separators=(',',':'))+';\n'
open('src/00-data.js','w').write(js); print('data.js',len(js)//1024,'KB'); 
for q in D: print(q,len(json.dumps(D[q]))//1024)
# vista grafo
im=Image.new('RGB',(1412,1332),(240,236,226)); 
from PIL import ImageDraw
d=ImageDraw.Draw(im)
for p in mapA: d.polygon([(x+OX,y+OZ) for x,y in p],fill=(200,190,175))
for a,b,p in gr: d.line([(x+OX,y+OZ) for x,y in p],fill=(200,30,60),width=2)
im.save('mapa/tmp/graphA.png')
im=Image.new('RGB',(1412,1332),(240,236,226)); d=ImageDraw.Draw(im)
for t,a,p in fields: d.polygon([(x+OX,y+OZ) for x,y in p],fill=[(225,200,110),(170,185,120),(190,150,120),(190,160,110),(190,205,140),(130,170,90)][t])
for p in mapB: d.polygon([(x+OX,y+OZ) for x,y in p],fill=(170,130,105))
for a,b,p in grB: d.line([(x+OX,y+OZ) for x,y in p],fill=(200,30,60),width=2)
im.save('mapa/tmp/graphB.png')
