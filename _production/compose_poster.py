from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "_production" / "poster-source-v2.webp"
OUTPUT = ROOT / "public" / "poster.png"
THUMB = ROOT / "_production" / "poster-thumb.png"

image = Image.open(SOURCE).convert("RGB").crop((72, 0, 952, 880)).resize((1024, 1024), Image.Resampling.LANCZOS)
veil = Image.new("RGBA", image.size, (0, 0, 0, 0))
pixels = veil.load()
for y in range(295):
    alpha = round(205 * (1 - y / 295) ** 1.7)
    for x in range(1024):
        pixels[x, y] = (25, 13, 35, alpha)
image = Image.alpha_composite(image.convert("RGBA"), veil)

draw = ImageDraw.Draw(image)
title = ImageFont.truetype("/System/Library/Fonts/Supplemental/Bodoni 72.ttc", 102, index=0)
small = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 15)
draw.text((62, 40), "VISUAL STUDY / 05", font=small, fill=(245, 227, 227, 180))
draw.multiline_text((56, 59), "SCROLL\nKING", font=title, fill=(245, 227, 227, 255), spacing=-27)
rgb = image.convert("RGB")
rgb.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(
    OUTPUT, "PNG", optimize=True
)
rgb.resize((160, 160), Image.Resampling.LANCZOS).save(THUMB, "PNG", optimize=True)
