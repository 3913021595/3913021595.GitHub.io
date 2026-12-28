#!/usr/bin/env python3
"""Build the 5:2 homepage background banner set.

Sources:
  * four original generated scenes in feiye-blog/public/assets/
  * six user-supplied images, with the bottom platform / game watermarks cropped away

The raw user images stay in ../feiye-blog-design/reference/user-provided/.
"""
from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public" / "assets"
OUT = ASSETS / "banners"
REF = ROOT.parent / "feiye-blog-design" / "reference" / "user-provided"
TARGET = (2400, 960)  # 5:2

# id, display name, small label, source file, vertical focal point (0..1),
# optional pixels to crop from the bottom of a raw user image.
ITEMS = [
    ("chixiao", "赤霄花月", "原创场景", ASSETS / "chixiao.webp", 0.16, 0),
    ("zhuqiang", "朱墙月洞", "原创场景", ASSETS / "zhuqiang.webp", 0.36, 0),
    ("qianling", "千灯夜巷", "原创场景", ASSETS / "qianling.webp", 0.12, 0),
    ("zhumo", "宣纸朱墨", "原创场景", ASSETS / "zhumo.webp", 0.12, 0),
    ("genshin-moon-song", "空月之歌", "原神", REF / "genshin-key-visual.jpg", 0.20, 0),
    ("genshin-starlight", "星夜彼方", "原神", REF / "planet-night.jpg", 0.32, 0),
    ("hutao-sofa", "胡桃 · 闲坐", "胡桃", REF / "hutao-sofa.jpg", 0.51, 100),
    ("hutao-bubble", "胡桃 · 泡泡", "胡桃", REF / "hutao-bubble.jpg", 0.74, 64),
    ("hutao-closeup", "胡桃 · 近影", "胡桃", REF / "hutao-closeup.jpg", 0.64, 130),
    ("hutao-official", "胡桃 · 立绘", "胡桃", REF / "hutao-official.jpg", 0.35, 260),
]


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for ident, name, label, src, focus_y, cut_bottom in ITEMS:
        im = Image.open(src).convert("RGB")
        if cut_bottom:
            im = im.crop((0, 0, im.width, im.height - cut_bottom))
        out = ImageOps.fit(
            im, TARGET, method=Image.Resampling.LANCZOS, centering=(0.5, focus_y)
        )
        dest = OUT / f"{ident}.webp"
        out.save(dest, "WEBP", quality=88, method=6)
        print(f"{ident:20s} {out.size[0]}x{out.size[1]}  {dest.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
