import os
import cv2, numpy as np
im=cv2.imread(os.environ['PLANO'])
s=2576/2212
# esquinas del plano en coords 2212 -> rectangulo recto. 1 unidad = 1 m de juego
src=np.float32([(505,0),(1860,0),(464,1297),(1876,1315)])*s
W,H=1412,1332
k=2.0
dst=np.float32([(0,0),(W,0),(0,H),(W,H)])*k
M=cv2.getPerspectiveTransform(src,dst)
out=cv2.warpPerspective(im,M,(int(W*k),int(H*k)),flags=cv2.INTER_CUBIC)
cv2.imwrite('mapa/tmp/map_rect.png',out)
np.save('mapa/tmp/M.npy',M)
cv2.imwrite('mapa/tmp/rect.jpg',cv2.resize(out,(1412,1332),interpolation=cv2.INTER_AREA))
def P(x,y):
    v=M@np.array([x*s,y*s,1]); v/=v[2]; return v[:2]/k
for n,p in dict(puenteNuevoN=(1030,980),pnS=(1078,984),almocabar=(1665,1105),pviejo=(1222,830),sanmiguel=(1258,808),toros=(866,1010),N0=(1415,1255),N1=(1360,1197)).items(): print(n,P(*p).round(1))
