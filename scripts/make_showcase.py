#!/usr/bin/env python3
"""Compose real browser screenshots into the final delivery showcase board."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "screenshots" / "clean"
OUT = ROOT / "screenshots" / "showcase.png"
FONTS = Path(r"C:\Windows\Fonts")


def font(name: str, size: int):
    return ImageFont.truetype(str(FONTS / name), size=size)


W, H = 2400, 1780
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
base = np.zeros((H, W, 3), dtype=np.float32)
base[..., 0] = 14 + 9 * (1 - yy / H)
base[..., 1] = 8 + 3 * (1 - yy / H)
base[..., 2] = 14 + 5 * (1 - yy / H)
for cx, cy, rx, ry, color, strength in [
    (2080, 200, 900, 520, (112, 24, 45), 0.34),
    (240, 1500, 740, 480, (80, 20, 44), 0.25),
]:
    g = np.exp(-(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2) * 1.4) * strength
    for c in range(3):
        base[..., c] += g * color[c]
rng = np.random.default_rng(417)
base += rng.normal(0, 1.15, (H, W, 1))
canvas = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "RGB").convert("RGBA")


def paste_rounded(img: Image.Image, xy, radius: int, border=(246, 209, 153, 58)):
    global canvas
    x, y = xy
    img = img.convert("RGB")
    mask = Image.new("L", (img.width * 3, img.height * 3), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, img.width * 3 - 1, img.height * 3 - 1), radius * 3, fill=255
    )
    mask = mask.resize(img.size, Image.Resampling.LANCZOS)
    canvas.paste(img, (x, y), mask)
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(layer).rounded_rectangle(
        (x, y, x + img.width - 1, y + img.height - 1), radius, outline=border, width=2
    )
    canvas = Image.alpha_composite(canvas, layer)


def shot(name: str, width: int) -> Image.Image:
    im = Image.open(SHOTS / name).convert("RGB")
    height = round(width * im.height / im.width)
    return im.resize((width, height), Image.Resampling.LANCZOS)


GOLD = (255, 224, 173)
GOLD_DIM = (216, 169, 104)
ROSE = (255, 150, 160)
MUTED = (194, 158, 148)

d = ImageDraw.Draw(canvas)
# seal + brand title
d.rounded_rectangle((80, 66, 172, 158), radius=15, fill=(151, 27, 55), outline=(255, 218, 154), width=3)
d.rectangle((88, 74, 164, 150), outline=(255, 222, 166, 110), width=2)
d.text((126, 112), "绯", font=font("STKAITI.TTF", 65), fill=(255, 229, 175), anchor="mm")
d.text((202, 36), "绯夜花信", font=font("STXINGKA.TTF", 118), fill=GOLD)
d.text((212, 150), "FEIYE  HUAXIN", font=font("georgia.ttf", 27), fill=GOLD_DIM)
d.text((514, 150), "·", font=font("georgia.ttf", 27), fill=(174, 116, 102))
d.text((550, 150), "实机预览 · 已构建", font=font("msyh.ttc", 24), fill=(194, 150, 143))

d.text((2320, 73), "ACTUAL BUILD  /  VISUAL SNAPSHOT", font=font("georgiab.ttf", 28), fill=GOLD_DIM, anchor="ra")
d.text((2320, 119), "绯夜花信 · 个人博客", font=font("msyhbd.ttc", 27), fill=(240, 211, 186), anchor="ra")
d.text((2320, 157), "Astro 7.5.3 · Pagefind 1.6 · Canvas Petals", font=font("georgia.ttf", 21), fill=MUTED, anchor="ra")
d.line((80, 190, 2320, 190), fill=(128, 76, 73), width=2)
for x in (80, 2320):
    d.polygon([(x, 183), (x + 7, 190), (x, 197), (x - 7, 190)], fill=(231, 176, 108))

# top row: new author-sidebar homepage in its default light tone + real mobile viewport
hero_w = 1560
hero = shot("home-feiye-light.webp", hero_w)
paste_rounded(hero, (80, 228), 28)

mobile = shot("home-feiye-mobile.webp", 420)
paste_rounded(mobile, (1802, 242), 30, border=(246, 209, 153, 100))

f_no = font("georgia.ttf", 29)
f_title = font("msyhbd.ttc", 35)
f_sub = font("msyh.ttc", 24)
f_small_title = font("msyhbd.ttc", 31)
f_small_sub = font("msyh.ttc", 23)

hero_bottom = 228 + hero.height
d.text((82, hero_bottom + 23), "01", font=f_no, fill=ROSE)
d.text((146, hero_bottom + 12), "首页 · 可切换背景横幅 + 作者侧栏", font=f_title, fill=(255, 227, 190))
d.text((82, hero_bottom + 67), "10 张背景自由切换  /  置顶文章与交错封面  /  头像摇摆  /  个人兴趣栏", font=f_sub, fill=MUTED)

d.text((1804, 242 + mobile.height + 20), "05", font=f_no, fill=ROSE)
d.text((1866, 242 + mobile.height + 11), "手机竖屏 · 横幅与作者名片", font=f_small_title, fill=(255, 227, 190))
d.text((1804, 242 + mobile.height + 60), "横幅可切换 · 侧栏堆叠 · 点击头像摇摆", font=f_small_sub, fill=MUTED)

# lower row: light theme, article typography, real Bilibili page
row_y = 1195
col_w = 720
items = [
    ("02", "暗色主题 · 绯夜模式", "可切换横幅 / 同一双栏布局 / 酒红夜色", "home-feiye-dark.webp"),
    ("ART", "文章详情 · 数学与代码", "KaTeX 公式 / Shiki 高亮 / 代码复制 / 目录高亮", "article-linear-sieve.webp"),
    ("BILI", "B 站连接页 · 公开主页", "UID 3546934027488030 / 真实公开资料与投稿", "bilibili.webp"),
]
for (num, title, sub, filename), x in zip(items, [80, 840, 1600]):
    im = shot(filename, col_w)
    paste_rounded(im, (x, row_y), 23)
    d = ImageDraw.Draw(canvas)
    d.text((x, row_y + im.height + 18), num, font=f_no, fill=ROSE)
    d.text((x + (68 if len(num) > 2 else 54), row_y + im.height + 11), title, font=f_small_title, fill=(255, 227, 190))
    d.text((x, row_y + im.height + 58), sub, font=f_small_sub, fill=MUTED)

# footer
fy = 1720
d.line((80, fy, 2320, fy), fill=(91, 57, 65), width=2)
d.text((80, fy + 14), "绯夜花信  ·  构建与交互实机验收截图", font=font("msyh.ttc", 23), fill=(204, 170, 142))
d.text((2320, fy + 14), "背景切换 / 个人兴趣 / 文章 / 搜索 / B 站 / 手机端 均已实际打开测试", font=font("msyh.ttc", 23), fill=(190, 143, 137), anchor="ra")

final = canvas.convert("RGB")
final.save(OUT, optimize=True)
final.save(ROOT / "screenshots" / "showcase.jpg", quality=92, subsampling=0, optimize=True)
print("saved", OUT, f"{OUT.stat().st_size / 1024:.0f} KB", final.size)
