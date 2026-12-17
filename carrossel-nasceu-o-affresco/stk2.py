from PIL import Image, ImageFilter, ImageDraw
import numpy as np
U='/root/.claude/uploads/b263daa3-2a29-56d9-b482-58be76668e1f/'
src={'esp':'477c3016-image.png','s1':'b82359b6-image.png','s7':'84f78de5-image.png','s8':'49b84158-image.png'}
cuts={'lemon':('s1',(722,105,992,362)),'slice':('s1',(95,995,280,1175)),'spark':('s1',(100,190,220,310)),
 'ospark':('s1',(545,140,635,225)),'heart':('s7',(832,125,1000,300)),'book':('s8',(792,85,1010,315)),
 'pencil':('esp',(415,180,650,275)),'tablet':('esp',(110,965,380,1175))}
P=12
for k,(s,b) in cuts.items():
    im=Image.open(U+src[s]).convert('RGB').crop(b)
    g=np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(1.0))).astype(int)
    ink=(g<(160 if k=='ospark' else 115)).astype(np.uint8)*255
    m=Image.new('L',(im.width+2*P,im.height+2*P),0); m.paste(Image.fromarray(ink),(P,P))
    c=9 if k=='ospark' else 5
    m=m.filter(ImageFilter.MaxFilter(c)).filter(ImageFilter.MinFilter(c-2))   # close gaps, net +1px
    f=m.copy(); ImageDraw.floodfill(f,(0,0),128)
    solid=np.where(np.array(f)==128,0,255).astype(np.uint8)
    # keep components bigger than threshold
    lab=Image.fromarray(solid.copy()); keep=np.zeros_like(solid); work=np.array(solid)
    while True:
        ys,xs=np.nonzero(np.array(lab)==255)
        if len(ys)==0: break
        L=lab.copy(); ImageDraw.floodfill(L,(int(xs[0]),int(ys[0])),100)
        comp=np.array(L)==100
        ys2,xs2=np.nonzero(comp); H2,W2=comp.shape
        edge=ys2.min()<=P+1 or xs2.min()<=P+1 or ys2.max()>=H2-P-2 or xs2.max()>=W2-P-2
        if comp.sum()>120 and not (edge and comp.sum()<1500): keep[comp]=255
        arr=np.array(lab); arr[comp]=0; lab=Image.fromarray(arr)
    mk=Image.fromarray(keep).filter(ImageFilter.GaussianBlur(0.7))
    mk=mk.crop((P,P,P+im.width,P+im.height))
    im.putalpha(mk); bb=mk.point(lambda v:255 if v>30 else 0).getbbox()
    im.crop(bb).save(f'stk/{k}.png'); print(k,bb)
