# Item 7: compara baseline x atual x recaptura de HEAD; mede apenas diferencas fora do rodape.
import json,os,sys
from PIL import Image, ImageChops
Q=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))  # docs/qa
F=os.path.join(Q,'fase5'); pages=['about','contact','index','portfolio','solutions','team']
def diff(a,b,box=None):
    if box: a=a.crop(box); b=b.crop(box)
    d=ImageChops.difference(a.convert('RGB'),b.convert('RGB')); bb=d.getbbox()
    if not bb: return 0,None
    n=sum(1 for p in d.get_flattened_data() if p!=(0,0,0)); return n,bb
out=[]
for p in pages:
  for vp in ['1280x720','768x1024','375x667']:
    base=Image.open(f'{Q}/baseline/{p}/{vp}.png'); cur=Image.open(f'{F}/atual/{p}/{vp}.png'); head=Image.open(f'{F}/head-recaptura/{p}/{vp}.png')
    ft=json.load(open(f'{F}/footer_tops.json'))[f'{p}|{vp}'] if os.path.exists(f'{F}/footer_tops.json') else None
    r={'page':p,'vp':vp,'size_base':base.size,'size_head_fresh':head.size,'size_atual':cur.size}
    top=ft['top'] if ft else min(base.height,cur.height)
    box=(0,0,base.width,min(top,base.height,cur.height))
    r['above_footer_base_vs_atual']=diff(base,cur,box)
    r['above_footer_headfresh_vs_atual']=diff(head,cur,box)
    r['above_footer_base_vs_headfresh']=diff(base,head,box)
    # rodape: alinhado pela base
    h=min(base.height,cur.height); 
    # rodape atual (apos linha extra): compara ultimos N px do baseline vs atual alinhados pelo fim, para achar o que mudou
    r['height_delta']=cur.height-base.height
    out.append(r); print(json.dumps(r))
json.dump(out,open(f'{F}/regressao.json','w'),indent=1,default=str)
