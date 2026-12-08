"""Prepare the public static site and its share card."""
from pathlib import Path
import os, re, shutil
from PIL import Image, ImageOps, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "dist"
BASE = "https://davidgm45.github.io/WebsitePersonal/"
if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir()
for name in ("index.html", "links.html", "privacy.html", "404.html", "sitemap.xml", "robots.txt", ".nojekyll"):
    shutil.copy2(ROOT / name, OUT / name)
for directory in ("css", "js", "assets"):
    shutil.copytree(ROOT / directory, OUT / directory)
card = Image.new("RGB", (1200, 630), "#111b2b")
draw = ImageDraw.Draw(card)
fonts = Path("/usr/share/fonts/truetype/dejavu")
def font(size, bold=False):
    return ImageFont.truetype(str(fonts / ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")), size)
draw.rounded_rectangle((72, 64, 1128, 566), radius=24, outline="#31425b", width=2)
with Image.open(ROOT / "assets/images/profile.webp") as original:
    photo = ImageOps.fit(ImageOps.exif_transpose(original).convert("RGB"), (370, 370), method=Image.Resampling.LANCZOS, centering=(0.5, 0.4))
mask = Image.new("L", photo.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, 369, 369), radius=22, fill=255)
card.paste(photo, (710, 130), mask)
draw.rounded_rectangle((710, 130, 1079, 499), radius=22, outline="#31425b", width=2)
draw.ellipse((112, 137, 124, 149), fill="#94dfd2")
draw.text((139, 130), "TIJUANA, MEXICO", font=font(20), fill="#94dfd2")
draw.text((109, 208), "David García", font=font(64, True), fill="#e6ecf8")
draw.text((109, 302), "Software Engineer & Creator", font=font(29), fill="#a7bdf0")
draw.text((109, 365), "Software · Ingeniería · Proyectos", font=font(24), fill="#acbbcf")
draw.line((110, 458, 640, 458), fill="#31425b", width=2)
draw.text((110, 480), "BUILD IN PUBLIC", font=font(19, True), fill="#94dfd2")
card.save(OUT / "assets/social-cover.jpg", quality=88, optimize=True)
code = os.environ.get("GOATCOUNTER_CODE", "").strip()
if code and not re.fullmatch(r"[a-z0-9][a-z0-9-]{0,62}", code):
    raise SystemExit("Invalid GOATCOUNTER_CODE")
for name in ("index.html", "links.html"):
    p = OUT / name
    s = p.read_text(encoding="utf-8")
    for key in ("og:image", "twitter:image"):
        attr = "property" if key == "og:image" else "name"
        s = s.replace(f'<meta {attr}="{key}" content="{BASE}assets/images/profile.webp">', f'<meta {attr}="{key}" content="{BASE}assets/social-cover.jpg">')
    s = s.replace('<meta property="og:image:alt"', '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:type" content="image/jpeg">\n<meta property="og:image:alt"')
    if code:
        s = s.replace("</head>", f'<script async data-goatcounter="https://{code}.goatcounter.com/count" src="https://gc.zgo.at/count.js"></script>\n</head>')
    p.write_text(s, encoding="utf-8")
if code:
    p = OUT / "privacy.html"
    p.write_text(p.read_text(encoding="utf-8").replace("En esta versión no se ha activado un servicio de analíticas de audiencia.", "El sitio usa GoatCounter para estadísticas de visitas y clics en redes. Consulta su política de privacidad en goatcounter.com/privacy."), encoding="utf-8")
print("Public files prepared in dist/")
