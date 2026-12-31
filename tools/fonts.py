# Makes the small fonts the app carries itself. Needs: Jua-Regular.ttf, @fontsource/ibm-plex-sans, fonttools, brotli.   python3 tools/fonts.py <folder with both>
# Jua has no accented letters, so they are built here from its own letters plus marks in the same stroke, and Spanish or French headings stay in one font.
import sys,math,unicodedata,io
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.subset import Subsetter,Options
from fontTools.merge import Merger
D=sys.argv[1];OUT='src/fonts/';f=TTFont(D+'/Jua.ttf');gs=f.getGlyphSet();cm=f.getBestCmap();U=f['head'].unitsPerEm
def box(g):b=BoundsPen(gs);gs[g].draw(b);return b.bounds
w=(lambda b:b[2]-b[0])(box(cm[ord('l')]))*.82 # one stroke of the font, a little lighter
def cap(p,a,b,r):
    d=math.atan2(b[1]-a[1],b[0]-a[0]);k=.5523*r;c,s=math.cos(d),math.sin(d);T=lambda o,x,y:(o[0]+x*c-y*s,o[1]+x*s+y*c)
    p.moveTo(T(a,0,r));p.lineTo(T(b,0,r));p.curveTo(T(b,k,r),T(b,r,k),T(b,r,0));p.curveTo(T(b,r,-k),T(b,k,-r),T(b,0,-r));p.lineTo(T(a,0,-r));p.curveTo(T(a,-k,-r),T(a,-r,-k),T(a,-r,0));p.curveTo(T(a,-r,k),T(a,-k,r),T(a,0,r));p.closePath()
def mark(p,m,cx,y,W): # y is the bottom of the mark
    r=w*.42;h=w*.95;q=W*.17
    if m=='\u0301':cap(p,(cx-h*.35,y+r),(cx+h*.45,y+r+h*.75),r)
    if m=='\u0300':cap(p,(cx+h*.35,y+r),(cx-h*.45,y+r+h*.75),r)
    if m=='\u0302':cap(p,(cx-h*.95,y+r),(cx,y+r+h*.7),r*.9);cap(p,(cx,y+r+h*.7),(cx+h*.95,y+r),r*.9)
    if m=='\u0303':cap(p,(cx-h*1.05,y+r),(cx-h*.4,y+r+h*.42),r*.85);cap(p,(cx-h*.4,y+r+h*.42),(cx+h*.4,y+r+h*.08),r*.85);cap(p,(cx+h*.4,y+r+h*.08),(cx+h*1.05,y+r+h*.5),r*.85)
    if m=='\u0308':
        for s in(-1,1):cap(p,(cx+s*h*.72-1,y+r*1.1),(cx+s*h*.72+1,y+r*1.1),r*1.1)
    if m=='\u0327':cap(p,(cx,-w*.2),(cx+h*.05,-w*.75),r*.8);cap(p,(cx+h*.05,-w*.75),(cx-h*.5,-w*.95),r*.8)
glyf=f['glyf'];order=f.getGlyphOrder()[:]
def add(ch,draw,adv):
    p=TTGlyphPen(None);draw(Cu2QuPen(p,1.0,reverse_direction=False));n=f'u{ord(ch):04X}';glyf[n]=p.glyph();glyf[n].recalcBounds(glyf);f['hmtx'][n]=(adv,glyf[n].xMin);order.append(n)
    for t in f['cmap'].tables:
        if t.isUnicode():t.cmap[ord(ch)]=n
for ch in 'áéíóúñüàèìòùâêîôûëïöäãõçÁÉÍÓÚÑÜÀÈÌÒÙÂÊÎÔÛËÏÖÄÃÕÇ':
    if ord(ch) in cm:continue
    b,m=unicodedata.normalize('NFD',ch);g=cm[ord(b)];B=box(g);cx=(B[0]+B[2])/2
    if b=='i':
        # the dot goes when an accent takes its place: the stem is the lower contour
        def dr(p,g=g,m=m,B=B,cx=cx):
            xh=box(cm[ord('x')])[3];cap(p,(cx,w*.62),(cx,xh-w*.55),w*.61);mark(p,m,cx,xh+w*.3,B[2]-B[0])
        add(ch,dr,f['hmtx'][g][0]);continue
    def dr(p,g=g,m=m,B=B,cx=cx):gs[g].draw(p);mark(p,m,cx,B[3]+w*.28,B[2]-B[0])
    add(ch,dr,f['hmtx'][g][0])
xh=box(cm[ord('x')])
for ch,src in(('¿','?'),('¡','!')):
    g=cm[ord(src)];B=box(g)
    add(ch,lambda p,g=g,B=B:gs[g].draw(TransformPen(p,(-1,0,0,-1,B[0]+B[2],xh[3]+0))),f['hmtx'][g][0])
f.setGlyphOrder(order);f['maxp'].numGlyphs=len(order);f['post'].formatType=3.0;b=io.BytesIO();f.save(b)
LAT=[*range(0x20,0x7f),*range(0xa0,0x100),0x2013,0x2014,0x2018,0x2019,0x201c,0x201d,0x2026,0x2022,0xd7,0x152,0x153]
def sub(src,us,out,feat=('kern','liga')):
    t=TTFont(src) if isinstance(src,str) else TTFont(io.BytesIO(src));o=Options();o.flavor='woff2';o.layout_features=list(feat);o.hinting=False;o.desubroutinize=True;o.notdef_outline=True;s=Subsetter(o);s.populate(unicodes=us);s.subset(t);t.flavor='woff2';t.save(OUT+out)
han=[u for u in f.getBestCmap() if 0x3130<=u<=0xd7a3]
sub(b.getvalue(),LAT+[ord(c) for c in '똑해이'],'jua.woff2');sub(b.getvalue(),han,'jua-ko.woff2')
P=D+'/node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-'
for wt in(400,500,700):sub(f'{P}latin-{wt}-normal.woff2',LAT,f'plex-{wt}.woff2',('kern',))
