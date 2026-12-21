"""Builds the printable live TV guides (English + Spanish) straight from the
channel list the site itself uses, so the sheet can never drift from the page.

Run with: /tmp/pdfvenv/bin/python tools/make-live-guides-full.py
Writes:   files/live-tv-guide.pdf, files/live-tv-guide-es.pdf
          files/live-tv-guide-preview.png, files/live-tv-guide-es-preview.png
"""
import glob
import json
import os

import pymupdf

SITE = "kitty-tickle-transport-78g9fv.freebuff.site"
PRINTED = {"en": "20 December 2026", "es": "20 de diciembre de 2026"}

# The board games group from the site. Not a channel and not live telly, so it
# closes the sheet as its own short section.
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

PAGE_W, PAGE_H = 595.28, 841.89          # A4 portrait
MARGIN_L, MARGIN_R = 34.0, 34.0
TOP, BOTTOM = 42.0, 40.0
NAME_X = MARGIN_L
WHERE_X = MARGIN_L + 132.0
NAME_W = 126.0
WHERE_W = PAGE_W - MARGIN_R - WHERE_X

RED = (0.702, 0.0706, 0.1725)
INK = (0.0784, 0.0863, 0.102)
GREY = (0.361, 0.392, 0.439)

# The sheet also carries the four board games rows now; a slightly tighter row
# rhythm keeps both languages on the same number of pages.
ROW = 10.35
HEAD_GAP = 15.0
HEAD_TO_ROWS = 11.5


def find_fonts():
    """A Unicode font, so em dashes, curly apostrophes and accents all print."""
    roots = []
    try:
        import matplotlib
        roots.append(os.path.join(os.path.dirname(matplotlib.__file__),
                                  "mpl-data", "fonts", "ttf"))
    except Exception:
        pass
    roots += ["/usr/share/fonts/truetype/dejavu", "/usr/share/fonts", "/usr/local/share/fonts",
              "/tmp/fonts",
              "/tmp/sysroot/usr/share/fonts/truetype/dejavu"]
    for root in roots:
        body = os.path.join(root, "DejaVuSans.ttf")
        bold = os.path.join(root, "DejaVuSans-Bold.ttf")
        if os.path.exists(body) and os.path.exists(bold):
            return body, bold
    for name in ("DejaVuSans.ttf", "LiberationSans-Regular.ttf"):
        hits = glob.glob(f"/usr/**/{name}", recursive=True) + glob.glob(f"/opt/**/{name}", recursive=True)
        if hits:
            return hits[0], hits[0]
    raise SystemExit("no Unicode font found")


BODY, BOLD = find_fonts()
FBODY, FBOLD = pymupdf.Font(fontfile=BODY), pymupdf.Font(fontfile=BOLD)


def width(text, size, bold=False):
    return (FBOLD if bold else FBODY).text_length(text, size)


def tidy(s):
    return (s or "").replace("\xa0", " ").strip()


def fit(text, size, avail, bold=False):
    """Shrink to fit, then truncate with a real ellipsis if it still will not."""
    s = size
    while s > 5.6 and width(text, s, bold) > avail:
        s -= 0.15
    if width(text, s, bold) <= avail:
        return text, s
    cut = text
    while cut and width(cut + "…", s, bold) > avail:
        cut = cut[:-1]
    return (cut.rstrip() + "…"), s


