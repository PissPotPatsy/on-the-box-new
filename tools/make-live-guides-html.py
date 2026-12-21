"""Printable HTML twins of the live TV guides, built from the same channel data
as the PDFs so all four files always agree.

Run with: python3 tools/make-live-guides-html.py
Writes:   files/live-tv-guide.html, files/live-tv-guide-es.html
"""
import html
import json

SITE = "kitty-tickle-transport-78g9fv.freebuff.site"
PRINTED = {"en": "21 December 2026", "es": "21 de diciembre de 2026"}

TEXT = {
    "en": dict(
        lang="en", title="On the Box — Live TV",
        subtitle=f"United Kingdom — every channel on the live TV list, checked {PRINTED['en']}",
        lead=(f"Where to watch films and telly: {SITE}<br>Vizio: the set has no browser, "
              "so open this guide in Chrome and cast it to the TV.<br>"
              "Android TV and Google TV: the set has no browser either, so get one "
              "from the Google Play Store, then open this guide."),
        channels="Channels and where to find them", music="Music channels",
        board="Board games: watch and play", tz="Text size", tzNormal="Normal", tzBig="Big",
        guide18="TV guide: 18+ adult channels",
        guide18Warn=("18+ only: adult channels. Sky hides adult channels in its parental settings; "
                     "on Freeview and Freely the parental control on your box or TV is the lock. "
                     "Live TV still needs a TV licence."),
        note="Channel numbers change; check the site for the current list.",
    ),
    "es": dict(
        lang="es", title="On the Box — TV en directo",
        subtitle=("Reino Unido — todos los canales de la lista de TV en directo, "
                  f"comprobados el {PRINTED['es']}"),
        lead=(f"Dónde ver cine y series: {SITE}<br>Vizio: la tele no tiene navegador, "
              "así que abre esta guía en Chrome y envíala a la tele.<br>"
              "Android TV y Google TV: tampoco traen navegador, así que instala uno "
              "desde Google Play Store y abre esta guía."),
        channels="Canales y dónde encontrarlos", music="Canales de música",
        board="Juegos de mesa: ver y jugar", tz="Tamaño del texto", tzNormal="Normal", tzBig="Grande",
        guide18="Guía de TV: canales para adultos 18+",
        guide18Warn=("Solo para mayores de 18: canales para adultos. Sky esconde los canales para "
                     "adultos en su control parental; en Freeview y Freely, la protección parental "
                     "de tu aparato o tele es la que bloquea. La tele en directo sigue necesitando "
                     "licencia de TV."),
        note="Los números de canal cambian; consulta la web para la lista actual.",
    ),
}

# The board games group from the site: not a channel, so it gets its own last
# section, with a line saying what each one is.
BOARD = {
    "en": [
        ("No Rolls Barred", "YouTube - free, no account: full plays, live streams, Blood on the Clocktower"),
        ("Shut Up & Sit Down", "YouTube - free, no account: British reviews and playthroughs"),
        ("Board Game Arena", "boardgamearena.com - browser games; free account, paid plan for the top titles"),
        ("Board Game Arena TV", "Twitch - free, no account: live shows, how-to-play sessions and tournaments"),
    ],
    "es": [
        ("No Rolls Barred", "YouTube - gratis y sin cuenta: partidas completas, directos, Blood on the Clocktower"),
        ("Shut Up & Sit Down", "YouTube - gratis y sin cuenta: reseñas y partidas británicas"),
        ("Board Game Arena", "boardgamearena.com - juegos en el navegador; cuenta gratis, plan de pago para los títulos grandes"),
        ("Board Game Arena TV", "Twitch - gratis y sin cuenta: programas en directo, partidas de aprendizaje y torneos"),
    ],
}

SCRIPT = """<script>
(function () {
  var key = 'otb-guide-big';
  var buttons = document.querySelectorAll('.tz button');
  function apply(big) {
    document.body.classList.toggle('big', big);
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String((buttons[i].getAttribute('data-size') === 'big') === big));
    }
    try { localStorage.setItem(key, big ? '1' : '0'); } catch (e) {}
  }
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () { apply(this.getAttribute('data-size') === 'big'); });
  }
  var saved = null;
  try { saved = localStorage.getItem(key); } catch (e) {}
  apply(saved === '1');
})();
</script>
"""


