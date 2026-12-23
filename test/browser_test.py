"""Uses the built site the way a person would. Needs: pip install playwright && playwright install chromium

    npm run build && python3 test/browser_test.py                 Chrome (Android phones)
    python3 test/browser_test.py --browser webkit                 Safari (iPhones); firefox works too
    python3 test/browser_test.py --axe path/to/axe.min.js         accessibility checks as well
"""
import argparse, functools, http.server, sys, threading, time
from pathlib import Path
from playwright.sync_api import sync_playwright

PUB = Path(__file__).resolve().parent.parent / "site/public"
args = argparse.ArgumentParser(); args.add_argument("--browser", default="chromium", choices=["chromium", "webkit", "firefox"]); args.add_argument("--axe")
args = args.parse_args()
AXE = Path(args.axe).read_text() if args.axe else None
MOBILE = {} if args.browser == "firefox" else {"is_mobile": True}       # Playwright's Firefox has no phone mode
class Quiet(http.server.SimpleHTTPRequestHandler):
    slow = 0
    def log_message(self, *a): pass
    def do_GET(self):
        time.sleep(Quiet.slow); super().do_GET()
    def end_headers(self):
        self.send_header("cache-control", "no-cache"); super().end_headers()      # as site/worker.js does
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(PUB)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{srv.server_port}/"
fails, n = [], 0

def ok(name, cond, extra=""):
    global n
    n += 1
    print(("ok   " if cond else "FAIL ") + name + (f"  {extra}" if extra != "" else ""))
    if not cond: fails.append(name)

