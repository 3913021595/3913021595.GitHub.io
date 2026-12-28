export interface FriendLink {
  name: string;
  url: string;
  description: string;
  /** 英文页面可选的英文介绍；缺省时仍显示中文 description。 */
  descriptionEn?: string;
  avatar: string;
  /** 可选的标签：inspiration=灵感来源；friend=友链。 */
  kind?: "friend" | "inspiration";
}

/**
 * 在这里添加友链：
 * { name: "站点名", url: "https://example.com/", description: "一句话介绍", avatar: "字", kind: "friend" }
 */
export const friends: FriendLink[] = [
  {
    name: "林月物语",
    url: "https://anoth3r.top/",
    description: "这次视觉与功能设计的参考站点：安静的题解角落，细腻又清爽。",
    descriptionEn:
      "The site that inspired this design: a quiet corner for contest solutions — delicate, clean, and calm.",
    avatar: "月",
    kind: "inspiration",
  },
];
