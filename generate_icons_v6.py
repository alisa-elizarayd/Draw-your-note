"""Generate Draw your notes v6 iPad, PWA and maskable icons."""
from pathlib import Path
from PIL import Image, ImageDraw
def icon(size,maskable=False):
    scale=4
    n=size*scale
    im=Image.new("RGB",(n,n),"#c9eee4")
    d=ImageDraw.Draw(im)
    def box(rect,r,fill,outline=None,width=1):
        d.rounded_rectangle(tuple(round(v*n/512) for v in rect),radius=round(r*n/512),fill=fill,outline=outline,width=round(width*n/512))
    box((0,0,512,512),110,"#c9eee4")
    box((103,84,409,427),47,"#ffffff","#8ebdb6",8)
    d.line([(round(x*n/512),round(y*n/512)) for x,y in [(146,174),(363,174)]],fill="#d9e9e5",width=round(13*n/512))
    d.line([(round(x*n/512),round(y*n/512)) for x,y in [(146,227),(323,227)]],fill="#d9e9e5",width=round(13*n/512))
    points=[(150,323),(175,288),(195,276),(211,303),(232,327),(254,313),(276,284),(296,286),(316,287)]
    d.line([(round(x*n/512),round(y*n/512)) for x,y in points],fill="#24766c",width=round(21*n/512),joint="curve")
    d.polygon([(round(x*n/512),round(y*n/512)) for x,y in [(325,365),(416,233),(455,262),(364,395),(303,422)]],fill="#246f69")
    d.polygon([(round(x*n/512),round(y*n/512)) for x,y in [(303,422),(325,365),(364,395)]],fill="#193c42")
    return im.resize((size,size),Image.Resampling.LANCZOS)
for filename,size in [('icon-192.png',192),('icon-512.png',512),('icon-512-maskable.png',512),('apple-touch-icon.png',180)]:
    icon(size,'maskable' in filename).save(Path(filename),optimize=True)
    print('Updated',filename)
