"""OG image + touch icon for The Ringtone: the yellow advert."""
import math, os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("RINGTONE_OUT", "."); F = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", int(s))
Y, Y2, R, N, G = "#ffe100", "#ffc700", "#ff2e1f", "#0b1440", "#b4cc52"; S = 2
def phone(d, x, y, w):
    h = w * 1.9; d.rounded_rectangle([x + w * .06, y + w * .06, x + w * 1.06, y + h + w * .06], w * .22, fill=R); d.rounded_rectangle([x, y, x + w, y + h], w * .22, fill=N)
    d.rounded_rectangle([x + w * .14, y + w * .2, x + w * .86, y + w * .82], w * .06, fill=G)
    for i, n in enumerate((4, 7, 9, 7, 5, 7)): d.rectangle([x + w * (.2 + i * .1), y + w * (.7 - n * .045), x + w * (.28 + i * .1), y + w * (.74 - n * .045)], fill="#1c2a08")
    d.rounded_rectangle([x + w * .14, y + w * .9, x + w * .86, y + w * 1.04], w * .07, fill=R)
    for r in range(4):
        for c in range(3): d.rounded_rectangle([x + w * (.14 + c * .25), y + w * (1.12 + r * .17), x + w * (.36 + c * .25), y + w * (1.24 + r * .17)], w * .06, fill="#e9edff")
W, Hh = 1200 * S, 630 * S; im = Image.new("RGB", (W, Hh), Y); d = ImageDraw.Draw(im); cx, cy = 960 * S, 315 * S
for k in range(0, 360, 12): d.polygon([(cx, cy)] + [(cx + 3000 * math.cos(math.radians(a)), cy + 3000 * math.sin(math.radians(a))) for a in (k, k + 6)], fill=Y2)
phone(d, 815 * S, 40 * S, 280 * S); f = F("bowlby-one-latin-400-normal", 176 * S)
for i, t in enumerate(("The", "Ring", "tone")):
    for o in range(12 * S, -1, -1): d.text((50 * S + o, (24 + i * 158) * S + o), t, font=f, fill=N if o else R)
n = sys.argv[1] if len(sys.argv) > 1 else ""; d.text((58 * S, 578 * S), "RINGTONE.COLD.FYI" + (f"  -  {n} SOURCES" if n else ""), font=F("ibm-plex-mono-latin-600-normal", 22 * S), fill=N)
im.resize((1200, 630), Image.LANCZOS).save(f"{OUT}/og.png"); t = Image.new("RGB", (720, 720), Y); phone(ImageDraw.Draw(t), 210, 70, 300); t.resize((180, 180), Image.LANCZOS).save(f"{OUT}/apple-touch-icon.png"); print("og ok")
