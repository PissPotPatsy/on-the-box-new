import re, json, time, urllib.parse, urllib.request
HDR={'user-agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0'}
def data(u):
    req=urllib.request.Request(u,headers=HDR)
    h=urllib.request.urlopen(req,timeout=30).read().decode('utf-8','replace')
    return json.loads(re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>',h,re.S).group(1))
def norm(s): return re.sub(r'[^a-z0-9]','',(s or '').lower().replace('&','and'))
tv=json.load(open('/tmp/tv-titles.json'))
out={}
for t,y in tv:
    try:
        d=data('https://www.bbfc.co.uk/search?q='+urllib.parse.quote(t))
        res=d['props']['pageProps'].get('searchResults',{}).get('results') or []
    except Exception as e:
        out[t]={'y':y,'error':str(e)}; time.sleep(0.3); continue
    cands=[]
    for r in res:
        rt=r.get('title') or ''
        m=re.match(r'^(.*?)\s*\((\d{4})\)\s*$',rt)
        base,ry=(m.group(1),int(m.group(2))) if m else (rt,None)
        if norm(base)==norm(t):
            cands.append({'title':rt,'year':ry,'class':r.get('classification'),'type':r.get('type'),'insight':r.get('shortFormInsight')})
    out[t]={'y':y,'cands':cands}
    time.sleep(0.3)
json.dump(out,open('/tmp/bbfc-tv.json','w'),indent=1,ensure_ascii=False)
hits=[(t,v) for t,v in out.items() if v.get('cands')]
print('series with a BBFC title match:',len(hits),'of',len(tv))
for t,v in hits:
    cc=sorted({c['class'] for c in v['cands'] if c['class']})
    print('%-45s %s  %s' % (t, '/'.join(cc), '; '.join(c['title']+' ['+str(c['class'])+' '+str(c['type'])+']' for c in v['cands'][:3])))
