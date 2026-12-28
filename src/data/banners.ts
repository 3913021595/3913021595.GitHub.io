export interface BannerItem {
  id: string;
  name: string;
  tag: string;
  src: string;
  alt: string;
}

/**
 * 首页可切换的背景横幅。
 * 前四张是本站原创的「四时绯夜」场景，后六张来自用户提供的图片。
 * 所有图片都已裁成 2400×960（5:2）的横幅版本，放在 public/assets/banners/。
 */
export const banners: BannerItem[] = [
  {
    id: "chixiao",
    name: "赤霄花月",
    tag: "原创场景",
    src: "/assets/banners/chixiao.webp",
    alt: "红月、飞檐与桃花组成的原创夜景",
  },
  {
    id: "zhuqiang",
    name: "朱墙月洞",
    tag: "原创场景",
    src: "/assets/banners/zhuqiang.webp",
    alt: "朱红宫墙、圆月门与桃花的原创场景",
  },
  {
    id: "qianling",
    name: "千灯夜巷",
    tag: "原创场景",
    src: "/assets/banners/qianling.webp",
    alt: "红灯笼与青色霓虹点缀的原创长街",
  },
  {
    id: "zhumo",
    name: "宣纸朱墨",
    tag: "原创场景",
    src: "/assets/banners/zhumo.webp",
    alt: "宣纸、朱砂太阳与墨色楼阁组成的原创画面",
  },
  {
    id: "genshin-moon-song",
    name: "空月之歌",
    tag: "原神",
    src: "/assets/banners/genshin-moon-song.webp",
    alt: "《原神》空月之歌角色群像",
  },
  {
    id: "genshin-starlight",
    name: "星夜彼方",
    tag: "原神",
    src: "/assets/banners/genshin-starlight.webp",
    alt: "蓝色星球下的星夜远行画面",
  },
  {
    id: "hutao-sofa",
    name: "胡桃 · 闲坐",
    tag: "胡桃",
    src: "/assets/banners/hutao-sofa.webp",
    alt: "胡桃坐在沙发上翘起双腿的插画",
  },
  {
    id: "hutao-bubble",
    name: "胡桃 · 泡泡",
    tag: "胡桃",
    src: "/assets/banners/hutao-bubble.webp",
    alt: "胡桃吹着粉色泡泡糖的插画",
  },
  {
    id: "hutao-closeup",
    name: "胡桃 · 近影",
    tag: "胡桃",
    src: "/assets/banners/hutao-closeup.webp",
    alt: "胡桃红瞳与梅花的特写插画",
  },
  {
    id: "hutao-official",
    name: "胡桃 · 立绘",
    tag: "胡桃",
    src: "/assets/banners/hutao-official.webp",
    alt: "胡桃黑色红饰立绘",
  },
];