def build(lang, channels, music, channels_es, music_es, out_pdf, out_png, names_es=None,
          guide18=None, guide18_es=None):
    names_es = names_es or {}
    guide18 = guide18 or []
    guide18_es = guide18_es or []
    en = lang == "en"
    title = "On the Box — Live TV" if en else "On the Box — TV en directo"
    subtitle = ("United Kingdom — every channel on the live TV list, checked "
                f"{PRINTED[lang]}") if en else (
                "Reino Unido — todos los canales de la lista de TV en directo, "
                f"comprobados el {PRINTED[lang]}")
    chan_head = "Channels and where to find them" if en else "Canales y dónde encontrarlos"
    music_head = "Music channels" if en else "Canales de música"
    board_head = "Board games: watch and play" if en else "Juegos de mesa: ver y jugar"
    guide18_head = "TV guide: 18+ adult channels" if en else "Guía de TV: canales para adultos 18+"
    guide18_warn = ("18+ only: adult channels. Sky hides adult channels in its parental settings; "
                    "on Freeview and Freely the parental control on your box or TV is the lock. "
                    "Live TV still needs a TV licence.") if en else (
                    "Solo para mayores de 18: canales para adultos. Sky esconde los canales para "
                    "adultos en su control parental; en Freeview y Freely, la protección parental "
                    "de tu aparato o tele es la que bloquea. La tele en directo sigue necesitando "
                    "licencia de TV.")
    link_labels = ({"open": "Site", "openSky": "Sky", "listings": "Listings"} if en
                   else {"open": "Web", "openSky": "Sky", "listings": "Programación"})
    lead = (f"Where to watch films and telly: {SITE}" if en
            else f"Dónde ver cine y series: {SITE}")
    vizio = ("Vizio: the set has no browser, so open this guide in Chrome and cast it to the TV."
             if en else
             "Vizio: la tele no tiene navegador, así que abre esta guía en Chrome y envíala a la tele.")
    android = ("Android TV and Google TV: no browser either - get one from the Google Play "
               "Store, then open this guide."
               if en else
               "Android TV y Google TV: tampoco traen navegador, así que instala uno desde "
               "Google Play Store y abre esta guía.")
    page_word = "page" if en else "página"

    doc = pymupdf.open()
    state = {"page": None, "y": 0}

    def new_page(first=False):
        page = doc.new_page(width=PAGE_W, height=PAGE_H)
        page.insert_font(fontname="otb", fontfile=BODY)
        page.insert_font(fontname="otbb", fontfile=BOLD)
        if first:
            page.draw_rect(pymupdf.Rect(0, 0, PAGE_W, 5), color=None, fill=RED)
            page.insert_text((MARGIN_L, 40), title, fontname="otbb", fontsize=21, color=INK)
            size = 9.2
            while size > 6.6 and width(subtitle, size) > PAGE_W - MARGIN_L - MARGIN_R:
                size -= 0.2
            page.insert_text((MARGIN_L, 58), subtitle, fontname="otb", fontsize=size, color=GREY)
            page.insert_text((MARGIN_L, 76), lead, fontname="otb", fontsize=7.8, color=GREY)
            page.draw_line(pymupdf.Point(MARGIN_L, 86), pymupdf.Point(PAGE_W - MARGIN_R, 86),
                           color=RED, width=1.2)
            note_y = 99
            for note in (vizio, android):
                note_size = 7.8
                while note_size > 6.4 and width(note, note_size) > PAGE_W - MARGIN_L - MARGIN_R:
                    note_size -= 0.1
                page.insert_text((MARGIN_L, note_y), note, fontname="otb", fontsize=note_size, color=INK)
                note_y += 11
            state["y"] = note_y - 5
        else:
            state["y"] = TOP + 8
        state["page"] = page
        return page

    def heading(text):
        state["y"] += HEAD_GAP if state["y"] > TOP + 10 else 0
        if state["y"] > PAGE_H - BOTTOM - 46:
            new_page()
        page = state["page"]
        page.insert_text((MARGIN_L, state["y"]), text, fontname="otbb", fontsize=12, color=INK)
        page.draw_line(pymupdf.Point(MARGIN_L, state["y"] + 5),
                       pymupdf.Point(PAGE_W - MARGIN_R, state["y"] + 5), color=RED, width=0.9)
        state["y"] += HEAD_TO_ROWS

    def note(text):
        size = 7.8
        lines = wrap(text, size, PAGE_W - MARGIN_L - MARGIN_R - 16)
        height = len(lines) * 10.5 + 12
        if state["y"] + height > PAGE_H - BOTTOM:
            new_page()
        page = state["page"]
        y = state["y"]
        page.draw_rect(pymupdf.Rect(MARGIN_L, y - 2, PAGE_W - MARGIN_R, y + height - 4),
                       color=RED, fill=(0.985, 0.925, 0.935), width=0.6)
        for k, line in enumerate(lines):
            page.insert_text((MARGIN_L + 8, y + 8 + k * 10.5), line,
                             fontname="otb", fontsize=size, color=INK)
        state["y"] = y + height + 4

    def wrap(text, size, avail, max_lines=4):
        """Greedy word wrap, so no sentence is ever cut off."""
        words = text.split()
        lines, cur = [], ""
        for i, word in enumerate(words):
            trial = word if not cur else cur + " " + word
            if width(trial, size) <= avail or not cur:
                cur = trial
            else:
                lines.append(cur)
                cur = word
                if len(lines) == max_lines - 1:
                    cur = " ".join(words[i:])
                    break
        if cur:
            lines.append(cur)
        return lines[:max_lines]

    def row(name, where):
        label = tidy(name)
        text = tidy(where)
        name_own_line = width(label, 6.9, True) > NAME_W
        x = NAME_X if name_own_line else WHERE_X
        avail = PAGE_W - MARGIN_R - x

        size = 7.2
        longest = max((width(w, size) for w in text.split()), default=0)
        while size > 6.2 and longest > avail:
            size -= 0.15
            longest = max((width(w, size) for w in text.split()), default=0)
        lines = wrap(text, size, avail)

        height = ROW + 8.4 * (len(lines) - 1) + (9.2 if name_own_line else 0)
        if state["y"] + height > PAGE_H - BOTTOM:
            new_page()
        page = state["page"]
        y = state["y"]

        if name_own_line:
            n, ns = fit(label, 7.8, PAGE_W - MARGIN_L - MARGIN_R, bold=True)
            page.insert_text((NAME_X, y), n, fontname="otbb", fontsize=ns, color=INK)
            text_y = y + 9.2
        else:
            n, ns = fit(label, 8.0, NAME_W, bold=True)
            page.insert_text((NAME_X, y), n, fontname="otbb", fontsize=ns, color=INK)
            text_y = y

        for k, line in enumerate(lines):
            seg, seg_size = fit(line, size, avail)
            page.insert_text((x, text_y + k * 8.4), seg, fontname="otb",
                             fontsize=seg_size, color=GREY)
        state["y"] = y + height

    new_page(first=True)
    heading(chan_head)
    for i, c in enumerate(channels):
        name = c[0] if en or not names_es.get(str(i)) else names_es[str(i)]
        row(name, c[1] if en else channels_es[i])

    heading(music_head)
    for i, m in enumerate(music):
        row(m[0], m[1] if en else music_es[i])

    heading(board_head)
    for name, where in BOARD[lang]:
        row(name, where)

    heading(guide18_head)
    note(guide18_warn)
    for i, r in enumerate(guide18):
        er = guide18_es[i] if i < len(guide18_es) else {}
        name = (er.get("n") or r["n"]) if not en else r["n"]
        where = (er.get("s") or r["s"]) if not en else r["s"]
        links = []
        if r.get("w"):
            links.append(f"{link_labels.get(r.get('wl', 'open'), link_labels['open'])}: {r['w']}")
        if r.get("g"):
            links.append(f"{link_labels.get(r.get('gl', 'listings'), link_labels['listings'])}: {r['g']}")
        if links:
            where = where + " · " + " · ".join(links)
        row(name, where)

    total = len(doc)
    for n, page in enumerate(doc, start=1):
        page.insert_text((MARGIN_L, PAGE_H - 18), f"On the Box — {SITE}",
                         fontname="otb", fontsize=6.8, color=GREY)
        label = f"{page_word} {n} / {total}"
        page.insert_text((PAGE_W - MARGIN_R - width(label, 6.8), PAGE_H - 18), label,
                         fontname="otb", fontsize=6.8, color=GREY)

    doc.subset_fonts()
    doc.save(out_pdf, garbage=4, deflate=True)
    doc[0].get_pixmap(dpi=110).save(out_png)
    print(f"{out_pdf}: {total} pages, {len(channels)} channels + {len(music)} music")
    doc.close()


data = json.load(open("/tmp/ch-guide.json"))
build("en", data["ch"], data["music"], data["chEs"], data["musicEs"],
      "files/live-tv-guide.pdf", "files/live-tv-guide-preview.png", data.get("namesEs"),
      data.get("guide18"), data.get("guide18Es"))
build("es", data["ch"], data["music"], data["chEs"], data["musicEs"],
      "files/live-tv-guide-es.pdf", "files/live-tv-guide-es-preview.png", data.get("namesEs"),
      data.get("guide18"), data.get("guide18Es"))
