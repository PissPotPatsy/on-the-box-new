"""One-column A4 editions of the live TV guides, for reading on a phone.

Same channel data as the two-column print guides: this script reads the rows
straight out of the HTML guides, so the three editions can never disagree.

Run with:  /tmp/pdfview/bin/python tools/make-phone-guides.py
Writes:    files/live-tv-guide-phone.pdf, files/live-tv-guide-phone-es.pdf
"""
import html
import re

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas as pdfcanvas
from reportlab.platypus import (
    BaseDocTemplate, Frame, HRFlowable, KeepTogether, PageTemplate,
    Paragraph, Spacer, Table, TableStyle,
)

SITE = "kitty-tickle-transport-78g9fv.freebuff.site"
PRINTED = {"en": "20 December 2026", "es": "20 de diciembre de 2026"}
TITLES = {"en": "On the Box — Live TV", "es": "On the Box — TV en directo"}
SUBS = {
    "en": f"United Kingdom — every channel on the live TV list, checked {PRINTED['en']}",
    "es": ("Reino Unido — todos los canales de la lista de TV en directo, "
           f"comprobados el {PRINTED['es']}"),
}
LEADS = {
    "en": (f"Where to watch films and telly: {SITE} · one column, for reading on a phone<br/>"
           "Vizio: the set has no browser, so open this guide in Chrome and cast it to the TV.<br/>"
           "Android TV and Google TV: no browser either, so get one from the Google Play "
           "Store, then open this guide."),
    "es": (f"Dónde ver cine y series: {SITE} · una columna, para leer en el móvil<br/>"
           "Vizio: la tele no tiene navegador, así que abre esta guía en Chrome y envíala a la tele.<br/>"
           "Android TV y Google TV: tampoco traen navegador, así que instala uno desde "
           "Google Play Store y abre esta guía."),
}
NOTES = {
    "en": "Channel numbers change; check the site for the current list.",
    "es": "Los números de canal cambian; consulta la web para la lista actual.",
}

RED = colors.HexColor("#b3122c")
INK = colors.HexColor("#14161a")
GREY = colors.HexColor("#5c646f")
HAIR = colors.HexColor("#d8d3c6")

TITLE = ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=19, leading=23,
                       textColor=INK, spaceAfter=4)
SUB = ParagraphStyle("sub", fontName="Helvetica", fontSize=9.5, leading=13,
                     textColor=GREY, spaceAfter=2)
LEAD = ParagraphStyle("lead", fontName="Helvetica", fontSize=9.5, leading=13,
                      textColor=GREY)
H2 = ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=13.5, leading=17,
                    textColor=INK, spaceBefore=10, spaceAfter=4)
NAME = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=10.5, leading=13,
                      textColor=INK)
WHERE = ParagraphStyle("where", fontName="Helvetica", fontSize=9.5, leading=12.2,
                       textColor=GREY, spaceBefore=1)
NOTE = ParagraphStyle("note", fontName="Helvetica", fontSize=9.5, leading=11.5,
                      textColor=GREY)
WARN = ParagraphStyle("warn", fontName="Helvetica", fontSize=9, leading=12,
                     textColor=INK, backColor=colors.HexColor("#fdf0f2"),
                     borderColor=RED, borderWidth=0.6, borderPadding=5,
                     spaceBefore=2, spaceAfter=5)


def rows_from(html_path):
    """[(heading, [(name, where), ...], warning), ...] in page order."""
    src = open(html_path, encoding="utf-8").read()
    body = src.split('<div class="wrap">', 1)[1]
    out = []
    for block in re.finditer(
            r'<h2>(.*?)</h2>(?:\s*<p class="warn">(.*?)</p>)?\s*<ul class="list">(.*?)</ul>',
            body, re.S):
        heading = html.unescape(re.sub(r"<[^>]+>", "", block.group(1))).strip()
        warn = html.unescape(re.sub(r"<[^>]+>", "", block.group(2) or "")).strip()
        items = [(html.unescape(n), html.unescape(w)) for n, w in
                 re.findall(r'<span class="name">(.*?)</span><span class="where">(.*?)</span>',
                            block.group(3), re.S)]
        out.append((heading, items, warn))
    return out


class Numbered(pdfcanvas.Canvas):
    """Writes “page 3 of 8” once the whole document has been laid out."""

    foot = {"en": "On the Box — %s", "es": "On the Box — %s"}
    words = {"en": "page %d of %d", "es": "página %d de %d"}

    def __init__(self, *args, lang="en", **kwargs):
        self.lang = lang
        super().__init__(*args, **kwargs)
        self._saved = []

    def showPage(self):
        self._saved.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        total = len(self._saved)
        for state in self._saved:
            self.__dict__.update(state)
            self.setFont("Helvetica", 7.5)
            self.setFillColor(GREY)
            self.drawString(14 * mm, 9 * mm, self.foot[self.lang] % SITE)
            self.drawRightString(A4[0] - 14 * mm, 9 * mm, self.words[self.lang] % (self._pageNumber, total))
            super().showPage()
        super().save()


def build(lang, source, target):
    doc = BaseDocTemplate(
        target, pagesize=A4, lang="es" if lang == "es" else "en-GB",
        title=TITLES[lang], author="On the Box", subject=SUBS[lang],
        leftMargin=12 * mm, rightMargin=12 * mm,
        topMargin=12 * mm, bottomMargin=14 * mm,
    )
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="main",
                  leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    doc.addPageTemplates([PageTemplate(id="page", frames=[frame])])

    width = doc.width
    story = [
        HRFlowable(width="100%", thickness=3, color=RED, spaceAfter=8),
        Paragraph(TITLES[lang], TITLE),
        Paragraph(SUBS[lang], SUB),
        Paragraph(LEADS[lang], LEAD),
    ]

    for heading, items, warn in rows_from(source):
        story.append(Paragraph(html.escape(heading), H2))
        story.append(HRFlowable(width="100%", thickness=1.6, color=RED, spaceAfter=3))
        if warn:
            story.append(Paragraph(html.escape(warn), WARN))
        for name, where in items:
            cell = [Paragraph(html.escape(name), NAME), Paragraph(html.escape(where or "—"), WHERE)]
            table = Table([[cell]], colWidths=[width])
            table.setStyle(TableStyle([
                ("LINEBELOW", (0, 0), (-1, -1), 0.4, HAIR),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 3),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]))
            story.append(KeepTogether([table]))

    # the note travels as one block and follows the last row closely, so a longer
    # list cannot strand it alone on a page of its own
    story.append(KeepTogether([
        Spacer(1, 1),
        HRFlowable(width="100%", thickness=0.6, color=HAIR, spaceAfter=2),
        Paragraph(html.escape(NOTES[lang]), NOTE),
    ]))

    def make_canvas(*args, **kwargs):
        # the document's own lang= would otherwise reach the canvas twice
        kwargs.pop("lang", None)
        return Numbered(*args, lang=lang, **kwargs)

    doc.build(story, canvasmaker=make_canvas)
    print(target, "written")


build("en", "files/live-tv-guide.html", "files/live-tv-guide-phone.pdf")
build("es", "files/live-tv-guide-es.html", "files/live-tv-guide-phone-es.pdf")