with sync_playwright() as p:
    b = getattr(p, args.browser).launch()
    errors = []
    def open_page(w, h, **k):
        c = b.new_context(viewport={"width": w, "height": h}, accept_downloads=True, **k)
        g = c.new_page()
        g.on("pageerror", lambda e: errors.append(str(e)))
        g.goto(URL)
        return g
    wait = lambda g: g.wait_for_timeout(260)
    def type_in(g, q): g.fill("#q", q); wait(g)
    names = lambda g, sel="#grid h2": g.eval_on_selector_all(sel, "l => l.map(e => e.textContent)")
    top = lambda g, sel: g.eval_on_selector(sel, "e => Math.round(e.getBoundingClientRect().top)")

    for w, h in ((320, 640), (390, 844), (820, 1180), (1366, 768), (1920, 1080)):
        g = open_page(w, h, has_touch=w < 900, **(MOBILE if w < 900 else {}))
        for view in ("#watch", "#live/free", "#live/channels", "#live/guide", "#live/pay", "#live/unlicensed", "#kids", "#help", "#adult"):
            g.goto(URL + view); wait(g)
            over = g.evaluate("document.documentElement.scrollWidth - innerWidth")
            if over > 0: ok(f"no sideways scroll at {w} on {view}", False, over)
        g.goto(URL); g.evaluate("scrollTo(0,0)"); wait(g)
        ok(f"search and first answer are on the first screen at {w}x{h}", top(g, "#q") < h * .4 and top(g, ".card .chips") < h, (top(g, "#q"), top(g, ".card .chips")))
        g.context.close()

    g = open_page(390, 844, has_touch=True, **MOBILE)
    ok("only 40 cards are drawn", len(names(g)) == 40)
    ok("page is light", g.evaluate("document.querySelectorAll('*').length") < 4000, g.evaluate("document.querySelectorAll('*').length"))
    g.click("#more"); ok("show more adds 40 and moves focus to them", len(names(g)) == 80 and g.evaluate("[...document.querySelectorAll('#grid .card')].indexOf(document.activeElement.closest('.card'))") == 40)
    for q, want in (("spiderman", "Spider-Man"), ("pokemon", "Pokémon"), ("law and order", "Law & Order: Special Victims Unit"), ("oppenhiemer", "Oppenheimer")):
        type_in(g, q); ok(f"search: {q}", want in names(g)[:5])
    type_in(g, "bbc 1"); ok("search finds a channel by number", names(g, "#chanHits .row h3")[:1] == ["BBC One"], names(g, "#chanHits .row h3"))
    type_in(g, "babestation"); ok("adult rows never show in search", names(g, "#chanHits h3") == [])
    type_in(g, "movy"); ok("an unlicensed site in search is inside the warning box", g.locator("#chanHits .hazard .stamp.bad").count() == 1 and g.locator("#chanHits > .rows").count() == 0)
    type_in(g, ""); g.click("#freeBtn"); wait(g); g.click("#filterBtn")
    g.select_option("#fGenre", "Drama"); wait(g)
    label = g.eval_on_selector("#fGenre", "e => e.selectedOptions[0].textContent"); count = g.inner_text("#count")
    ok("genre count matches the results", label.split("(")[1].rstrip(")") == count.split(" ")[0], (label, count))
    g.reload(); wait(g); ok("reload keeps the filters", g.inner_text("#count") == count)
    g.click("[data-clear]"); ok("clear all works", g.inner_text("#count").startswith("1,"))
    g.click("#filterBtn"); g.select_option("#fAge", "only"); wait(g); only = g.inner_text("#count"); g.click("[data-tab=kids]"); wait(g)
    ok("an 18 filter does not leak into Kids", len(names(g)) == 40 or len(names(g)) > 20, only)
    ok("no 18+ link in Kids", not g.is_visible("#adultLink"))
    g.click("#kidsFamily"); wait(g)
    while g.is_visible("#more"): g.click("#more")
    ok("family has no adult cartoons", not {"Family Guy", "Archer", "Rick and Morty"} & set(names(g)), len(names(g)))
    type_in(g, "movy"); ok("unlicensed sites never show in Kids", g.locator(".hazard").count() == 0)
    g.go_back(); wait(g); ok("Back returns to films", g.get_attribute("[data-tab=watch]", "aria-current") == "page")

    g.goto(URL + "#watch?q=dune%20part%20two"); wait(g); g.click(".card .btn.main")
    links = g.eval_on_selector_all("#sheet .ways a", "l => l.map(a => a.href)")
    ok("where to watch gives web, App Store and Google Play", any("netflix.com" in x for x in links) and any("apps.apple.com" in x for x in links) and any("play.google.com" in x for x in links), len(links))
    g.keyboard.press("Escape"); ok("closing it returns focus", g.evaluate("!!document.activeElement.dataset.title")); wait(g)
    g.goto(URL + "#live/channels"); wait(g); g.select_option("#box", "freeview"); wait(g)
    ok("My TV sorts by that number", g.eval_on_selector_all(".bignum", "l => l.slice(0,5).map(e => parseInt(e.textContent))") == [1, 2, 3, 3, 3], g.eval_on_selector_all(".bignum", "l => l.slice(0,6).map(e => e.textContent)"))
    g.reload(); wait(g); ok("My TV is remembered", g.eval_on_selector("#box", "e => e.value") == "freeview")
    type_in(g, "sky news"); ok("Live TV search works", "Sky News" in names(g, "#live h3"))
    g.click("[data-sub=unlicensed]"); wait(g)
    ok("all 11 flagged sites sit in the warning box", g.locator(".hazard .row").count() == 11 and g.locator("#live > .rows").count() == 0)
    g.click("#adultLink"); wait(g); ok("18+ asks first", g.locator("#adult .row").count() == 0)
    g.click("#adultYes"); ok("18+ opens after yes", g.locator("#adult .row").count() > 50)
    g.click("[data-lang=es]"); wait(g); g.goto(URL + "#watch?q=terror"); wait(g); ok("Spanish genre words are searchable", len(names(g)) > 20 and g.evaluate("document.documentElement.lang") == "es")
    g.goto(URL + "#help"); wait(g); g.click("#h-lists summary")
    with g.expect_download() as d: g.click("[data-csv=all]")
    csv = Path(d.value.path()).read_bytes().decode("utf-8-sig"); ok("spreadsheet has every title and says rent or buy", csv.count("\r\n") > 1300 and "Alquiler" in csv)
    g.click("#h-settings summary"); g.check("#setAdult"); ok("18+ can be switched off", not g.is_visible("#adultLink"))
    g.check("#setTv"); ok("TV mode turns on", g.evaluate("document.documentElement.classList.contains('tv')"))
    g.context.close()

    # what goes wrong on a phone
    g = open_page(390, 844, has_touch=True, **MOBILE)
    FIRST = "[...document.querySelectorAll('.card')].find(c => c.getBoundingClientRect().bottom > document.querySelector('#bar').getBoundingClientRect().bottom)"
    seen_now = lambda: g.evaluate("i => Math.round(document.querySelectorAll('.card')[i].getBoundingClientRect().top)", idx)
    near = lambda: abs(seen_now() - was) < 4
    g.evaluate("scrollTo(0, 5000)"); wait(g); type_in(g, "dune"); wait(g)
    ok("typing while scrolled down brings the first answer into view", g.eval_on_selector("#bar", "e => e.getBoundingClientRect().bottom") <= top(g, "#grid .card") < 844, top(g, "#grid .card"))
    g.click("#qClear"); wait(g); g.click("#more"); ok("the count keeps its comma after Show more", g.inner_text("#count").startswith("1,"), g.inner_text("#count"))
    [(g.evaluate("scrollBy(0, 700)"), g.wait_for_timeout(40)) for _ in range(16)]; wait(g); idx = g.evaluate("[...document.querySelectorAll('.card')].indexOf(" + FIRST + ")"); was = seen_now()
    g.evaluate("document.querySelector('[data-tab=live]').click()"); wait(g); g.go_back(); wait(g); wait(g)
    ok("Back returns to the same place in the list", len(names(g)) == 80 and near(), (was, seen_now()))
    here = g.url; g.evaluate(FIRST + ".querySelector('.btn.main').click()"); wait(g); is_open = lambda: g.evaluate("document.querySelector('#sheet').open")
    ok("the chooser opens", is_open()); g.go_back(); wait(g)
    ok("the phone's Back button closes the chooser and stays put", not is_open() and g.url == here and near(), (was, seen_now()))
    g.go_forward(); wait(g); ok("Forward opens it again", is_open()); g.click("#sheet [data-close]"); wait(g)
    ok("closing it by hand leaves no extra step in Back", not is_open() and not g.evaluate("!!history.state && history.state.sheet >= 0"))
    g.reload(); wait(g); wait(g); ok("reload keeps the place in the list", near(), (was, seen_now()))
    g.goto(URL + "#live/channels?cat=nonsense"); wait(g); ok("a bad link still shows the channels", g.inner_text("#liveCount").startswith("189"), g.inner_text("#liveCount"))
    g.context.close()
    c = b.new_context(locale="es-ES"); g = c.new_page(); g.goto(URL); wait(g); ok("a Spanish phone starts in Spanish", g.evaluate("document.documentElement.lang") == "es"); c.close()

    g = open_page(1366, 768); g.focus("#q"); g.keyboard.press("Tab"); seen = []
    for _ in range(8): seen.append(g.evaluate("document.activeElement.textContent.trim().slice(0,20)")); g.keyboard.press("Tab")
    ok("keyboard reaches tabs then filters", seen[0].startswith("Films") and "Everything" in seen, seen)
    g.focus("[data-type=movie]"); g.keyboard.press("Enter"); wait(g); ok("focus stays on the button after a filter", g.evaluate("document.activeElement.dataset.type") == "movie")
    ms = g.evaluate("""async () => { const q = document.querySelector('#q'); const t = performance.now(); q.value='d'; q.dispatchEvent(new Event('input')); await new Promise(r => setTimeout(r, 151)); document.body.offsetHeight; return performance.now() - t - 151; }""")
    ok("typing redraws quickly", ms < 120, f"{ms:.0f} ms")

    # offline (the test version of Safari cannot open pages with the network off; check that on a real iPhone)
    if args.browser != "webkit":
        g.evaluate("navigator.serviceWorker.register('service-worker.js').then(() => navigator.serviceWorker.ready)"); g.wait_for_timeout(900); g.reload(); g.wait_for_timeout(500)
        Quiet.slow = 9; z = g.context.new_page(); t0 = time.time(); z.goto(URL); wait(z); Quiet.slow = 0
        ok("a dead-slow signal shows the saved copy after 3 seconds", z.locator("#grid .card").count() == 40 and time.time() - t0 < 6, f"{time.time() - t0:.1f} s"); z.close()
        x = g.context.new_page(); x.goto(URL + "guides/live-tv-guide.html"); x.goto(URL + "nope.html")
        try: x.goto(URL + "guides/live-tv-guide.pdf")
        except Exception: pass
        x.wait_for_timeout(400); g.context.set_offline(True)
        y = g.context.new_page(); y.goto(URL); wait(y); ok("offline home is still the home page after opening guides", y.locator("#grid .card").count() == 40)
        y.goto(URL + "guides/live-tv-guide.html"); ok("a guide opened before works offline", "Live TV" in y.title())
        g.context.close()

    if AXE:
        for w, h in ((390, 844), (1366, 768)):
            g = open_page(w, h); g.evaluate("sessionStorage.setItem('otb-18','1')"); g.reload()
            for view in ("#watch", "#live/channels", "#live/unlicensed", "#kids", "#help", "#adult"):
                g.goto(URL + view); wait(g); g.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)"); g.evaluate(AXE)
                bad = g.evaluate("axe.run().then(r => r.violations.map(v => v.id + ' x' + v.nodes.length + ' ' + v.nodes[0].target))")
                ok(f"accessibility at {w} on {view}", not bad, bad or "")
            g.goto(URL + "#watch"); wait(g); g.click(".card .btn.main"); g.evaluate(AXE)
            bad = g.evaluate("axe.run('#sheet').then(r => r.violations.map(v => v.id + ' ' + v.nodes[0].target))"); ok(f"accessibility of the chooser at {w}", not bad, bad or "")
            g.context.close()
    ok("no script errors anywhere", not errors, errors or "")
    g = b.new_context().new_page(); g.goto((PUB / "index.html").as_uri()); g.wait_for_timeout(300); ok("works opened as a file", g.locator(".card").count() == 40); 
    b.close()
print(f"\n{n - len(fails)} of {n} passed")
sys.exit(1 if fails else 0)
