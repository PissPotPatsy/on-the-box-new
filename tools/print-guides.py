"""Prints the guides to PDF. Run after "npm run build", then build again so the zip has them.

    pip install playwright && playwright install chromium
    npm run build && python3 tools/print-guides.py && npm run build
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site/public/guides"
A4 = dict(format="A4", margin=dict(top="14mm", bottom="14mm", left="12mm", right="12mm"))
PHONE = dict(width="100mm", height="200mm", margin=dict(top="7mm", bottom="7mm", left="6mm", right="6mm"))

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    for end in ("", "-es"):
        for source, target, paper in (
            (OUT / f"live-tv-guide{end}.html", f"live-tv-guide{end}.pdf", A4),
            (OUT / f"live-tv-guide{end}.html", f"live-tv-guide-phone{end}.pdf", PHONE),
            (OUT / f"free-to-watch{end}.html", f"free-to-watch{end}.pdf", A4),
            (ROOT / f"build/adult-tv-guide{end}.html", f"adult-tv-guide{end}.pdf", A4),
        ):
            page.goto(source.as_uri())
            page.pdf(path=str(OUT / target), print_background=True, **paper)
            print(target)
    browser.close()
