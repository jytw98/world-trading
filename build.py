import base64,io,os,sys
from fontTools import subset
from fontTools.ttLib import TTFont
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'src'))
r=lambda f:open(f,encoding='utf-8').read()
Y=[y for y in(800,1346,1923,1973,2026,2126) if os.path.exists(f'eras/era{y}.js')]
era,art,eng,ui,core,mus=map(r,('era1600.js','art.js','engine.js','ui.js','core.js','music.js'));art+=r('modern.js')+r('far.js');era80=r('era1880.js')+r('routes80.js');ex='\n'.join(r(f'eras/era{y}.js') for y in Y)+'\n'+r('talk.js');ax='\n'.join(r(f'eras/art{y}.js') for y in Y if os.path.exists(f'eras/art{y}.js'));p=r('page.html');ui=ui.replace('/*__DEMO__*/',r('demo.js'))
core=r('plot.js')+r('life.js')+core+r('ages.js')+r('tide.js')+r('agetext.js');txt=set(p+era+era80+ex+ui+core)|set(map(chr,range(32,256)))|set('，。！？、：；「」『』（）…—·　▲▼→−×✕↻ō')
f=TTFont('font/cubic11.ttf');cm=f.getBestCmap();print('missing',''.join(sorted(c for c in set(era+era80+ex+ui+core) if ord(c)>126 and ord(c) not in cm)))
o=subset.Options();o.flavor='woff2';o.layout_features=[];o.hinting=False;o.drop_tables+=['FFTM']
s=subset.Subsetter(o);s.populate(unicodes=[ord(c) for c in txt]);s.subset(f);f.flavor='woff2';b=io.BytesIO();f.save(b)
for k,v in dict(ERAX=ex,ARTX=ax,MUSIC=mus,TUNES=r('gain.js')+r('tunes.js'),CORE=core,ERA80=era80,ERA=era,ART=art,ENGINE=eng,UI=ui,LAND=r('land.txt').strip(),FONT=base64.b64encode(b.getvalue()).decode()).items():p=p.replace(f'__{k}__',v)
open('../index.html','w',encoding='utf-8').write(p);print(len(p)//1024,'KB font',len(b.getvalue())//1024,'eras',Y)