CSS = """
:root { --red:#b3122c; --ink:#14161a; --grey:#5c646f; --hair:#d8d3c6; }
* { box-sizing: border-box; }
body { margin:0; padding:26px 22px 40px; background:#faf8f3; color:var(--ink);
  font:15px/1.4 -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
.wrap { max-width: 1000px; margin:0 auto; background:#fff; padding:26px 26px 30px;
  border-top:5px solid var(--red); box-shadow:0 1px 3px rgba(0,0,0,.08); }
h1 { font-size:30px; margin:0 0 6px; letter-spacing:-.4px; }
p.sub { margin:0 0 4px; color:var(--grey); font-size:15px; }
p.lead { margin:0 0 18px; color:var(--grey); font-size:13px; }
p.lead a { color:var(--red); }
h2 { font-size:17px; margin:26px 0 8px; padding-bottom:5px; border-bottom:2px solid var(--red); }
ul.list { list-style:none; margin:0; padding:0; columns:2; column-gap:34px; }
ul.list li { break-inside:avoid; padding:5px 0 6px; border-bottom:1px solid var(--hair);
  display:flex; gap:10px; align-items:baseline; }
ul.list .name { font-weight:700; font-size:13px; flex:0 0 122px; }
ul.list .where { color:var(--grey); font-size:12.5px; }
p.warn { margin:0 0 9px; padding:8px 10px; border:1px solid var(--red); background:#fdf0f2;
  color:var(--ink); font-size:12.5px; }
footer { margin-top:22px; padding-top:10px; border-top:1px solid var(--hair);
  color:var(--grey); font-size:12px; }
/* One column on a phone: at two columns the rows sit on top of each other
   below about 600px, so they stack instead - print keeps its two. */
@media screen and (max-width:600px) {
  body { padding:14px 12px 28px; }
  .wrap { padding:18px 16px 22px; }
  h1 { font-size:24px; }
  ul.list { columns:1; }
  ul.list li { display:block; }
  ul.list .name { font-size:14px; }
  ul.list .where { display:block; margin-top:2px; font-size:13px; }
}
/* A TV three metres away: from 1200px the text steps up, as the main page
   does, so the guide reads from a sofa. */
@media screen and (min-width:1200px) {
  body { padding:26px 28px 44px; font-size:16px; }
  .wrap { max-width:1300px; padding:26px 30px 36px; border-top-width:6px; }
  h1 { font-size:31px; }
  p.sub { font-size:15px; }
  p.lead { font-size:14px; }
  h2 { font-size:19px; margin:26px 0 8px; padding-bottom:5px; }
  ul.list { column-gap:38px; }
  ul.list li { padding:7px 0 8px; gap:12px; }
  ul.list .name { font-size:15px; flex:0 0 164px; }
  ul.list .where { font-size:14px; }
  footer { font-size:13px; padding-top:10px; }
}
/* Text size switch: a reader on a wide screen picks normal or big text. */
.tz { display:none; align-items:center; gap:8px; margin:0 0 14px; }
.tz span { color:var(--grey); font-size:14px; }
.tz button { font:inherit; font-size:14px; font-weight:600; padding:10px 18px; min-height:44px;
  border:1px solid var(--hair); border-radius:6px; background:#fff; color:var(--grey); cursor:pointer; }
.tz button[aria-pressed="true"] { background:var(--red); border-color:var(--red); color:#fff; }
.tz button:focus-visible { outline:3px solid #7aa7ff; outline-offset:2px; }
@media screen and (min-width:700px) { .tz { display:flex; } }
/* Big text: the same sheet, one clear step larger at every size. The sheet
   keeps its width, so the page does not jump sideways when the size changes. */
@media screen and (min-width:700px) {
  body.big { font-size:18px; }
  body.big h1 { font-size:36px; }
  body.big p.sub { font-size:17px; }
  body.big p.lead { font-size:16px; }
  body.big h2 { font-size:22px; }
  body.big ul.list .name { font-size:17px; flex:0 0 190px; }
  body.big ul.list .where { font-size:16px; }
  body.big footer { font-size:15px; }
}
@media print {
  .tz { display:none !important; }
  @page { size:A4; margin:12mm; }
  body { background:#fff; padding:0; font-size:10pt; }
  .wrap { box-shadow:none; padding:0; border-top:3px solid var(--red); }
  h1 { font-size:20pt; }
  h2 { font-size:11pt; margin:10pt 0 5pt; }
  ul.list { columns:2; column-gap:8mm; }
  ul.list li { padding:1.6pt 0; display:block; }
  ul.list .name { font-size:7.6pt; display:block; }
  ul.list .where { font-size:7.2pt; display:block; }
  p.warn { font-size:7.6pt; padding:4pt 6pt; margin:0 0 5pt; }
  footer { font-size:7pt; }
}
"""


