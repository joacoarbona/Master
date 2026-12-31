import cv2, numpy as np, json, math, random
from scipy import ndimage as ndi
import shapely
from shapely.geometry import Polygon, MultiPolygon, Point, LineString, MultiPoint, box
from shapely.ops import unary_union
from shapely import affinity
k=2
cls=np.load('mapa/tmp/cls.npy'); H,W=cls.shape
# --- limpieza: reflejos del cartel fuera del casco -> fondo
def rect(x0,y0,x1,y1): return slice(int(y0*k),int(y1*k)),slice(int(x0*k),int(x1*k))
for r in [(1060,0,1412,440),(940,0,1412,30),(1370,60,1412,760),(1270,660,1360,750),(980,810,1000,840)]:
    a=cls[rect(*r)]; a[(a==3)|(a==2)|(a==5)]=1
# rosa de los vientos y flecha
a=cls[rect(895,1215,985,1310)]; a[a==6]=1
# etiquetas/iconos dentro de manzanas: componentes pequeños rodeados de bloque
for it in range(2):
  for c in (7,5,1,6,3,4):
    lb,n=ndi.label(cls==c)
    if n==0: continue
    objs=ndi.find_objects(lb)
    for i,sl in enumerate(objs):
        m=lb[sl]==i+1; ar=m.sum()
        if ar>(1100 if c in(7,5) else 420): continue
        y0,y1=max(0,sl[0].start-4),min(H,sl[0].stop+4); x0,x1=max(0,sl[1].start-4),min(W,sl[1].stop+4)
        sub=lb[y0:y1,x0:x1]==i+1
        ring=ndi.binary_dilation(sub,iterations=4)&~sub
        vals=cls[y0:y1,x0:x1][ring]
        if len(vals)==0: continue
        bc=np.bincount(vals,minlength=8); mc=bc.argmax()
        if c in (7,5) or bc[mc]>0.6*len(vals):
            if mc!=c:
                q=cls[y0:y1,x0:x1]; q[sub]=mc
def road(pts,w,c=4,only=None):
    m=np.zeros((H,W),np.uint8); cv2.polylines(m,[(np.array(pts)*k).astype(np.int32)],False,1,int(w*k)); cls[m>0]=c
cv2.circle(cls,(755*k,890*k),25*k,1,-1); cv2.fillPoly(cls,[(np.array([(755,866),(799,889),(755,915)])*k).astype(np.int32)],1); cv2.circle(cls,(783*k,911*k),16*k,1,-1)
cv2.circle(cls,(798*k,871*k),16*k,1,-1); cv2.circle(cls,(751*k,836*k),15*k,4,-1); cv2.circle(cls,(793*k,820*k),14*k,1,-1)
road([(716,922),(722,912),(732,904),(745,897),(760,893),(774,887),(786,882)],6.5)
road([(760,893),(766,908),(775,923),(784,933)],5)
road([(738,838),(752,850),(766,863),(776,872),(790,886),(800,900),(812,918),(826,934),(842,945),(860,957)],6.5)
road([(790,884),(812,886),(831,882),(846,878)],4); road([(778,812),(784,822),(790,832),(800,845),(806,853)],5); road([(800,845),(808,854),(824,862),(838,872),(848,880)],5)
road([(556,1015),(588,1010),(616,1007),(640,1013)],9)
# calles que tapan los números del cartel
road([(846,1026.6),(858,1023.6),(869,1028)],7); road([(697,1084),(704,1090),(713,1099)],6.5); road([(956,1057),(965,1060.5),(973,1065)],6)
road([(911.5,1002),(918,1004.5),(931,1007.5),(948,1014.5),(961,1023.5),(973,1035)],5); road([(812,1166.5),(820,1169.5),(829,1171.5)],5.4)
road([(896,1155.5),(912,1152.5),(927,1147)],5); road([(719,924),(719.5,938)],5); road([(776,1106),(785,1104),(794,1097)],5); road([(806,988),(824,991.7)],5); road([(783,1052),(787,1062),(791.5,1075),(792.5,1090)],5.5); road([(903,1109),(915,1109),(925,1110.5)],4)
for r in [(120,660,170,680),(10,238,100,254)]:
    a=cls[rect(*r)]; a[a==5]=2
