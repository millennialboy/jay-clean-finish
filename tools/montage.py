import sys,glob
from PIL import Image,ImageDraw
fs=sys.argv[2:];out=sys.argv[1];W=640;H=360;cols=2
rows=(len(fs)+cols-1)//cols;M=Image.new('RGB',(W*cols,H*rows),'white');d=ImageDraw.Draw(M)
for i,f in enumerate(fs):
    im=Image.open(f).resize((W,H));M.paste(im,((i%cols)*W,(i//cols)*H));d.text(((i%cols)*W+8,(i//cols)*H+8),f.split('/')[-1],fill='red')
M.save(out,quality=80)
