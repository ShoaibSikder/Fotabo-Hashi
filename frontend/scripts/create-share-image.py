from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "images" / "fotabo-hashi-social.png"
FONT_DIR = Path(r"C:\Windows\Fonts")

image = Image.new("RGB", (1200, 630), "#641717")
draw = ImageDraw.Draw(image)
draw.ellipse((850, -190, 1370, 330), fill="#7b2222")
draw.ellipse((930, 385, 1370, 825), fill="#702020")
draw.rounded_rectangle((72, 72, 1128, 558), radius=34, fill="#551313", outline="#a34b4b", width=2)

logo = Image.open(ROOT / "public" / "images" / "fotabo-hashi-logo.webp").convert("RGBA")
logo.thumbnail((112, 112), Image.Resampling.LANCZOS)
image.alpha_composite(logo, (112, 112)) if image.mode == "RGBA" else image.paste(logo, (112, 112), logo)

brand_font = ImageFont.truetype(str(FONT_DIR / "arialbd.ttf"), 30)
headline_font = ImageFont.truetype(str(FONT_DIR / "arialbd.ttf"), 58)
body_font = ImageFont.truetype(str(FONT_DIR / "arial.ttf"), 29)
draw.text((250, 145), "FOTABO HASHI", font=brand_font, fill="#f4c8c8")
draw.text((112, 285), "Find blood donors", font=headline_font, fill="#ffffff")
draw.text((112, 357), "in Bangladesh", font=headline_font, fill="#ffffff")
draw.text((116, 454), "Volunteer blood donation · Ashuganj, Brahmanbaria", font=body_font, fill="#f8dddd")
image.save(OUTPUT, format="PNG", optimize=True)
print(f"Created {OUTPUT}")
