"""Builds both printable live TV guides (English + Spanish) as one-page A4 PDFs.

Both sheets share the same masthead, rules and row rhythm; they differ only in copy.
Sections flow down the page and the music block sits in two columns so everything
still fits on a single sheet.

Run with: /tmp/pdfvenv/bin/python tools/make-live-guides.py
"""
import pymupdf

PAGE_W, PAGE_H = 595.28, 841.89
LEFT, RIGHT = 31.2, 566.9
RULE_L, RULE_R = 39.7, 555.6
RED = (0.702, 0.0706, 0.1725)
INK = (0.0784, 0.0863, 0.102)
GREY = (0.361, 0.392, 0.439)
HAIR = (0.8471, 0.8275, 0.7804)

ROW_PITCH = 12.09
ROW_TEXT_DROP = 3.6
HEAD_GAP = 20.0        # rule -> section heading baseline
HEAD_RULE = 6.7        # heading baseline -> rule under it
HEAD_TO_ROWS = 17.0    # heading baseline -> first row separator
SECTION_GAP = 20.0     # last row separator -> next heading baseline

URL = "https://kitty-tickle-transport-78g9fv.freebuff.site"

MUSIC_KEYS = ["NOW 70s / NOW 80s", "NOW 90s & 00s / NOW Rock", "Clubland TV",
              "your 80s / your ROCK", "your Xmas / your OLDIES", "GIGS", "Music & Memories"]

