"""Builds the printable 18+ adult TV guide PDFs (English + Spanish) from the
same GUIDE18 rows the site uses.

Run with: python3 tools/make-guide18-pdf.py
Writes:   files/adult-tv-guide.pdf, files/adult-tv-guide-es.pdf
          files/adult-tv-guide-preview.png, files/adult-tv-guide-es-preview.png
"""
import glob
import json
import os

import pymupdf

SITE = "kitty-tickle-transport-78g9fv.freebuff.site"
PRINTED = {"en": "18 December 2026", "es": "18 de diciembre de 2026"}

PAGE_W, PAGE_H = 595.28, 841.89
MARGIN = 42.0
TOP, BOTTOM = 42.0, 40.0

RED = (0.702, 0.0706, 0.1725)
INK = (0.0784, 0.0863, 0.102)
GREY = (0.361, 0.392, 0.439)
CARD = (0.975, 0.972, 0.962)
HAIR = (0.84, 0.82, 0.76)


def find_fonts():
    """A Unicode font, so accents, curly quotes and dashes all print."""
    roots = []
    try:
        import matplotlib
        roots.append(os.path.join(os.path.dirname(matplotlib.__file__),
                                  "mpl-data", "fonts", "ttf"))
    except Exception:
        pass
    roots += ["/usr/share/fonts/truetype/dejavu", "/usr/share/fonts",
              "/usr/local/share/fonts", "/tmp/fonts",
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


def wrap(text, size, avail, bold=False):
    words = text.split()
    lines, cur = [], ""
    for word in words:
        trial = word if not cur else cur + " " + word
        if width(trial, size, bold) <= avail or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def build(lang, rows, rows_es, out_pdf, out_png):
    en = lang == "en"
    title = "On the Box — 18+ adult TV guide" if en else "On the Box — Guía de TV para adultos 18+"
    subtitle = ("United Kingdom — adult channels on Sky, Freeview and Freely, checked "
                f"{PRINTED[lang]}") if en else (
                "Reino Unido — canales para adultos de Sky, Freeview y Freely, comprobados el "
                f"{PRINTED[lang]}")
    lead = (f"Where to watch films and telly: {SITE}" if en
            else f"Dónde ver cine y series: {SITE}")
    intro = ("The adult channels on Sky, Freeview and Freely, with their numbers and links "
             "to their sites and listings. These channels show explicit material and are "
             "for adults only.") if en else (
             "Los canales para adultos de Sky, Freeview y Freely, con sus números y enlaces "
             "a sus webs y su programación. Son canales para adultos y emiten contenido "
             "explícito.")
    warn = ("18+ only: adult channels. Sky hides adult channels in its parental settings; "
            "on Freeview and Freely the parental control on your box or TV is the lock. "
            "Live TV still needs a TV licence.") if en else (
            "Solo para mayores de 18: canales para adultos. Sky esconde los canales para "
            "adultos en su control parental; en Freeview y Freely, la protección parental "
            "de tu aparato o tele es la que bloquea. La tele en directo sigue necesitando "
            "licencia de TV.")
    labels = ({"open": "Site", "openSky": "Sky", "listings": "Listings"} if en
              else {"open": "Web", "openSky": "Sky", "listings": "Programación"})
    page_word = "page" if en else "página"

    doc = pymupdf.open()
    state = {"page": None, "y": 0}

    def new_page(first=False):
        page = doc.new_page(width=PAGE_W, height=PAGE_H)
        page.insert_font(fontname="otb", fontfile=BODY)
        page.insert_font(fontname="otbb", fontfile=BOLD)
        if first:
            page.draw_rect(pymupdf.Rect(0, 0, PAGE_W, 5), color=None, fill=RED)
            page.insert_text((MARGIN, 40), title, fontname="otbb", fontsize=20, color=INK)
            size = 9.2
            while size > 6.8 and width(subtitle, size) > PAGE_W - 2 * MARGIN:
                size -= 0.2
            page.insert_text((MARGIN, 58), subtitle, fontname="otb", fontsize=size, color=GREY)
            page.insert_text((MARGIN, 76), lead, fontname="otb", fontsize=7.8, color=GREY)
            page.draw_line(pymupdf.Point(MARGIN, 86), pymupdf.Point(PAGE_W - MARGIN, 86),
                           color=RED, width=1.2)

            # 18+ warning box
            warn_lines = wrap(warn, 8.4, PAGE_W - 2 * MARGIN - 20)
            box_h = 16 + len(warn_lines) * 10.8
            y0 = 98
            page.draw_rect(pymupdf.Rect(MARGIN, y0, PAGE_W - MARGIN, y0 + box_h),
                           color=RED, fill=(0.985, 0.925, 0.935), width=0.8)
            for k, line in enumerate(warn_lines):
                page.insert_text((MARGIN + 10, y0 + 15 + k * 10.8), line,
                                 fontname="otb", fontsize=8.4, color=INK)
            y = y0 + box_h + 18

            intro_lines = wrap(intro, 8.8, PAGE_W - 2 * MARGIN)
            for k, line in enumerate(intro_lines):
                page.insert_text((MARGIN, y + k * 11.5), line, fontname="otb",
                                 fontsize=8.8, color=GREY)
            state["y"] = y + len(intro_lines) * 11.5 + 14
        else:
            state["y"] = TOP + 8
        state["page"] = page
        return page

    def row(r, es):
        name = (es.get("n") or r["n"]) if not en else r["n"]
        detail = (es.get("s") or r["s"]) if not en else r["s"]
        links = []
        if r.get("w"):
            links.append(f"{labels.get(r.get('wl', 'open'), labels['open'])}: {r['w']}")
        if r.get("g"):
            links.append(f"{labels.get(r.get('gl', 'listings'), labels['listings'])}: {r['g']}")
        link_text = " · ".join(links)

        avail = PAGE_W - 2 * MARGIN - 24
        name_lines = wrap(name, 11.5, avail, bold=True)
        detail_lines = wrap(detail, 9.2, avail)
        link_lines = wrap(link_text, 8.2, avail)
        height = 16 + len(name_lines) * 14.5 + len(detail_lines) * 12.2 + len(link_lines) * 10.8 + 8
        if state["y"] + height > PAGE_H - BOTTOM:
            new_page()
        page = state["page"]
        y0 = state["y"]
        page.draw_rect(pymupdf.Rect(MARGIN, y0, PAGE_W - MARGIN, y0 + height),
                       color=HAIR, fill=CARD, width=0.6)
        y = y0 + 17
        for line in name_lines:
            page.insert_text((MARGIN + 12, y), line, fontname="otbb", fontsize=11.5, color=INK)
            y += 14.5
        for line in detail_lines:
            page.insert_text((MARGIN + 12, y), line, fontname="otb", fontsize=9.2, color=GREY)
            y += 12.2
        for line in link_lines:
            page.insert_text((MARGIN + 12, y), line, fontname="otb", fontsize=8.2, color=RED)
            y += 10.8
        state["y"] = y0 + height + 10

    new_page(first=True)
    for i, r in enumerate(rows):
        es = rows_es[i] if i < len(rows_es) else {}
        row(r, es)

    total = len(doc)
    for n, page in enumerate(doc, start=1):
        page.insert_text((MARGIN, PAGE_H - 18), f"On the Box — {SITE}",
                         fontname="otb", fontsize=6.8, color=GREY)
        label = f"{page_word} {n} / {total}"
        page.insert_text((PAGE_W - MARGIN - width(label, 6.8), PAGE_H - 18), label,
                         fontname="otb", fontsize=6.8, color=GREY)

    doc.subset_fonts()
    doc.save(out_pdf, garbage=4, deflate=True)
    doc[0].get_pixmap(dpi=110).save(out_png)
    print(f"{out_pdf}: {total} page(s), {len(rows)} adult channels")
    doc.close()


data = json.load(open("/tmp/ch-guide.json"))
build("en", data["guide18"], data["guide18Es"],
      "files/adult-tv-guide.pdf", "files/adult-tv-guide-preview.png")
build("es", data["guide18"], data["guide18Es"],
      "files/adult-tv-guide-es.pdf", "files/adult-tv-guide-es-preview.png")
