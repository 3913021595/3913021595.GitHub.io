import bili from "./bilibili.json";

/**
 * 首页作者侧栏与全站通用的个人资料。
 * 修改笔名、简介、邮箱或属地，只需要编辑这里。
 */
export const siteConfig = {
  name: "绯夜花信",
  tagline: "把每一次思考，写成一朵不凋的桃花。",
  author: {
    penName: "容易出覅吃",
    bio: "大二菜鸟ACMer",
    bioEn: "Sophomore ACMer",
    email: "3913021595@qq.com",
    location: "辽宁",
    locationEn: "Liaoning, China",
    avatar: "/assets/avatar-author.webp",
    avatarSmall: "/assets/avatar-author-256.webp",
    bilibiliUrl: bili.profile.spaceUrl,
  },
} as const;