CONTENT = {
    "en": {
        "title": "On the Box - Live TV",
        "subtitle": "United Kingdom - where each channel lives - printed 1 December 2026",
        "sections": [
            ("Free, no subscription", 167.3, [
                ("BBC iPlayer", "BBC One, Two, Three, Four, News, CBBC, CBeebies"),
                ("ITVX", "ITV1, ITV2, ITVBe"),
                ("Channel 4 app", "Channel 4, E4, More4, Film4"),
                ("My5", "Channel 5, 5STAR, 5USA"),
                ("Freeview / Freely", "200+ channels, aerial or over Wi-Fi"),
                ("TBN UK", "Freeview 66 - Sky 582 - watch.tbn.uk"),
                ("EWTN Catholic", "Sky 586 - Freesat - ewtn.co.uk"),
                ("Daystar", "Sky 583"),
                ("Revelation", "Sky 581 - Freeview 266 (streamed)"),
                ("NBC News Now", "YouTube - not on UK TV"),
            ]),
            ("Subscription", 125.9, [
                ("Sky Stream", "from about £15/mo + add-ons, no dish"),
                ("NOW", "from about £10/mo per pass, no contract"),
                ("Virgin TV", "from about £35/mo with broadband"),
                ("EE TV", "from about £20/mo with EE broadband"),
            ]),
            ("TV guide - the broadcasters' own listings", 120.0, [
                ("BBC", "bbc.co.uk/iplayer/guide"),
                ("ITVX", "itv.com/watch/tv-guide"),
                ("Channel 4", "channel4.com/tv-guide"),
                ("Channel 5", "channel5.com/tvguide/5"),
                ("Freeview", "freeview.co.uk/tv-guide"),
                ("Sky", "sky.com/watch - guide lives in the Sky box or app"),
            ]),
            ("Channels and where to find them", 185.1, [
                ("BBC One / Two", "iPlayer (free) - Freeview - Sky - Virgin"),
                ("BBC Three / Four", "iPlayer (free) - Freeview"),
                ("ITV1 / ITV2", "ITVX (free) - Freeview - Sky - Virgin"),
                ("Channel 4 / E4", "Channel 4 app (free) - Freeview - Sky - Virgin"),
                ("Channel 5", "My5 (free) - Freeview - Sky"),
                ("Sky Atlantic / Sky Max", "Sky - NOW"),
                ("Sky Sports", "Sky - NOW - Virgin"),
                ("TNT Sports", "TNT Sports app - Sky - Virgin - EE TV"),
                ("Dave / U&Drama", "U app (free) - Freeview"),
                ("Film4", "Channel 4 app (free) - Freeview"),
                ("CBBC / CBeebies", "iPlayer (free) - Freeview 201-204"),
                ("BBC News / Sky News", "iPlayer - Freeview 231 & 233 - YouTube (free)"),
                ("Cartoon Network", "Sky 601-602 - NOW Kids - PAY"),
                ("Cartoonito / Boomerang", "Sky 603 - NOW Kids - PAY"),
                ("Nickelodeon / Nicktoons", "Sky 604-605 - NOW Kids - PAY"),
                ("POP / Tiny Pop", "Freeview 205-207 - free, streamed"),
                ("Cartoon Classics / Ketchup", "Freeview 208-210 - free, streamed"),
                ("CNBC", "Sky 505"),
                ("Local news", "ITVX - BBC iPlayer - Freeview"),
                ("Radio & podcasts", "BBC Sounds (free)"),
                ("NBC, ABC, CBS & Fox", "not live in the UK - shows later on NOW, Prime or Disney+"),
                ("NOW 70s / NOW 80s", "Sky 355 & 356, free on Sky Q"),
                ("NOW 90s & 00s / NOW Rock", "Sky 357 & 358, free on Sky Q"),
                ("Clubland TV", "Sky 354 (NOW XMAS at Christmas)"),
                ("your 80s / your ROCK", "Freeview 77 & 78"),
                ("your Xmas / your OLDIES", "Freeview 75 & 76"),
                ("GIGS", "Freeview 284, streamed"),
                ("Music & Memories", "Freeview 290, streamed"),
            ]),
        ],
        "note": ("TV licence: needed by law to watch live telly on any channel, or to use BBC iPlayer at "
                 "all; watching on demand on ITVX, Channel 4, My5 or Netflix does not need one. Channel "
                 "numbers and prices move about, so check the broadcaster's own page. Music channel names "
                 "change with the season. Legal streams only."),
        "footer": "On the Box - films, telly and live TV in the UK",
        "out": "files/live-tv-guide.pdf",
    },
    "es": {
        "title": "On the Box - TV en directo",
        "subtitle": "Reino Unido - dónde está cada canal - impreso el 1 de diciembre de 2026",
        "sections": [
            ("Gratis, sin suscripción", 167.3, [
                ("BBC iPlayer", "BBC One, Two, Three, Four, News, CBBC, CBeebies"),
                ("ITVX", "ITV1, ITV2, ITVBe"),
                ("App Channel 4", "Channel 4, E4, More4, Film4"),
                ("My5", "Channel 5, 5STAR, 5USA"),
                ("Freeview / Freely", "200+ canales, por antena o por Wi-Fi"),
                ("TBN UK", "Freeview 66 - Sky 582 - watch.tbn.uk"),
                ("EWTN Catholic", "Sky 586 - Freesat - ewtn.co.uk"),
                ("Daystar", "Sky 583"),
                ("Revelation", "Sky 581 - Freeview 266 (en streaming)"),
                ("NBC News Now", "YouTube - no está en la tele del Reino Unido"),
            ]),
            ("Suscripción", 125.9, [
                ("Sky Stream", "desde unos 15 £/mes + extras, sin parabólica"),
                ("NOW", "desde unos 10 £/mes por pase, sin permanencia"),
                ("Virgin TV", "desde unos 35 £/mes con banda ancha"),
                ("EE TV", "desde unos 20 £/mes con banda ancha de EE"),
            ]),
            ("Guía de programación - las parrillas de las propias cadenas", 120.0, [
                ("BBC", "bbc.co.uk/iplayer/guide"),
                ("ITVX", "itv.com/watch/tv-guide"),
                ("Channel 4", "channel4.com/tv-guide"),
                ("Channel 5", "channel5.com/tvguide/5"),
                ("Freeview", "freeview.co.uk/tv-guide"),
                ("Sky", "sky.com/watch - la guía está en el deco Sky o en la app"),
            ]),
            ("Canales y dónde encontrarlos", 185.1, [
                ("BBC One / Two", "iPlayer (gratis) - Freeview - Sky - Virgin"),
                ("BBC Three / Four", "iPlayer (gratis) - Freeview"),
                ("ITV1 / ITV2", "ITVX (gratis) - Freeview - Sky - Virgin"),
                ("Channel 4 / E4", "App Channel 4 (gratis) - Freeview - Sky - Virgin"),
                ("Channel 5", "My5 (gratis) - Freeview - Sky"),
                ("Sky Atlantic / Sky Max", "Sky - NOW"),
                ("Sky Sports", "Sky - NOW - Virgin"),
                ("TNT Sports", "App TNT Sports - Sky - Virgin - EE TV"),
                ("Dave / U&Drama", "App U (gratis) - Freeview"),
                ("Film4", "App de Channel 4 (gratis) - Freeview"),
                ("CBBC / CBeebies", "iPlayer (gratis) - Freeview 201-204"),
                ("BBC News / Sky News", "iPlayer - Freeview 231 y 233 - YouTube (gratis)"),
                ("Cartoon Network", "Sky 601-602 - NOW (incluye Infantil) - de pago"),
                ("Cartoonito / Boomerang", "Sky 603 - NOW Kids - de pago"),
                ("Nickelodeon / Nicktoons", "Sky 604-605 - NOW Kids - de pago"),
                ("POP / Tiny Pop", "Freeview 205-207 - gratis, en streaming"),
                ("Cartoon Classics / Ketchup", "Freeview 208-210 - gratis, en streaming"),
                ("CNBC", "Sky 505"),
                ("Noticias locales", "ITVX - BBC iPlayer - Freeview"),
                ("Radio y pódcast", "BBC Sounds (gratis)"),
                ("NBC, ABC, CBS & Fox", "no en directo en el Reino Unido - sus series llegan después a NOW, Prime o Disney+"),
                ("NOW 70s / NOW 80s", "Sky 355 y 356, en abierto en Sky Q"),
                ("NOW 90s & 00s / NOW Rock", "Sky 357 y 358, en abierto en Sky Q"),
                ("Clubland TV", "Sky 354 (NOW XMAS en Navidad)"),
                ("your 80s / your ROCK", "Freeview 77 y 78"),
                ("your Xmas / your OLDIES", "Freeview 75 y 76"),
                ("GIGS", "Freeview 284, en streaming"),
                ("Music & Memories", "Freeview 290, en streaming"),
            ]),
        ],
        "note": ("Licencia de televisión: obligatoria por ley para ver tele en directo en cualquier canal, "
                 "o para usar BBC iPlayer; ver a la carta en ITVX, Channel 4, My5 o Netflix no la necesita. "
                 "Los números de canal y los precios cambian, así que consulta la página de la cadena. "
                 "Los canales de música cambian de nombre según la temporada. Solo streaming legal."),
        "footer": "On the Box - cine, series y TV en directo en el Reino Unido",
        "out": "files/live-tv-guide-es.pdf",
    },
}


