#!/usr/bin/env python3
"""Create illustrated 1200×760 covers for the homepage article feed.

The backgrounds are the original FEIYE scenes drawn for this project. Nothing
is fetched from third parties. Titles are set locally with Windows CJK fonts.
"""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public" / "assets"
OUT = ASSETS / "covers"
FONTS = Path(r"C:\Windows\Fonts")
W, H = 1200, 760


def font(name: str, size: int):
    return ImageFont.truetype(str(FONTS / name), size=size)


def cover_base(scene: str, centering=(0.5, 0.5)) -> Image.Image:
    im = Image.open(ASSETS / scene).convert("RGB")
    return ImageOps.fit(im, (W, H), method=Image.Resampling.LANCZOS, centering=centering)


def darken(img: Image.Image, strength: float = 0.87) -> Image.Image:
    arr = np.array(img).astype(np.float32)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    bottom = np.clip((yy / H - 0.24) / 0.76, 0, 1) ** 1.32 * strength
    left = np.clip((0.52 - xx / W) / 0.52, 0, 1) ** 1.65 * 0.28
    a = np.clip(bottom + left, 0, 0.93)[..., None]
    tint = np.array([17, 7, 15], dtype=np.float32)
    return Image.fromarray(np.clip(arr * (1 - a) + tint * a, 0, 255).astype(np.uint8), "RGB")


def lighten_left(img: Image.Image) -> Image.Image:
    arr = np.array(img).astype(np.float32)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    left = np.clip((0.73 - xx / W) / 0.73, 0, 1) ** 1.28 * 0.92
    bottom = np.clip((yy / H - 0.55) / 0.45, 0, 1) * 0.22
    a = np.clip(left + bottom, 0, 0.95)[..., None]
    tint = np.array([255, 244, 226], dtype=np.float32)
    return Image.fromarray(np.clip(arr * (1 - a) + tint * a, 0, 255).astype(np.uint8), "RGB")


def spaced(draw: ImageDraw.ImageDraw, xy, text: str, fnt, fill, spacing: float = 0) -> None:
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + spacing


def finish_cover(img: Image.Image, name: str, *, title: str, subtitle: str, kicker: str,
                 tone: str = "dark", accent: str = "#ffd18f") -> None:
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    if tone == "dark":
        main, soft, kick = "#fff0de", "#ffe2cf", accent
        shadow = (8, 3, 9, 190)
        shadow_blur = True
    else:
        main, soft, kick = "#3b1725", "#6c2e3d", "#9c1d38"
        shadow = (255, 244, 226, 150)
        shadow_blur = True
    x, bottom = 64, H - 58
    f_title = font("STXINGKA.TTF", 112)
    f_sub = font("STKaiti.TTF", 38)
    f_kick = font("msyhbd.ttc", 23)
    # Soft shadow layer for dark covers; light covers use a warm paper halo.
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.text((x, bottom - 36), title, font=f_title, fill=shadow, anchor="ls")
    gd.text((x + 4, bottom - 172), subtitle, font=f_sub, fill=shadow, anchor="ls")
    glow = glow.filter(ImageFilter.GaussianBlur(7 if tone == "dark" else 4))
    overlay = Image.alpha_composite(overlay, glow)
    d = ImageDraw.Draw(overlay)
    # thin kicker line + category
    d.line((x + 2, bottom - 292, x + 44, bottom - 292), fill=kick, width=2)
    spaced(d, (x + 58, bottom - 307), kicker, f_kick, kick, 5)
    d.text((x, bottom - 36), title, font=f_title, fill=main, anchor="ls")
    d.text((x + 4, bottom - 172), subtitle, font=f_sub, fill=soft, anchor="ls")
    if tone == "dark":
        # Tiny brand mark at top right inside a cinnabar rounded stamp.
        d.rounded_rectangle((W - 171, 36, W - 48, 121), radius=13, fill=(130, 25, 49, 215), outline=(255, 213, 154, 185), width=2)
        d.text((W - 109, 76), "花信", font=font("STKaiti.TTF", 42), fill="#ffe1af", anchor="mm")
    else:
        d.rounded_rectangle((W - 171, 36, W - 48, 121), radius=13, fill=(146, 27, 51, 235), outline=(255, 234, 190, 220), width=2)
        d.text((W - 109, 76), "花信", font=font("STKaiti.TTF", 42), fill="#ffe8b7", anchor="mm")
    final = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / f"{name}.webp"
    final.save(path, "WEBP", quality=90, method=6)
    print(path.name, path.stat().st_size // 1024, "KB")


def main() -> None:
    # Pinned · 开站词
    finish_cover(
        darken(cover_base("chixiao.webp", (0.72, 0.28)), .9),
        "hello-feiye",
        title="写在开站",
        subtitle="把思考种成一树桃花",
        kicker="PROLOGUE · 发刊词",
        accent="#ffd193",
    )
    # 线性筛 · 长街灯火
    finish_cover(
        darken(cover_base("qianling.webp", (0.5, 0.45)), .93),
        "linear-sieve",
        title="线性筛",
        subtitle="从埃氏筛到欧拉筛",
        kicker="NUMBER THEORY · 数论笔记",
        accent="#ffd193",
    )
    # 二分答案 · 宣纸亮色
    finish_cover(
        lighten_left(cover_base("zhumo.webp", (0.5, 0.44))),
        "binary-search-answer",
        title="二分答案",
        subtitle="把最优化变成判定",
        kicker="ALGORITHM · 二分",
        tone="light",
        accent="#a7273d",
    )
    # 0-1 背包 · 朱墙月洞
    finish_cover(
        darken(cover_base("zhuqiang.webp", (0.5, 0.45)), .9),
        "zero-one-knapsack",
        title="0-1 背包",
        subtitle="从状态定义到空间优化",
        kicker="DYNAMIC PROGRAMMING · 动态规划",
        accent="#ffd193",
    )
    # 题解写作 · 花枝特写
    finish_cover(
        darken(cover_base("chixiao.webp", (0.14, 0.22)), .91),
        "problem-solving-template",
        title="题解写作",
        subtitle="把一道题讲明白",
        kicker="WRITING · 写作札记",
        accent="#ffd193",
    )


if __name__ == "__main__":
    main()
