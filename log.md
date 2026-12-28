# log.md

## 2026-12-28 · 绯夜花信（第 2 版 / v2）

**状态**：已上线（第 2 版）。本地提交（功能提交 `df4588a` + 文档提交）、annotated tag `v2`、`main` 推送、GitHub Actions 部署、线上验证均已完成。

### 第 2 版新增

- **Banner 自动轮播**：每 9 秒自动切换下一张背景（`site.ts` 的 `BANNER_AUTOPLAY_MS`）；悬停 banner 时暂停、标签页隐藏时跳过、`prefers-reduced-motion` 下完全不启动；手动切换与自动轮播共用原有 `applyBanner` + token 机制，不会出现图文错位。
- **今日花签彩蛋**：点击首页头像，在摇摆动效之外翻出「今日花签」浮动卡片；以本地日期做确定性散列，一天一签、刷新不变；中英各 14 支签文（`site.ts` 顶部 `I18N.flowerSigns`）；卡片 9 秒自动消失，点击可关闭。
- **giscus 文章评论（已启用）**：中文与英文文章页底部新增「评论 / Comments」区；按页面语言传 zh-CN / en，按站点明暗主题自动选 `light` / `dark_dimmed` 皮肤，切换明暗时已加载的评论框同步换肤；数据存 GitHub Discussions。参数已填（repoId `R_kgDOWkXNdA` / categoryId `DIC_kwDOWkXNdM4DOkWC`），本地 preview 实测 iframe 正常加载。
- **留言箱（Twikoo，待启用）**：新增 `/guestbook/` 与 `/en/guestbook/` 路由（「给作者的话 · 亲爱的访客，有什么想对作者说的吗？欢迎留言。」）；访客无需注册，填笔名 + 邮箱即可留言；后台记录内容、时间、笔名、邮箱与 IP（IP 仅站长可见，页面有隐私说明）。后端部署并把地址填入 envId 前显示部署指引占位。
- **统一配置**：`src/data/comments.ts` 集中管理 giscus 与 Twikoo 参数；填好参数重新构建即自动启用，无需改组件。顶栏与移动抽屉新增「留言 / Guestbook」导航入口。
- 无新增 npm 依赖（giscus / Twikoo 均为运行时 CDN 加载）；新增 `.post-comments` / `.comment-setup-hint` / `.guestbook-*` / `.flower-sign` 样式（global.css 末尾「v2」段落）。

### 启用评论 / 留言的待办（一次性，站长操作）

1. ~~giscus：开启 Discussions、安装 giscus App、生成并填入 repoId / categoryId~~ **已完成**（2026-12-28）。
2. Twikoo：按官方文档部署后端（如 Vercel + MongoDB Atlas 免费层）→ 把后端地址填入 `twikooConfig.envId` → 重新构建。

### 发布信息

- 线上地址：https://3913021595.github.io/（已部署第 2 版）
- 仓库：https://github.com/3913021595/3913021595.GitHub.io
- 分支：main
- 版本：第 2 版（标签 `v2`，功能提交 `df4588a2bdbedae46b5f3d1f86c29f184098b4e3`）
- 功能提交信息：`feat: 新增 Banner 自动轮播、今日花签彩蛋、giscus 文章评论与留言箱（Twikoo）`

### 验证结果（本地，2026-12-28）

- Astro 检查：52 个文件，0 错误、0 警告、0 提示。
- 构建：62 个页面（中文 31 + 英文 31）；Pagefind 索引 5 篇中文文章、2022 词（留言箱/英文页不进索引，符合预期）。
- 构建产物抽查：中英留言箱页面（引导语、Twikoo 占位、导航「留言/Guestbook」、语言切换目标 `/guestbook/` ↔ `/en/guestbook/`）、中英文章页评论区与 giscus 占位均存在。
- 浏览器验收（Chrome，preview :4321）：banner 20 秒自动前进 2 张、标题计数同步；今日花签卡片出现并可关闭；留言箱页面正常；文章页 giscus iframe（giscus.app/zh-CN/widget）真实加载，显示「0 条评论 / 使用 GitHub 登录」空状态，明暗切换时评论框同步换肤（浅色/深色截图均确认）。
- 线上验收（推送部署后，Chrome 实测）：`/`、`/guestbook/`、`/en/guestbook/`、`/posts/linear-sieve/`、`/en/posts/linear-sieve/` 均 HTTP 200；首页含「留言」导航；文章页 giscus iframe 线上正常加载（zh-CN 界面、0 条评论空状态）；`/guestbook/` 显示 Twikoo 指引占位与「留言」导航高亮。Twikoo 后端部署并填入 envId 后需复测真实留言组件。
