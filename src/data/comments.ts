/**
 * 评论 / 留言系统的统一配置。
 *
 * - 文章页评论：giscus（数据存放在 GitHub Discussions，访客用 GitHub 登录留言）。
 * - 留言箱（/guestbook/）：Twikoo（自部署后端，访客填笔名 + 邮箱即可留言，
 *   后台记录留言内容、时间、笔名、邮箱与 IP；IP 仅站长可见，不对外展示）。
 *
 * 两套系统都支持「先构建上线、后补参数」：
 * 参数为空时对应页面显示部署指引占位，填好后重新构建即自动启用，无需改组件。
 */

/** giscus（文章页评论）配置。 */
export const giscusConfig = {
  /** 仓库名（需开启 Discussions 并安装 giscus App：https://github.com/apps/giscus）。 */
  repo: "3913021595/3913021595.GitHub.io",
  /** 到 https://giscus.app 生成后填入这两项。 */
  repoId: "R_kgDOWkXNdA",
  /** Discussions 分类。建议在仓库 Discussions 里新建 Announcements（只有维护者能开新帖）。 */
  category: "Announcements",
  categoryId: "DIC_kwDOWkXNdM4DOkWC",
  /** 按 pathname 映射到每篇文章。 */
  mapping: "pathname" as const,
  /** 表情回应开关。 */
  reactionsEnabled: true,
};

/** Twikoo（留言箱）配置。 */
export const twikooConfig = {
  /** Twikoo 后端地址。按官方文档部署到 Vercel 等平台后，把访问地址填在这里。 */
  envId: "",
};