def fit(text, x, size, limit, font="helv"):
    """Shrink a cell slightly rather than let it cross the margin."""
    w = pymupdf.get_text_length(text, fontname=font, fontsize=size)
    while w > limit and size > 6.6:
        size -= 0.1
        w = pymupdf.get_text_length(text, fontname=font, fontsize=size)
    return size, w


def wrap(text, size, limit):
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if pymupdf.get_text_length(trial, fontname="helv", fontsize=size) <= limit:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def build(c):
    doc = pymupdf.open()
    page = doc.new_page(width=PAGE_W, height=PAGE_H)
    shrunk = []

    page.draw_line((RULE_L, 15.0), (RULE_R, 15.0), color=RED, width=4.54)
    page.insert_text((42.5, 50.0), c["title"], fontname="hebo", fontsize=22, color=INK)
    page.insert_text((42.5, 67.4), c["subtitle"], fontname="helv", fontsize=9, color=GREY)
    page.draw_line((RULE_L, 80.0), (RULE_R, 80.0), color=INK, width=1.7)

    y = 80.0
    for heading, val_x, rows in c["sections"]:
        head_y = y + HEAD_GAP
        page.insert_text((LEFT, head_y), heading, fontname="hebo", fontsize=11, color=INK)
        page.draw_line((RULE_L, head_y + HEAD_RULE), (RULE_R, head_y + HEAD_RULE), color=HAIR, width=0.85)
        sep = head_y + HEAD_TO_ROWS
        for key, val in rows:
            page.draw_line((28.4, sep), (val_x - 2.8, sep), color=HAIR, width=0.85)
            page.draw_line((val_x - 2.8, sep), (RIGHT, sep), color=HAIR, width=0.85)
            page.insert_text((LEFT, sep - ROW_TEXT_DROP), key, fontname="hebo", fontsize=8.2, color=INK)
            size, w = fit(val, val_x, 8.2, RIGHT - val_x - 4)
            if size < 8.2:
                shrunk.append((key, round(size, 1)))
            page.insert_text((val_x, sep - ROW_TEXT_DROP), val, fontname="helv", fontsize=size, color=INK)
            sep += ROW_PITCH
        y = sep - ROW_PITCH

    # ---- note + footer ----
    note_y = y + 12.0
    note_lines = wrap(c["note"], 8.0, RIGHT - LEFT - 10)
    for line in note_lines:
        page.insert_text((LEFT, note_y), line, fontname="helv", fontsize=8.0, color=GREY)
        note_y += 11.4
    page.insert_text((LEFT, note_y + 4.0), c["footer"], fontname="heit", fontsize=8.0, color=GREY)
    page.insert_text((LEFT, note_y + 15.0), URL, fontname="hebo", fontsize=8.4, color=INK)

    doc.save(c["out"], garbage=4, deflate=True)
    doc.close()

    chk = pymupdf.open(c["out"])
    p = chk[0]
    over = [(round(s["bbox"][2], 1), s["text"][:40]) for b in p.get_text("dict")["blocks"]
            for l in b.get("lines", []) for s in l["spans"] if s["bbox"][2] > RIGHT + 1]
    texts = p.get_text().splitlines()
    music_present = all(any(k in line for line in texts) for k in MUSIC_KEYS)
    print(f"{c['out']}: pages={chk.page_count} note_lines={len(note_lines)} "
          f"footer_y={round(note_y + 15.0, 1)} music_rows_in_channel_table={music_present} "
          f"overflow={over or 'none'} shrunk={shrunk or 'none'}")
    chk[0].get_pixmap(dpi=150).save(c["out"].replace(".pdf", "-preview.png").replace("files/", "files/"))


if __name__ == "__main__":
    for lang in ("en", "es"):
        build(CONTENT[lang])
