import re, json, time, urllib.parse, urllib.request
HDR={'user-agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0'}
def get(u):
    req=urllib.request.Request(u,headers=HDR)
    return urllib.request.urlopen(req,timeout=30).read().decode('utf-8','replace')
def data(u):
    h=get(u)
    return json.loads(re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>',h,re.S).group(1))
def search(q):
    d=data('https://www.bbfc.co.uk/search?q='+urllib.parse.quote(q))
    return d['props']['pageProps'].get('searchResults',{}).get('results') or []
def release(u):
    d=data(u)
    r=d['props']['pageProps'].get('release') or {}
    return r.get('classification'), r.get('title'), r.get('releaseYear'), r.get('mediaType')
def norm(s):
    return re.sub(r'[^a-z0-9]','',(s or '').lower().replace('&','and'))
titles=[("Get Out",2017),("Alien",1979),("Sinners",2025),("Shaun of the Dead",2004),("Halloween",1978),
 ("Longlegs",2024),("The Substance",2024),("The Babadook",2014),("The Exorcist",1973),("The Shining",1980),
 ("The Thing",1982),("The Conjuring",2013),("Hereditary",2018),("Midsommar",2019),("Us",2019),("It",2017),
 ("Sinister",2012),("Insidious",2011),("Scream",1996),("A Nightmare on Elm Street",1984),("The Descent",2005),
 ("Hellraiser",1987),("Barbarian",2022),("The Woman in Black",2012),("Ready or Not",2019),("Evil Dead Rise",2023),
 ("Nosferatu",2024),("Alien: Romulus",2024),("Final Destination: Bloodlines",2025),("28 Days Later",2002),
 ("Nope",2022),("Talk to Me",2023)]
out={}
for t,y in titles:
    res=search(t)
    cands=[]
    for r in res:
        rt=r.get('title') or ''
        m=re.match(r'^(.*?)\s*\((\d{4})\)\s*$',rt)
        base,ry=(m.group(1),int(m.group(2))) if m else (rt,None)
        if norm(base)==norm(t) and r.get('type')=='Film':
            cands.append((ry,r.get('classification'),rt,r.get('slug'),(r.get('date') or '')[:4]))
    pick=None
    exact=[c for c in cands if c[0]==y]
    if exact: pick=exact[0]
    elif len(cands)==1: pick=cands[0]
    out[t]={'year':y,'pick':pick,'cands':cands}
    time.sleep(0.35)
json.dump(out,open('/tmp/bbfc-pick.json','w'),indent=1,ensure_ascii=False)
for t,v in out.items():
    p=v['pick']
    if p: print(f"{t} ({v['year']}) -> search says {p[1]}  [{p[2]}]")
    else: print(f"{t} ({v['year']}) -> AMBIGUOUS {[ (c[2],c[1]) for c in v['cands'][:5]]}")
