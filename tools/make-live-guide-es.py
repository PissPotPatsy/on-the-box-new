"""Builds the Spanish one-page printable live TV guide (files/live-tv-guide-es.pdf).

Geometry mirrors the English sheet (files/live-tv-guide.pdf) exactly: same A4 page,
same rules, same row pitch, same four tables. Only the copy changes, and any cell
that would run past the right margin is shrunk a touch rather than clipped.

Run with: /tmp/pdfvenv/bin/python tools/make-live-guide-es.py
"""
import pymupdf

PAGE_W, PAGE_H = 595.28, 841.89
LEFT, RIGHT = 31.2, 566.9          # text margins
RULE_L, RULE_R = 39.7, 555.6       # section-rule insets
RED = (0.702, 0.0706, 0.1725)
INK = (0.0784, 0.0863, 0.102)
GREY = (0.361, 0.392, 0.439)
HAIR = (0.8471, 0.8275, 0.7804)

ROW_PITCH = 12.05
ROW_TEXT_DROP = 3.6               # baseline sits this far above the separator

TITLE = "On the Box - TV en directo"
SUBTITLE = "Reino Unido - dónde está cada canal - impreso el 1 de diciembre de 2026"
URL = "https://kitty-tickle-transport-78g9fv.freebuff.site"

# (heading, heading baseline, first separator y, key column x, value column x, separator x, rows)
SECTIONS = [
    ("Gratis, sin suscripción", 129.4, 152.4, 31.2, 167.3, 164.5, [
        ("BBC iPlayer", "BBC One, Two, Three, Four, News, CBBC, CBeebies"),
        ("ITVX", "ITV1, ITV2, ITVBe"),
        ("App de Channel 4", "Channel 4, E4, More4, Film4"),
        ("My5", "Channel 5, 5STAR, 5USA"),
        ("Freeview / Freely", "Más de 200 canales, por antena o por Wi-Fi"),
        ("TBN UK", "Freeview 66 - Sky 582 - watch.tbn.uk"),
        ("EWTN Catholic", "Sky 586 - Freesat - ewtn.co.uk"),
        ("Daystar", "Sky 583"),
        ("Revelation", "Sky 581 - Freeview 266 (en streaming)"),
        ("NBC News Now", "YouTube - no está en la tele del Reino Unido"),
    ]),
    ("Suscripción", 279.7, 302.6, 31.2, 125.9, 123.0, [
        ("Sky Stream", "desde unos 15 £/mes + extras, sin parabólica"),
        ("NOW", "desde unos 10 £/mes por pase, sin permanencia"),
        ("Virgin TV", "desde unos 35 £/mes con banda ancha"),
        ("EE TV", "desde unos 20 £/mes con banda ancha de EE"),
    ]),
    ("Guía de programación - las parrillas de las propias cadenas", 357.6, 380.6, 31.2, 120.0, 117.1, [
        ("BBC", "bbc.co.uk/iplayer/guide"),
        ("ITVX", "itv.com/watch/tv-guide"),
        ("Channel 4", "channel4.com/tv-guide"),
        ("Channel 5", "channel5.com/tvguide/5"),
        ("Freeview", "freeview.co.uk/tv-guide"),
        ("Sky", "sky.com/watch - la guía está en el deco Sky o en la app"),
    ]),
    ("Canales y dónde encontrarlos", 459.7, 482.6, 31.2, 185.1, 182.2, [
        ("BBC One / Two", "iPlayer (gratis) - Freeview - Sky - Virgin"),
        ("BBC Three / Four", "iPlayer (gratis) - Freeview"),
        ("ITV1 / ITV2", "ITVX (gratis) - Freeview - Sky - Virgin"),
        ("Channel 4 / E4", "App de Channel 4 (gratis) - Freeview - Sky - Virgin"),
        ("Channel 5", "My5 (gratis) - Freeview - Sky"),
        ("Sky Atlantic / Sky Max", "Sky - NOW"),
        ("Sky Sports", "Sky - NOW - Virgin"),
        ("TNT Sports", "App TNT Sports - Sky - Virgin - EE TV"),
        ("Dave / U&Drama", "App U (gratis) - Freeview"),
        ("Film4", "App de Channel 4 (gratis) - Freeview"),
        ("CBBC / CBeebies", "iPlayer (gratis) - Freeview 201-204"),
        ("BBC News / Sky News", "iPlayer - Freeview 231 y 233 - YouTube (gratis)"),
        ("Cartoon Network", "Sky 601-602 - NOW Kids - de pago"),
        ("Cartoonito / Boomerang", "Sky 603 - NOW Kids - de pago"),
        ("Nickelodeon / Nicktoons", "Sky 604-605 - NOW Kids - de pago"),
        ("POP / Tiny Pop", "Freeview 205-207 - gratis, en streaming"),
        ("Cartoon Classics / Ketchup", "Freeview 208-210 - gratis, en streaming"),
        ("CNBC", "Sky 505"),
        ("Local news", "ITVX - BBC iPlayer - Freeview"),
        ("Radio & podcasts", "BBC Sounds (gratis)"),
        ("NBC, ABC, CBS & Fox", "no se emiten en directo en el Reino Unido - sus programas llegan después a NOW, Prime o Disney+"),
    ]),
]

