import cv2, numpy as np
from scipy import ndimage as ndi
im=cv2.imread('mapa/tmp/map_rect.png'); k=2
H,W=im.shape[:2]
marks={1:(1370,1213),2:(1212,1133),3:(1216,1092),4:(1168,1102),5:(966,1145),6:(820,1171),7:(696,1147),8:(706,1091),9:(740,1079),10:(810,1060),11:(791,1108),12:(876,1098),13:(964,1059),14:(947,1030),15:(914,1009),16:(857,1022),17:(930,955),18:(718,1007),19:(633,991),20:(590,989),21:(694,912),22:(783,911),23:(851,906),24:(798,871),25:(793,820),26:(751,836),27:(700,808),28:(680,771),29:(567,762),30:(507,740),31:(427,586),32:(394,896),33:(403,1021),34:(173,1020),35:(807,1024),36:(737,1248),37:(730,1201),38:(686,1201),39:(536,1304),40:(522,687),41:(270,1035),42:(1393,970),43:(632,912),44:(16,643)}
bl=cv2.bilateralFilter(im,7,22,5)
lab=cv2.cvtColor(bl,cv2.COLOR_BGR2LAB).astype(np.int32)
L,A,B=lab[...,0],lab[...,1],lab[...,2]
cls=np.zeros((H,W),np.uint8)   # 0 = desconocido
# 1 fondo 2 bloque 3 calle blanca 4 amarillo 5 granate 6 verde 7 rio
cls[(L>=212)&(L<236)&(abs(A-128)<=3)&(B>=126)&(B<=133)]=1
cls[(L>=232)&(B<=128)&(abs(A-128)<=3)]=3
cls[(L>=168)&(L<211)&(B>=130)&(B<=142)&(A>=125)]=2
cls[(B>150)&(L>140)]=4
cls[(L<140)&(A>=138)&(B>=131)]=5
cls[(A<=124)&(B>=126)&(B<150)&(L>150)]=6
cls[(B<=121)&(L>130)]=7
unk=np.zeros((H,W),bool)
yy,xx=np.mgrid[0:H,0:W]
for n,(x,y) in marks.items():
    unk|=((xx-x*k)**2+(yy-y*k)**2)<(16.2*k)**2
# pin usted esta aqui
unk|=((xx-755*k)**2+(yy-890*k)**2)<(23*k)**2
poly=np.array([(755,868),(796,889),(755,913)])*k
m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[poly.astype(np.int32)],1); unk|=m>0
cls[unk]=0
# caja de leyenda -> fondo
cls[int(20*k):int(303*k),int(815*k):int(1382*k)]=1
cls[int(330*k):int(420*k),int(1250*k):int(1382*k)]=1
# quita motas pequeñas por clase
for c in range(1,8):
    lb,n=ndi.label(cls==c)
    sz=ndi.sum(cls==c,lb,range(1,n+1))
    small=np.isin(lb,np.where(sz<(60 if c!=3 else 160))[0]+1)
    cls[small]=0
# rellena desconocidos con la clase más cercana
d,(iy,ix)=ndi.distance_transform_edt(cls==0,return_indices=True)
cls2=cls[iy,ix]
# mediana modal
def mode(c,sz=7):
    best=None;bi=None
    for v in range(1,8):
        f=cv2.blur((c==v).astype(np.float32),(sz,sz))
        if best is None: best=f;bi=np.full(c.shape,v,np.uint8)
        else:
            g=f>best; best=np.where(g,f,best); bi[g]=v
    return bi
cls3=mode(cls2,7)
np.save('mapa/tmp/cls.npy',cls3)
pal=np.array([(0,0,0),(232,232,226),(186,176,160),(255,255,255),(245,222,60),(128,60,60),(150,205,150),(100,160,220)],np.uint8)
cv2.imwrite('mapa/tmp/cls.png',cv2.resize(pal[cls3][...,::-1],(1412,1332),interpolation=cv2.INTER_AREA))