np.save('mapa/tmp/cls2.npy',cls)
P=lambda pts:Polygon(pts)
def orient(cx,cy,w,h,deg): return affinity.translate(affinity.rotate(box(-w/2,-h/2,w/2,h/2),deg,origin=(0,0)),cx,cy)
MON=dict(
 toros=Point(403,1042).buffer(43),
 stamaria=P([(856,1076),(921,1084),(919,1109),(854,1102)]),
 ayto=P([(922,1064),(934,1064),(980,1080),(972,1091),(921,1078)]),
 mondragon=P([(822,1172),(864,1171),(866,1190),(853,1194),(856,1208),(846,1212),(838,1199),(823,1202),(820,1185)]),
 staisabel=P([(926,1150),(956,1134),(974,1146),(981,1163),(950,1179),(937,1179)]),
 donbosco=P([(679,1091),(695,1084),(704,1102),(690,1110)]),
 paz=P([(745,1079),(756,1073),(764,1093),(751,1100)]),
 gigante=P([(797,1073),(820,1080),(816,1092),(794,1085)]),
 peinado=P([(812,1095),(828,1100),(823,1123),(804,1117)]),
 alminar=orient(862.7,1007,13,13,0),
 reymoro=P([(700,914),(719,914),(716,941),(693,955),(687,946),(700,936)]),
 stodomingo=P([(614,970),(668,972),(667,1007),(616,1006)]),
 espsanto=P([(1154,1070),(1189,1064),(1192,1087),(1156,1093)]),
 padrejesus=P([(691,762),(718,757),(727,793),(700,797)]),
 ocho=orient(719,806,12,16,-15),
 socorro=P([(363,886),(394,886),(394,911),(363,911)]),
 merced=P([(165,984),(209,982),(209,1018),(165,1020)]),
 cecilia=P([(394,590),(424,576),(434,596),(404,610)]),
 dolores=P([(492,714),(508,706),(526,722),(510,741)]),
 animas=P([(543,765),(569,763),(571,785),(545,787)]),
 parador=P([(516,1036),(554,1030),(563,1092),(525,1100)]),
 sanfco=P([(1352,1194),(1392,1200),(1386,1226),(1348,1220)]),
 banos=orient(866,871,36,20,25), torre23=orient(840,891,10,10,25), salvatierra=orient(788,911,24,20,50), pviejo=orient(758,856,30,10,41), pnuevo=orient(588,1010,62,26,-8), felipev=orient(780,875,12,12,42),
)
# --- manzanas
monu=unary_union(list(MON.values()))
blk=(cls==2)|(cls==5)
blk=ndi.binary_opening(blk,iterations=2); blk=ndi.binary_closing(blk,iterations=3)
def polys(mask,eps=1.1,amin=55):
    cs,h=cv2.findContours(mask.astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    out=[]
    if h is None: return out
    for i,c in enumerate(cs):
        if h[0][i][3]!=-1 or len(c)<6: continue
        holes=[]; j=h[0][i][2]
        while j!=-1:
            hc=cs[j]
            if cv2.contourArea(hc)/k/k>90:
                hp=cv2.approxPolyDP(hc,eps*k,True)[:,0]/k
                if len(hp)>=3: holes.append(hp)
            j=h[0][j][0]
        p=cv2.approxPolyDP(c,eps*k,True)[:,0]/k
        if len(p)<3: continue
        q=Polygon(p,holes).buffer(0)
        for g in (q.geoms if isinstance(q,MultiPolygon) else [q]):
            if g.area>=amin: out.append(g)
    return out
B=polys(blk)
print('manzanas brutas',len(B))
B2=[]
for b in B:
    q=b.difference(monu.buffer(0.6)).buffer(-0.7).buffer(0.7,join_style=2).simplify(0.6)
    for g in (q.geoms if isinstance(q,MultiPolygon) else [q]):
        if g.is_empty or g.area<50: continue
        c=g.representative_point()
        if g.area/g.length<1.75 or (c.x>830 and c.y<980 and c.y<940) or (c.x>780 and c.x<1000 and c.y>1220) or (c.y>1236 and c.x<700): continue
        if g.area>50 and g.minimum_rotated_rectangle.area>0: B2.append(g)
print('manzanas',len(B2), 'area', sum(b.area for b in B2))
rng=random.Random(7)
def samples(ring,sp):
    """puntos en el borde: esquinas + intermedios"""
    c=list(ring.coords)[:-1]; n=len(c); pts=[]
    corner=[]
    for i in range(n):
        a,b,d=c[i-1],c[i],c[(i+1)%n]
        v1=(b[0]-a[0],b[1]-a[1]); v2=(d[0]-b[0],d[1]-b[1])
        ang=abs(math.degrees(math.atan2(v1[0]*v2[1]-v1[1]*v2[0],v1[0]*v2[0]+v1[1]*v2[1])))
        corner.append(ang>32)
    idx=[i for i in range(n) if corner[i]]
    if len(idx)<2:
        L=ring.length; m=max(3,round(L/sp))
        return [ring.interpolate((j+.5)*L/m).coords[0] for j in range(m)]
    for a,i in enumerate(idx):
        j=idx[(a+1)%len(idx)]
        path=[c[i]]; q=i
        while q!=j or len(path)==1 and i!=j:
            q=(q+1)%n; path.append(c[q])
            if q==j: break
        ls=LineString(path); L=ls.length
        pts.append(c[i])
        first=sp*1.45
        if L<sp*1.7: continue
        inner=L-2*first
        if inner<sp*0.5:
            if L>sp*2.2: pts.append(ls.interpolate(L/2).coords[0])
            continue
        m=max(1,round(inner/sp))+1
        for t in range(m):
            jt=rng.uniform(-.12,.12)*sp if 0<t<m-1 else 0
            pts.append(ls.interpolate(first+inner*t/(m-1)+jt).coords[0])
    # elimina duplicados cercanos
    out=[]
    for p in pts:
        if all((p[0]-q[0])**2+(p[1]-q[1])**2>(sp*.42)**2 for q in out): out.append(p)
    return out
def G(q): return [g for g in (q.geoms if hasattr(q,'geoms') else [q]) if isinstance(g,Polygon) and not g.is_empty]
def parcels(b,sp,depth,fill=False,lvl=0):
    res=[]
    if b.area<sp*sp*1.5 : return [(b.simplify(.4),0)]
    pts=samples(b.exterior,sp)
    if len(pts)<3: return [(b.simplify(.4),0)]
    inner=b.buffer(-depth,join_style=2)
    inner=unary_union([g for g in G(inner) if g.area>(60 if not fill else 45)]) if not inner.is_empty else inner
    ring=b.difference(inner) if not inner.is_empty else b
    vor=shapely.voronoi_polygons(MultiPoint(pts),extend_to=b.buffer(50))
    for cell in vor.geoms:
        for g in G(cell.intersection(ring)):
            if g.area>18: res.append((g.simplify(.35),lvl))
    if fill and not inner.is_empty:
        for g in G(inner): 
            g=g.buffer(-0.8,join_style=2)
            for h in G(g):
                if h.area>45: res+=parcels(h,sp,depth,True,lvl+1)
    return res
def zone(cx,cy):
    if cx>614 and cy>895 and cx<1140: return 'ciudad'
    if cx>=1140 and cy>1000: return 'sfco'
    if cx>560 and cy>680: return 'pjesus'
    if cy>560 and cx>200: return 'merc'
    return 'nuevo'
def build(blocks,past=False):
    allp=[]; inn=[]
    for bi,b in enumerate(blocks):
        c=b.representative_point(); z=zone(c.x,c.y)
        if past: sp,dp=7.6,9.0
        else: sp,dp={'ciudad':(9.5,11),'sfco':(8.5,11),'pjesus':(9,11.5),'merc':(10.5,13),'nuevo':(13,13)}[z]
        ps=parcels(b,sp,dp,fill=past)
        for p,l in ps:
            for g in G(p.buffer(0)):
                if g.area>16: allp.append((g,z,bi,l))
    return allp
PA=build(B2)
print('parcelas presente',len(PA), 'vertices',sum(len(p[0].exterior.coords)-1 for p in PA))
# ---------- PASADO
ciud=[b for b in B2 if zone(b.representative_point().x,b.representative_point().y)=='ciudad' and not (b.representative_point().x>900 and b.representative_point().y>1172)]
MONP=dict(
 mezquita=orient(884,1092,74,40,7), alminar=orient(862.7,1007,20,18,0), reymoro=MON['reymoro'],
 palacio=P([(818,1172),(866,1170),(868,1200),(848,1212),(822,1204)]),
 puertaPuente=orient(790,886,20,20,40), almoc=orient(1196,1132,22,26,15), alcaz=P([(1118,1040),(1136,1034),(1215,1050),(1212,1075),(1190,1165),(1140,1170),(1122,1120),(1108,1070)]),
)
mp=unary_union(list(MONP.values()))
def organic(poly,r,gap,seed):
    rg=random.Random(seed); minx,miny,maxx,maxy=poly.bounds; pts=[]
    tries=0
    while tries<4000:
        tries+=1
        p=(rg.uniform(minx,maxx),rg.uniform(miny,maxy))
        if poly.contains(Point(p)) and all((p[0]-q[0])**2+(p[1]-q[1])**2>r*r for q in pts): pts.append(p)
    v=shapely.voronoi_polygons(MultiPoint(pts),extend_to=poly.buffer(60)); out=[]
    for c in v.geoms:
        for g in G(c.intersection(poly).buffer(-gap,join_style=2)):
            if g.area>60: out.append(g.simplify(.5))
    return out
ciudU=unary_union(ciud+[MON[n] for n in('stamaria','ayto','staisabel','donbosco','paz','gigante','peinado','stodomingo')])
arrV=P([(806,918),(822,937),(835,945),(862,960),(889,970),(908,980),(934,987),(948,992),(948,1003),(970,1017),(985,1020),(1001,1031),(1003,1044),(985,1044),(975,1030),(950,1016),(915,1003),(885,992),(858,975),(835,962),(812,938)])
arrN=P([(1226,1066),(1286,1084),(1312,1138),(1288,1208),(1218,1200),(1206,1165),(1212,1115)])
esc=P([(990,1066),(1100,1076),(1112,1120),(1100,1150),(1040,1146),(1000,1156),(985,1120)])
norte=P([(694,800),(735,808),(742,836),(716,850),(690,842)])
gaps=P([(718,955),(745,962),(742,1000),(716,1000)]) # patio hoy hueco
bajo=P([(727,922),(742,908),(758,902),(770,908),(784,925),(800,922),(808,934),(796,940),(772,934),(748,937),(730,938)])
extra=organic(bajo.difference(ciudU.buffer(2)),13,1.5,31)+organic(arrV.difference(ciudU.buffer(2.2)),15,1.5,3)+organic(arrN,24,1.8,5)+organic(esc.difference(ciudU.buffer(2)),24,1.8,9)+organic(norte,17,2.2,4)
fillgap=[]
ciudP=[]
for b in ciud+[MON[n] for n in('ayto','staisabel','donbosco','paz','gigante','peinado','stodomingo')]:
    for g in G(b.difference(mp.buffer(1.8)).buffer(-.6).buffer(.6,join_style=2)):
        if g.area>50: ciudP.append(g.simplify(.6))
ex=[]
u=unary_union(ciudP)
for e in extra:
    for g in G(e.difference(mp.buffer(1.8)).difference(u.buffer(1.6))):
        if g.area>45: ex.append(g.simplify(.5))
B3=ciudP+ex
B3=[b for b in B3 if b.area/b.length>1.5 and not (b.centroid.y<940 and b.centroid.x>850)]
cut=unary_union([Point(842,905).buffer(5),Point(850,992).buffer(6.5),Point(856.5,1013).buffer(5.5),LineString([(838,983),(850,992),(854,1002),(856.5,1013)]).buffer(3.2),LineString([(852.5,1027),(857.5,1020.5),(860,1012)]).buffer(2.3),LineString([(752,850),(745,842),(724,800),(700,730)]).buffer(3.6),LineString([(724,800),(640,800)]).buffer(3.2),LineString([(1100,1090),(1116,1096)]).buffer(3)])
B3=[g.simplify(.4) for b in B3 for g in G(b.difference(cut)) if g.area>45]
PB=build(B3,True)
print('manzanas pasado',len(B3),'parcelas pasado',len(PB),'vertices',sum(len(p[0].exterior.coords)-1 for p in PB))
import pickle
pickle.dump(dict(B2=B2,B3=B3,PA=PA,PB=PB,MON=MON,MONP=MONP,arrV=arrV,arrN=arrN),open('mapa/tmp/city.pkl','wb'))
# ---- vista
from PIL import Image, ImageDraw
pal=np.array([(0,0,0),(232,232,226),(222,214,200),(255,255,255),(245,222,60),(150,90,90),(150,205,150),(100,160,220)],np.uint8)
for name,PP,BB,MM in(('A',PA,B2,MON),('B',PB,B3,MONP)):
    im=Image.fromarray(pal[cls]).convert('RGB') if name=='A' else Image.new('RGB',(W,H),(214,205,170))
    d=ImageDraw.Draw(im); r=random.Random(1)
    for p,z,bi,l in PP:
        d.polygon([(x*k,y*k) for x,y in p.exterior.coords],fill=(r.randint(150,235),r.randint(120,190),r.randint(100,160)),outline=(60,40,30))
    for n,p in MM.items(): d.polygon([(x*k,y*k) for x,y in p.exterior.coords],outline=(220,0,0),width=3)
    im.save(f'mapa/tmp/par{name}.png')
