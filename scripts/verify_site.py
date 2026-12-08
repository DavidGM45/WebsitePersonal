"""Validate published files, then smoke-test Chromium at desktop and mobile widths."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import json, threading
from PIL import Image
from playwright.sync_api import sync_playwright

DIST = Path(__file__).resolve().parents[1] / "dist"
BASE = "https://davidgm45.github.io/WebsitePersonal/"
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.refs, self.meta, self.structured = [], [], {}, []
        self.in_json = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        for key in ("href", "src"):
            if key in a and a[key]: self.refs.append(a[key])
        if tag == "meta": self.meta[a.get("property", a.get("name"))] = a.get("content")
        if tag == "img": assert "alt" in a, "Image missing alt"
        if tag == "iframe": assert a.get("title"), "Iframe missing title"
        if tag == "script" and a.get("type") == "application/ld+json": self.in_json = True
    def handle_endtag(self, tag):
        if tag == "script": self.in_json = False
    def handle_data(self, data):
        if self.in_json: self.structured.append(json.loads(data))
for name in ("index.html", "links.html", "privacy.html", "404.html"):
    p = Page()
    p.feed((DIST / name).read_text(encoding="utf-8"))
    assert len(p.ids) == len(set(p.ids)), f"Duplicate ID in {name}"
    for ref in p.refs:
        u = urlsplit(ref)
        if ref.startswith("#"):
            assert u.fragment in p.ids, (name, ref)
        elif ref.startswith(BASE):
            assert (DIST / unquote(urlsplit(ref[len(BASE):]).path)).exists(), (name, ref)
        elif not u.scheme and not u.netloc and u.path:
            assert (DIST / unquote(u.path)).exists(), (name, ref)
    if name in ("index.html", "links.html"):
        assert p.meta["og:image"] == BASE + "assets/social-cover.jpg"
        assert p.meta["og:image:width"] == "1200"
        assert p.structured
with Image.open(DIST / "assets/social-cover.jpg") as im:
    assert im.size == (1200,630)
for path in (DIST / "assets/images").glob("*.webp"):
    with Image.open(path) as im: im.verify()
print("Static validation passed.")
server = ThreadingHTTPServer(("127.0.0.1",0), partial(SimpleHTTPRequestHandler, directory=str(DIST)))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width, height in ((320,700),(390,844),(768,1024),(1440,900)):
            page = browser.new_page(viewport={"width":width,"height":height}, reduced_motion="reduce")
            errors=[]
            page.on("pageerror", lambda error: errors.append(str(error)))
            # External providers are not a release test dependency.
            page.route("https://**/*", lambda route: route.abort())
            page.goto(url, wait_until="domcontentloaded")
            assert page.locator("#intro-title").inner_text().strip().replace("\n"," ") == "David García."
            assert page.locator("#intro-title").is_visible()
            assert page.locator("html").evaluate("(el)=>el.scrollWidth <= innerWidth+1")
            if width <= 700:
                page.locator("#menu").click()
                assert page.locator("#navigation").is_visible()
                page.locator("#navigation a[href='#experiencia']").click()
                assert not page.locator("#navigation").is_visible()
            page.locator("[data-tab='job-mc']").click()
            assert page.locator("#job-mc").is_visible()
            assert not page.locator("#job-s3").is_visible()
            page.locator("#theme").click()
            assert page.locator("html").get_attribute("data-theme") == "light"
            page.locator("#theme").click()
            for details in page.locator(".work-details").all():
                details.locator("summary").click()
            for img in page.locator("img.optional-image").all():
                img.scroll_into_view_if_needed()
                img.evaluate("(el)=>el.decode()")
                assert img.evaluate("(el)=>el.naturalWidth>0")
            assert page.locator("iframe").get_attribute("src").startswith("https://www.youtube-nocookie.com/embed/")
            page.goto(url+"links.html", wait_until="domcontentloaded")
            assert page.locator(".link-tile").count()==6
            assert page.locator("html").evaluate("(el)=>el.scrollWidth <= innerWidth+1")
            assert not errors, errors
            page.close()
        browser.close()
    print("Browser smoke tests passed at 320, 390, 768 and 1440 px.")
finally:
    server.shutdown()