NOTE = ("Licencia de televisión: es obligatoria por ley para ver tele en directo en cualquier "
        "canal, o para usar BBC iPlayer. Ver contenido a la carta en ITVX, Channel 4, My5, "
        "Netflix y los demás no la necesita. Los números de canal y los precios de los paquetes "
        "cambian - consulta la página de la cadena antes de contratar. Solo streaming legal.")

doc = pymupdf.open()
page = doc.new_page(width=PAGE_W, height=PAGE_H)

# ---- masthead ----
page.draw_line((RULE_L, 36.9), (RULE_R, 36.9), color=RED, width=4.54)
page.insert_text((42.5, 71.8), TITLE, fontname="hebo", fontsize=22, color=INK)
page.insert_text((42.5, 89.2), SUBTITLE, fontname="helv", fontsize=9, color=GREY)
page.draw_line((RULE_L, 102.0), (RULE_R, 102.0), color=INK, width=1.7)

overflow = []

def fit(text, x, size, limit):
    """Shrink slightly if a cell would cross the right margin."""
    w = pymupdf.get_text_length(text, fontname="helv", fontsize=size)
    while w > limit and size > 6.8:
        size -= 0.1
        w = pymupdf.get_text_length(text, fontname="helv", fontsize=size)
    return size, w

for heading, head_y, first_sep, key_x, val_x, sep_x, rows in SECTIONS:
    page.insert_text((key_x, head_y), heading, fontname="hebo", fontsize=11, color=INK)
    page.draw_line((RULE_L, head_y + 6.7), (RULE_R, head_y + 6.7), color=HAIR, width=0.85)
    y = first_sep
    for key, val in rows:
        page.draw_line((28.4, y), (sep_x, y), color=HAIR, width=0.85)
        page.draw_line((sep_x, y), (RIGHT, y), color=HAIR, width=0.85)
        base = y - ROW_TEXT_DROP
        page.insert_text((key_x, base), key, fontname="hebo", fontsize=8.2, color=INK)
        size, width = fit(val, val_x, 8.2, RIGHT - val_x - 4)
        if size < 8.2:
            overflow.append((key, round(width, 1), round(RIGHT - val_x - 4, 1), round(size, 1)))
        page.insert_text((val_x, base), val, fontname="helv", fontsize=size, color=INK)
        y += ROW_PITCH

# ---- note, wrapped to the text width ----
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

note_y = 740.7
for line in wrap(NOTE, 8.0, RIGHT - LEFT - 10):
    page.insert_text((LEFT, note_y), line, fontname="helv", fontsize=8.0, color=GREY)
    note_y += 12.45

footer = f"On the Box - cine, series y TV en directo en el Reino Unido - {URL}"
page.insert_text((LEFT, note_y + 5.1), footer, fontname="heit", fontsize=8.0, color=GREY)

doc.save("files/live-tv-guide-es.pdf", garbage=4, deflate=True)
print("saved files/live-tv-guide-es.pdf")
print("note lines:", note_y - 740.7, "/12.45 =", round((note_y - 740.7) / 12.45))
print("shrunk cells:", overflow if overflow else "none")
