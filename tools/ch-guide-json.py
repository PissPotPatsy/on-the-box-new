"""Rebuilds /tmp/ch-guide.json from the two HTML guides.

The print PDFs are laid out from that file. It used to be made by hand from the
site's channel list, so it fell behind whenever the list changed. Taking the rows
straight out of the HTML guides keeps it in step with them.

Run with: python3 tools/ch-guide-json.py
"""
import html
import json
import re

def sections(path):
    src = open(path, encoding="utf-8").read()
    body = src.split('<div class="wrap">', 1)[1]
    out = []
    for block in re.findall(r"<h2>(.*?)</h2>\s*<ul class=\"list\">(.*?)</ul>", body, re.S):
        items = [(html.unescape(n).strip(), html.unescape(w).strip()) for n, w in
                 re.findall(r'<span class="name">(.*?)</span><span class="where">(.*?)</span>',
                            block[1], re.S)]
        out.append(items)
    # channels first, then music, then anything else (board games)
    return out

en = sections("files/live-tv-guide.html")
es = sections("files/live-tv-guide-es.html")
assert len(en) == len(es), (len(en), len(es))
for (a, b) in zip(en, es):
    assert len(a) == len(b), (len(a), len(b))

ch_en, music_en = en[0], en[1]
ch_es, music_es = es[0], es[1]
names_es = {str(i): c[0] for i, c in enumerate(ch_es) if c[0] != ch_en[i][0]}

data = {
    "ch": [list(c) for c in ch_en],
    "chEs": [c[1] for c in ch_es],
    "music": [list(m) for m in music_en],
    "musicEs": [m[1] for m in music_es],
    "namesEs": names_es,
}
json.dump(data, open("/tmp/ch-guide.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("channels", len(data["ch"]), "music", len(data["music"]), "renamed in Spanish", len(names_es))
