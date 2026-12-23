import cv2,numpy as np,sys
im=cv2.imread(sys.argv[1]); x0,y0,x1,y1=map(int,sys.argv[3].split(','))
c=im[y0:y1,x0:x1].copy(); h,w=c.shape[:2]
s=0.5; cs=cv2.resize(c,(int(w*s),int(h*s)))
mask=np.zeros(cs.shape[:2],np.uint8); rect=tuple(int(v) for v in sys.argv[4].split(','))
bg=np.zeros((1,65),np.float64); fg=np.zeros((1,65),np.float64)
cv2.grabCut(cs,mask,rect,bg,fg,8,cv2.GC_INIT_WITH_RECT)
m=np.where((mask==1)|(mask==3),255,0).astype(np.uint8)
m=cv2.resize(m,(w,h)); m=cv2.GaussianBlur(m,(5,5),0)
# keep largest components
n,l,st,_=cv2.connectedComponentsWithStats((m>127).astype(np.uint8))
keep=np.zeros_like(m)
for i in range(1,n):
  if st[i,4]>0.01*w*h: keep[l==i]=255
m=cv2.min(m,cv2.dilate(keep,np.ones((5,5))))
out=np.dstack([c,m]); cv2.imwrite(sys.argv[2],out)