def render(lang, channels, music, ch_es, music_es, names_es=None, guide18=None, guide18_es=None):
    t = TEXT[lang]
    es = lang == "es"
    names_es = names_es or {}
    guide18 = guide18 or []
    guide18_es = guide18_es or []

    def adult_rows():
        labels = ({"open": "Site", "openSky": "Sky", "listings": "Listings"} if not es
                  else {"open": "Web", "openSky": "Sky", "listings": "Programación"})
        out = []
        for i, r in enumerate(guide18):
            er = guide18_es[i] if i < len(guide18_es) else {}
            name = (er.get("n") or r["n"]) if es else r["n"]
            where = (er.get("s") or r["s"]) if es else r["s"]
            links = []
            if r.get("w"):
                links.append(f"{labels.get(r.get('wl', 'open'), labels['open'])}: {r['w']}")
            if r.get("g"):
                links.append(f"{labels.get(r.get('gl', 'listings'), labels['listings'])}: {r['g']}")
            if links:
                where = where + " · " + " · ".join(links)
            out.append(
                '<li><span class="name">%s</span>'
                '<span class="where">%s</span></li>'
                % (html.escape(name.replace("\xa0", " ")), html.escape(where.replace("\xa0", " ")))
            )
        return "\n".join(out)

    def rows(items, es_items, rename=True):
        out = []
        for i, item in enumerate(items):
            name, where = item[0], item[1]
            # each list has its own Spanish lines: channels and music do not share them
            w = es_items[i] if es else where
            if es and rename and names_es.get(str(i)):
                name = names_es[str(i)]
            out.append(
                '<li><span class="name">%s</span>'
                '<span class="where">%s</span></li>'
                % (html.escape(name.replace("\xa0", " ")), html.escape((w or "").replace("\xa0", " ")))
            )
        return "\n".join(out)

    return f"""<!doctype html>
<html lang="{t['lang']}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t['title']}</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23c8102e'/%3E%3Cpath d='M12 9l11 7-11 7z' fill='%23f4efe4'/%3E%3C/svg%3E">
<style>{CSS}</style>
<div class="wrap">
  <h1>{t['title']}</h1>
  <div class="tz" role="group" aria-label="{t['tz']}">
    <span>{t['tz']}</span>
    <button type="button" data-size="normal" aria-pressed="true">{t['tzNormal']}</button>
    <button type="button" data-size="big" aria-pressed="false">{t['tzBig']}</button>
  </div>
  <p class="sub">{t['subtitle']}</p>
  <p class="lead">{t['lead']}</p>

  <h2>{t['channels']}</h2>
  <ul class="list">
{rows(channels, ch_es)}
  </ul>

  <h2>{t['music']}</h2>
  <ul class="list">
{rows(music, music_es)}
  </ul>

  <h2>{t['board']}</h2>
  <ul class="list">
{rows(BOARD['en'], [w for _, w in BOARD['es']], rename=False)}
  </ul>

  <h2>{t['guide18']}</h2>
  <p class="warn">{html.escape(t['guide18Warn'])}</p>
  <ul class="list">
{adult_rows()}
  </ul>

  <footer>On the Box — {SITE} · {t['note']}</footer>
</div>
{SCRIPT}
</html>
"""


data = json.load(open("/tmp/ch-guide.json"))
for lang, path in (("en", "files/live-tv-guide.html"), ("es", "files/live-tv-guide-es.html")):
    open(path, "w", encoding="utf-8").write(
        render(lang, data["ch"], data["music"], data["chEs"], data["musicEs"], data.get("namesEs"),
               data.get("guide18"), data.get("guide18Es")))
    print(path, "written")
