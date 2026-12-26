# Draws the few signs of the lake once, large and smooth. letters.js turns them into outlines.
#   python3 tools/bake/glyphs.py <font file> [number of the face inside a .ttc]
# Use a font whose licence lets you publish what you make with it, such as Noto Sans SC (OFL).
import base64, json, os, sys
from PIL import Image, ImageDraw, ImageFont
if len(sys.argv) < 2:
    sys.exit("usage: python3 tools/bake/glyphs.py <font file> [face]")
SIZE = 150
font = ImageFont.truetype(sys.argv[1], SIZE, index=int(sys.argv[2]) if len(sys.argv) > 2 else 0)
out = {}
for ch in "肥鱼日料店403理性垂钓寿司屋":
    image = Image.new("L", (SIZE + 20, SIZE + 40), 0)
    draw = ImageDraw.Draw(image)
    draw.text((10, 0), ch, font=font, fill=255, stroke_width=2 if ch in "肥鱼日料店" else 1, stroke_fill=255)
    out[ch] = dict(w=image.width, h=image.height, advance=font.getlength(ch) / SIZE, data=base64.b64encode(image.tobytes()).decode())
json.dump(dict(size=SIZE, glyphs=out), open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "glyphs.json"), "w"))
