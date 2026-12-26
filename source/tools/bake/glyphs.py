# Draws the few signs of the lake once, large and smooth. letters.js turns them into outlines.
#   python3 tools/bake/glyphs.py <SourceHanSansSC-Bold.otf>
# glyphs.json is already here, so this is only needed for another font or other words.
# The font: https://github.com/adobe-fonts/source-han-sans/raw/2.005R/OTF/SimplifiedChinese/SourceHanSansSC-Bold.otf
import base64, json, os, sys
from PIL import Image, ImageDraw, ImageFont
if len(sys.argv) < 2:
    sys.exit("usage: python3 tools/bake/glyphs.py <font file> [face]")
SIZE = 150
BASE = 162  # where the letters stand, so that they sit in the middle of the boards
font = ImageFont.truetype(sys.argv[1], SIZE, index=int(sys.argv[2]) if len(sys.argv) > 2 else 0)
out = {}
for ch in "肥鱼日料店403理性垂钓寿司屋":
    image = Image.new("L", (SIZE + 20, SIZE + 40), 0)
    draw = ImageDraw.Draw(image)
    # The name of the shop is a little bolder than the rest.
    draw.text((10, BASE), ch, font=font, fill=255, stroke_width=1 if ch in "肥鱼日料店" else 0, stroke_fill=255, anchor="ls")
    out[ch] = dict(w=image.width, h=image.height, advance=font.getlength(ch) / SIZE, data=base64.b64encode(image.tobytes()).decode())
name = " ".join(filter(None, font.getname()))
# Drawings of letters are still a part of the font, so they keep its licence. The signs made of them do not have to.
about = dict(madeFrom=name)
if name.startswith("Source Han Sans"):
    about |= dict(copyright="Copyright 2014-2025 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'.", licence="SIL Open Font License 1.1, see licenses/LICENSE-source-han-sans.txt")
json.dump(dict(**about, size=SIZE, glyphs=out), open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "glyphs.json"), "w"), ensure_ascii=False)
