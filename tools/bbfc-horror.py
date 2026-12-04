import re, json, time, urllib.parse, urllib.request, html
titles = [
 ("Get Out",2017),("Alien",1979),("Sinners",2025),("Shaun of the Dead",2004),
 ("Halloween",1978),("Longlegs",2024),("The Substance",2024),("The Babadook",2014),
 ("The Exorcist",1973),("The Shining",1980),("The Thing",1982),("The Conjuring",2013),
 ("Hereditary",2018),("Midsommar",2019),("Us",2019),("It",2017),("Sinister",2012),
 ("Insidious",2011),("Scream",1996),("A Nightmare on Elm Street",1984),
 ("The Descent",2005),("Hellraiser",1987),("Barbarian",2022),("The Woman in Black",2012),
 ("Ready or Not",2019),("Evil Dead Rise",2023),("Nosferatu",2024),("Alien: Romulus",2024),
 ("Final Destination: Bloodlines",2025),("28 Days Later",2002),("Nope",2022),("Talk to Me",2023),
]
def norm(s):
    s = s.lower().replace('&','and')
    return re.sub(r'[^a-z0-9]','',s)
out=[]
for t,y in titles:
    url='https://www.bbfc.co.uk/search?q='+urllib.parse.quote(t)
    try:
        req=urllib.request.Request(url,headers={'user-agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'})
        raw=urllib.request.urlopen(req,timeout=30).read().decode('utf-8','replace')
        m=re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>',raw,re.S)
        d=json.loads(m.group(1))
        res=d['props']['pageProps']['searchResults']['results']
    except Exception as e:
        out.append({'title':t,'year':y,'error':str(e)}); time.sleep(0.4); continue
    cands=[]
    for r in res:
        rt=r.get('title') or ''
        mm=re.match(r'^(.*?)\s*\((\d{4})\)\s*$', rt)
        base, ry = (mm.group(1), int(mm.group(2))) if mm else (rt, None)
        if norm(base)==norm(t):
            cands.append({'title':rt,'class':r.get('classification'),'type':r.get('type'),'year':ry,'insight':r.get('shortFormInsight')})
    pick=None
    exact=[c for c in cands if c['year']==y]
    if exact: pick=exact[0]
    elif len(cands)==1: pick=cands[0]
    out.append({'title':t,'year':y,'pick':pick,'cands':cands})
    time.sleep(0.4)
open('/tmp/bbfc-horror.json','w').write(json.dumps(out,indent=1,ensure_ascii=False))
for o in out:
    if 'error' in o: print(f"{o['title']} ({o['year']}) :: ERROR {o['error']}"); continue
    p=o['pick']
    if not p:
        print(f"{o['title']} ({o['year']}) :: NO MATCH :: "+' ; '.join(c['title']+' ['+str(c['class'])+']' for c in o['cands'][:4]))
    else:
        flag='' if p['year'] in (None,o['year']) else '  (year %s)'%p['year']
        print(f"{o['title']} ({o['year']}) -> {p['class']} [{p['type']}] {p['title']}{flag}")
