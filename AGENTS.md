# AGENTS.md · 绯夜花信维护指南

> 最后核对：2026-12-28  
> 面向：后续维护这个博客的人，以及接手工作的 AI coding agent。  
> 先读本文件，再读根目录的 [`README.md`](README.md)。如果文档和代码不一致，**以代码为准，并回来更新本文件**。

## 1. 文档的目的与维护规则

- 这份文件记录项目的真实结构、容易踩的坑、素材来源、部署方式和发布流程，目标是让新的维护者不用重新摸索。
- 改动以下内容后，必须同步更新本文件：目录结构、依赖/命令、首页组件、路由、数据结构、图片生成流程、GitHub Actions、仓库名或域名、代理/发布方式。
- 不要在本文件、源码或提交记录里写入密码、GitHub Personal Access Token、Cookie、API Key 等秘密。
- 发布前的最后一次验证结果写在本文「测试与验收清单」里；如果之后有改动但没重新验收，不要直接把旧结论当成当前结论。
- 每次发布后同步更新 `log.md` 与 `states.json`：**它们只记录当前最终状态**（版本号、标签、提交、验证结果、已完成功能），**不要写过程流水或保留历史版本段落**；版本号与 Git tag 保持一致。同步提交到 GitHub 的完整步骤见 §21（含推送前提醒用户开启 VPN）。

## 2. 项目概览与线上状态

- 博客名：**绯夜花信**（FEIYE HUAXIN）
- 定位：个人博客 / 算法题解 / 学习笔记 / 二次元与新中式视觉。
- 作者侧栏署名：**容易出覅吃**（注意：B 站公开账号的昵称是 **容易出覅好吃**，多一个「好」字。这是两个不同的字段，不要擅自统一。）
- 作者简介：**大二菜鸟ACMer**
- IP 属地：**辽宁**
- 邮箱：**3913021595@qq.com**
- 线上地址：<https://3913021595.github.io/>（已开启 Enforce HTTPS）
- GitHub 账号：**3913021595**（不是 `RYCFC`；`RYCFC` 只是仓库名的一部分）
- GitHub 仓库：<https://github.com/3913021595/3913021595.GitHub.io>
- 仓库名大小写规范：GitHub 会提示 `3913021595.GitHub.io`，本地 `origin` 已使用这个规范地址。GitHub Pages 域名始终是小写 `3913021595.github.io`。
- 默认分支：`main`
- 当前发布基线：**第 4 版，标签 `v4`（功能提交 `b584447`），已推送并由 GitHub Pages 部署上线**：点击飘落花瓣原地绽放成完整五瓣桃花；此前第 3 版已上线归档页写作日历热力图，第 2 版已上线 Banner 自动轮播、今日花签彩蛋、giscus 文章评论（已启用）、留言箱（Twikoo，占位待部署后端）。
  - 第 0 版（标签 `v0`，提交 `46f07800e935d0b15828015be7c0b1fd6b3ed756`）：新版首页、可切换背景横幅、个人兴趣栏、初始博客功能、GitHub Pages 工作流。
  - 第 1 版（标签 `v1`，功能提交 `6227059`）：中英文界面切换（`/en/` 路由、顶栏/抽屉语言入口、界面文案字典、hreflang、英文横幅文案）。
  - 第 2 版（标签 `v2`，功能提交 `df4588a`）：Banner 自动轮播、今日花签彩蛋、giscus 文章评论、留言箱（Twikoo）。
  - 第 3 版（标签 `v3`，功能提交 `8f66423`）：归档页写作日历热力图（中英文，按月统计、颜色深浅表示）。
  - 第 4 版（标签 `v4`，功能提交 `b584447`）：点击飘落花瓣绽放完整桃花（五瓣桃花与金色花蕊、上层画布不挡点击、仅命中花瓣时拦截跳转、4.6s 生命周期、reduced-motion 静态绽放与再点移除）。
  - 第 2 版的评论/留言功能是「先上线占位、后补参数」：giscus 与 Twikoo 的参数填入 `src/data/comments.ts` 后重新构建即自动启用，无需改组件（见 §6.2）。
  - 标签不移动；已发布 tag 不回改，后续文档/维护提交在最新 tag 之后。

## 3. 目录结构与唯一真源

工作区根目录：`C:\Users\wangyue\Documents\Deep Seek`

| 路径 | 作用 | 是否进 GitHub |
| --- | --- | --- |
| `Git\` | **唯一规范仓库**。这就是要提交、推送、部署的仓库根目录，有 `.git`、分支 `main`、annotated 标签 `v0`、`v1`（当前 `v1`）。 | 是 |
| `feiye-blog\` | 本地开发/预览副本，带 `node_modules`、`dist`、`.astro` 等未入库产物。当前 `index.html` 预览也在这里。 | 内容与 `Git\` 同步；只有源文件对应部分会进 |
| `feiye-blog-design\` | 原创背景、头像裁切、用户图片原稿、图标原稿和设计生成脚本。**不在 GitHub 仓库内**。 | 否 |
| `deliverables\` | 交付压缩包：完整项目包与纯静态包。 | 否 |

**维护约定：**

1. `Git\` 是版本历史与 GitHub Actions 部署的唯一真源。`feiye-blog\` 只是带依赖的本地开发镜像。
2. 推荐直接在 `Git\` 中安装依赖并开发；如果为了使用现成的 `feiye-blog\node_modules` 而在 `feiye-blog\` 改动，提交前必须把同一批源文件同步到 `Git\`，并核对 `git -C Git status`。
3. **不要提交** `node_modules/`、`dist/`、`.astro/`、`__pycache__/`。仓库的 `.gitignore` 已忽略前三个。
4. 不要把 Git 仅用于本地记录的 `.git/config`（remote、代理）当成项目源码；它不会被提交。
5. 本文档要求 `Git\AGENTS.md` 与 `feiye-blog\AGENTS.md` 两份内容一致。

## 4. 技术栈与依赖

- Node.js：**24+**（Astro 7 要求 `>=22.23.4`；本项目用 Node `24.18.0` 验证）
- 框架：**Astro 7.5.3**，`output: 'static'`，`trailingSlash: 'always'`
- 包管理：npm（`package-lock.json` 为 lockfileVersion 3）
- 内容：Astro Content Collections（`glob` loader），支持 `.md` / `.mdx`
- Markdown 渲染：Astro 7 的 legacy unified 处理器，入口是 `@astrojs/markdown-remark` 的 `unified()`
  - `remark-math` + `rehype-katex` + KaTeX CSS
  - Shiki：`github-dark-dimmed`，`wrap: true`（代码块样式在 `global.css` 中有覆盖）
- 搜索：**Pagefind 1.6.0**，构建结束后运行；只索引带 `data-pagefind-body` 的文章页
- 其他：`@astrojs/mdx@8.2.1`、`@astrojs/rss@4.0.20`、`@astrojs/sitemap@3.7.8`
- 类型检查：`@astrojs/check@0.9.4` + `typescript@5.9.3`
- 前端交互：原生 TypeScript（`src/scripts/site.ts`，文件头有 `// @ts-nocheck`）与原生 CSS，没有 React/Vue
- 多语言：中文默认（根路径）+ 英文 `/en/` 前缀；界面文案集中在 `src/i18n/ui.ts`，组件通过 `lang` prop 取词；**文章正文不翻译**（详见 §6.1）
- 设计生成（本地可选工具，不是站点依赖）：Python Pillow + numpy；Node `@resvg/resvg-js` 已装在 `feiye-blog-design/node_modules`

注意：

- Astro 7 默认 Markdown 处理器是 Sätteri；本项目为了数学公式显式使用 `unified()`。若升级 Astro 后出现 `markdown.processor` 报错，先检查 `astro.config.mjs` 的 `unified({ remarkPlugins, rehypePlugins })` 写法。
- 内容集合 schema 的 `z` 来自 `astro/zod`，不是旧版从 `astro:content` 解构的 `z`。
- `package.json` 的 `build` 是 `astro build && pagefind --site dist`，**不要只跑 `astro build` 后就发布**，否则搜索索引可能与内容不同步。

## 5. 常用命令与本地开发

在项目根目录（`Git\` 或 `feiye-blog\`）执行：

```powershell
npm install
npm run dev        # 开发服务器，默认 http://localhost:4321
npm run check      # astro check，类型/内容检查
npm run build      # 构建 dist + Pagefind 搜索索引
npm run preview    # 预览构建产物
npm run sync:bili  # 手动同步 B 站公开快照
```

本机/沙箱注意：

- DSH 的终端里 Astro 遥测可能尝试写 `%APPDATA%\astro\Config` 导致 EPERM，先设置：

  ```powershell
  $env:ASTRO_TELEMETRY_DISABLED = "1"
  ```
- 如果 npm 缓存目录在 `%APPDATA%` 被拒绝，可设置工作区内的可写缓存：`$env:npm_config_cache = "<项目>\.npm-cache"`（用完记得清理，不要提交）。
- 搜索索引只有 `npm run build` 才生成。`npm run dev` 下点搜索会提示索引未就绪，这是预期行为；测搜索请用 `npm run preview` 或线上站点。
- 本机自动截图可用 Computer Use/Chrome；以前尝试从 DSH 的 shell 直接启动无头 Chrome 因沙箱命名管道权限失败，不要靠它做渲染测试。设计脚本 `resvg` 可离线出图。

## 6. 页面、路由与信息架构

`src/pages/` 下静态路由：

| URL | 文件 | 内容 |
| --- | --- | --- |
| `/` | `index.astro` | 新首页：品牌导航 + 可切换背景横幅 + 作者侧栏 + 置顶/文章流 + B 站区 |
| `/posts/` | `posts/index.astro` | 全部文章 + 分类筛选 + 标签索引入口 |
| `/posts/[slug]/` | `posts/[slug].astro` | 文章详情：标题区、目录、正文、标签、上下篇、相关文章、复制 Markdown |
| `/archives/` | `archives/index.astro` | 按年份归档时间线 + 写作日历热力图（中英文） |
| `/categories/` | `categories/index.astro` | 分类卡片 |
| `/categories/[category]/` | `categories/[category].astro` | 分类文章列表（中文路由） |
| `/tags/` | `tags/index.astro` | 标签云 |
| `/tags/[tag]/` | `tags/[tag].astro` | 标签文章列表（含 `C++` 这种需要 URL 编码的标签） |
| `/bilibili/` | `bilibili.astro` | B 站公开主页 / 快照展示 |
| `/friends/` | `friends.astro` | 友链 + 灵感来源（只有示例「林月物语」，其余待填） |
| `/guestbook/` | `guestbook.astro` | 留言箱：Twikoo 留言 + 隐私说明（envId 未填时显示部署指引占位，见 §6.2） |
| `/about/` | `about.astro` | 关于页（初版文案，含作者资料、兴趣、技术栈） |
| `/404.html` | `404.astro` | 自定义 404 |
| `/rss.xml` | `rss.xml.ts` | RSS 2.0 |
| `/robots.txt` | `robots.txt.ts` | robots + sitemap 地址 |
| `/sitemap-index.xml` | `@astrojs/sitemap` 生成 | 排除 `/404` |

其他说明：

- 旧版沉浸式 hero 组件 `src/components/HomeHero.astro` **仍在仓库里但不再被首页引用**。它对应的 `.hero` CSS、`site.ts` 里的旧 `scenes/applyScene` 逻辑也作为存档保留。不要误以为当前首页仍然使用四场景 hero。
- 没有 `/immersive/` 或 `/gallery/` 路由；原四张场景现在用来生成 banner、封面和设计存档。
- `public/favicon.svg` 是站点图标；`BaseLayout.astro` 里引用了它。

### 6.1 多语言（中文默认 + 英文 `/en/`）

- 参照参考站 <https://anoth3r.top/en/> 的做法：英文版只翻译**界面**（导航、标题、按钮、说明、`aria-label` 等），文章正文、分类名、标签名、B 站公开数据等**内容字段仍是中文**；英文列表与文章页用「中文」小标记说明正文语言。
- 英文路由与中文一一对应，统一 `/en/` 前缀：`/en/`、`/en/posts/`、`/en/posts/<slug>/`、`/en/archives/`、`/en/categories/`、`/en/categories/<url-encoded>/`、`/en/tags/`、`/en/tags/<url-encoded>/`、`/en/bilibili/`、`/en/guestbook/`、`/en/friends/`、`/en/about/`、`/en/404/`。中文路由保持原样（`/` 开头，**不要**改成 `/zh/`）。
- 文案字典：`src/i18n/ui.ts`。`zh` 对象是 key 的来源，`en: Record<UiKey, string>` 让 TypeScript 强制中英 key 一致；`t(lang)` 取字典，`fmt(template, { name })` 替换占位符。新增界面文案必须同时补 zh / en，再在组件里用 `T.key`。
- 语言切换：`Header.astro` 的 `.lang-toggle`（顶栏，显示 `EN` / `中文`）与移动抽屉里的 `.drawer-lang`；目标地址由 `switchLangHref(pathname)` 计算（同一页面的对应语言版本；404 特例 `/404.html` ↔ `/en/404/`）。它是普通 `<a>`，无 JS 也可用。
- `lang` 流：英文页面给 `BaseLayout` 传 `lang="en"`，Layout 设置 `<html lang="en">`、`og:locale`、`hreflang` 交替链接（zh-CN / en / x-default），再把 `lang` 传给 Header / Footer；`HomeBanner / HomeProfile / HomeFeed / PostCard / BilibiliSection` 接受 `lang` prop，`utils/posts.ts` 的 `postUrl / categoryUrl / tagUrl / formatDate` 接受可选的 `lang` 参数（默认 `zh`，中文页面行为不变）。
- 英文页面文件在 `src/pages/en/**`（对应中文页面的英文复制，复用同一批内容与组件）。新增页面或路由时必须同时补中文与英文版本，并回来更新本节。
- 英文文章页 `src/pages/en/posts/[slug].astro` **不传 `indexable`**，因此 Pagefind 只索引中文文章页；英文界面里搜索仍检索中文内容，结果会跳到中文文章页。不要把英文文章页设为 `indexable`，否则搜索会出现重复结果。
- 英文横幅标题 / 标签 / alt 在 `bannerTranslationsEn`（按 banner id 映射），作者英文简介与属地在 `src/data/site.ts` 的 `bioEn` / `locationEn`，友链可选英文介绍 `descriptionEn`（缺省回退中文）。英文界面标题在 `html[lang="en"]` 下改用 Georgia 衬线；英文导航较长，≤1120px 就收起主导航进抽屉（中文仍是 ≤900px）。
- 当前状态：已推送 `main`（提交 `6227059`）并由 GitHub Pages 部署上线；线上 `/` 已含 `EN` 语言按钮，`/en/` 返回 200 且为英文界面（见 §17）。

### 6.2 评论与留言箱（giscus + Twikoo，统一配置 `src/data/comments.ts`）

- **无新增 npm 依赖**：giscus 与 Twikoo 都是运行时从 CDN 动态加载的脚本；两套系统的参数集中在 `src/data/comments.ts`（`giscusConfig` / `twikooConfig`），页面把配置序列化成 `#giscus-config` / `#twikoo-config` 的 JSON script，`site.ts` 读取后注入。
- 文章页评论（giscus，存 GitHub Discussions）：
  - 中文 `/posts/<slug>/` 与英文 `/en/posts/<slug>/` 底部都有 `PostComments.astro` 渲染的评论区（标题「评论 / Comments」）。
  - 参数（repoId / categoryId）填齐时渲染 `#giscus-host`；`site.ts` 注入 `https://giscus.app/client.js`，`data-lang` 按 `<html lang>` 取 `zh-CN` / `en`，`data-theme` 按站点明暗取 `light` / `dark_dimmed`；`updateChrome` 里的 `syncGiscusTheme()` 在切换明暗时对已加载 iframe postMessage 换肤。
  - 参数为空时组件渲染中英文部署指引占位框（`commentsSetupHint`），不注入脚本。
  - **一次性启用步骤**：仓库 Settings 开启 Discussions → 安装 giscus App（<https://github.com/apps/giscus>）→ 在 Discussions 新建 Announcements 分类（只有维护者能开新帖，防灌水）→ 到 <https://giscus.app> 用仓库生成 repoId / categoryId → 填入 `src/data/comments.ts` → 重新构建。
  - **当前状态（2026-12-28）**：giscus 已启用——repoId `R_kgDOWkXNdA`、categoryId `DIC_kwDOWkXNdM4DOkWC` 已填入 `src/data/comments.ts`；本地 preview 实测文章页 iframe（`giscus.app/zh-CN/widget`）正常加载，显示「0 条评论 / 使用 GitHub 登录」空状态，明暗切换时换肤正常；线上（v2 部署后）同样实测通过。
- 留言箱（Twikoo，自部署后端）：
  - 路由 `/guestbook/` 与 `/en/guestbook/`（`guestbook.astro`）：「给作者的话」+ 隐私说明（留言记录内容/时间/笔名/邮箱，IP 仅站长后台可见）+ Twikoo 留言组件。访客无需注册，填笔名 + 邮箱即可留言。
  - envId 非空时 `site.ts` 从 jsdelivr（`twikoo@1.6`）加载 `twikoo.all.min.js` 并 `twikoo.init({ envId, el: "#twikoo-host", lang })`；envId 为空时显示部署指引占位框（`twikooSetupHint`）。
  - **一次性启用步骤**：按 Twikoo 官方文档把后端部署到 Vercel（免费）等平台（数据库用 MongoDB Atlas 免费层等）→ 把后端访问地址填入 `twikooConfig.envId` → 重新构建。Vercel / MongoDB 等账号与密钥由站长自行保管，**不要写进仓库**。
- 导航：顶栏与移动抽屉均有「留言 / Guestbook」入口（Header `links` 里 `key: "guestbook"`，编号 07，友链/关于顺延为 08/09）；`active="guestbook"` 高亮。
- 维护提示：giscus 数据在 GitHub Discussions（可在仓库 Discussions 页管理/删帖）；Twikoo 数据在其后端（管理面板需登录后端部署时设置的管理员密码）；两者都**不在本仓库**，换后端/换仓库时要考虑数据迁移。

## 7. 首页结构与交互（重点）

入口 `src/pages/index.astro` 的渲染顺序：

```text
BaseLayout
 └─ section.home-stage#top[data-petal-host]
     ├─ canvas#petal-canvas            桃花花瓣
     ├─ HomeBanner                    背景横幅
     ├─ div.home-layout
     │   ├─ HomeProfile               左侧作者名片
     │   └─ HomeFeed                  右侧置顶文章 + 文章列表
     └─ (下方) BilibiliSection        B 站公开资料/视频
```

### 7.1 可切换背景横幅（HomeBanner.astro + banners.ts + site.ts）

- 位置：紧跟在顶部 `.site-header`（「绯夜花信」品牌导航）之后、`.home-layout` 之前。宽度与双栏布局一致 `min(1250px, 100% - 72px)`。
- 桌面 `aspect-ratio: 5 / 2`；`<=760px` 改为 `16 / 9`、圆角 22px。
- 10 张背景都预裁为 **2400×960 WebP**，存放在 `public/assets/banners/`。数据在 `src/data/banners.ts`，每项字段：`id`、`name`、`tag`、`src`、`alt`。
- 当前 10 张的顺序（下标 0–9）：

  | 下标 | id | 显示名 | 标签 | 来源 |
  | --- | --- | --- | --- | --- |
  | 00 | `chixiao` | 赤霄花月 | 原创场景 | 本站原创 |
  | 01 | `zhuqiang` | 朱墙月洞 | 原创场景 | 本站原创 |
  | 02 | `qianling` | 千灯夜巷 | 原创场景 | 本站原创 |
  | 03 | `zhumo` | 宣纸朱墨 | 原创场景 | 本站原创 |
  | 04 | `genshin-moon-song` | 空月之歌 | 原神 | 用户提供群像图 |
  | 05 | `genshin-starlight` | 星夜彼方 | 原神 | 用户提供星夜图 |
  | 06 | `hutao-sofa` | 胡桃 · 闲坐 | 胡桃 | 用户提供 H2 |
  | 07 | `hutao-bubble` | 胡桃 · 泡泡 | 胡桃 | 用户提供 H3 |
  | 08 | `hutao-closeup` | 胡桃 · 近影 | 胡桃 | 用户提供 H1 |
  | 09 | `hutao-official` | 胡桃 · 立绘 | 胡桃 | 用户提供官方立绘 |

- DOM/ID：`#home-banner[data-banner-host]`、`.banner-viewport#banner-viewport`、两个交叉淡入图层 `#banner-layer-a` / `#banner-layer-b`、`#banner-prev` / `#banner-next`、`.banner-dot[data-banner-index]`、`#banner-tag`、`#banner-name`、`#banner-current`、`#banner-data`（JSON 数据，set:html）、`#banner-live`（aria-live）。
- 交互（`site.ts` 的 banner 部分）：
  - 点击图片、上一张/下一张箭头、圆点都可以切换；`#home-banner` 聚焦时 `←` / `→` 也可切换。
  - 用双层 `<img>` 交叉淡入 (`opacity .72s`)；`bannerToken` 防止快速连点把旧图的 load 回调应用到新状态。
  - **重要**：标题、标签、计数、圆点 active、`localStorage` 写入都放在 `reveal()`（图片真正显示后）里，**不要**提前到 `applyBanner` 开头，否则快速切换会出现图与文字不同步。
  - 选中下标存在 `localStorage["feiye-banner-index"]`，默认 0；页面 boot 时读取并 `applyBanner(saved,{instant:true})`，随后预热全部图片。
  - 自动轮播：`site.ts` banner 段的 `BANNER_AUTOPLAY_MS`（当前 9000ms）每 9 秒前进一张；banner 上悬停（pointerenter/leave）时暂停；`document.hidden` 时跳过该 tick；`prefers-reduced-motion` 下完全不启动（`reduceMotion change` 时会重算启停）。手动切换（箭头/圆点/键盘）与自动轮播互不冲突（复用同一 `applyBanner` 与 token 机制）。
- CSS：`global.css` 末尾「homepage background banner」段落。箭头/圆点/计数/标签是 z-index 4–7，遮罩 `.banner-overlay` z-index 2。小屏隐藏 dots，显示两侧箭头与计数。
- 已知取舍：banner 图片是 2400×960 的预裁成品，**不是**运行时用 object-position 裁原图。要新增/调整构图改 `scripts/make_banners.py` 的 `focus_y`，或准备一张同样尺寸的新 WebP 并在 `banners.ts` 加条目。

### 7.2 作者侧栏（HomeProfile.astro）

- 作者信息统一来自 `src/data/site.ts` 的 `siteConfig.author`：
  - `penName` 容易出覅吃
  - `bio` 大二菜鸟ACMer
  - `email` 3913021595@qq.com
  - `location` 辽宁
  - `avatar` `/assets/avatar-author.webp`
  - `avatarSmall` `/assets/avatar-author-256.webp`
  - `bilibiliUrl` 从 `src/data/bilibili.json` 的 `profile.spaceUrl` 读取
- 头像：`#avatar-button` button，内含 `.avatar-halo`、`.avatar-inner > img`、`.avatar-ring-dot`。点击：
  - JS **不跳转**；加 `.is-wobbling` 触发 `.avatar-inner` 的 `avatarWobble` 关键帧（rotate ±约12° + 平移 + 轻缩放，总时长 .95s），重复点击可重触发。
  - `animationend` 和 1150ms 的 fallback timer 都会移除 class。
  - **今日花签**（点击头像同时触发，`site.ts` 的 `showFlowerSign`）：以本地日期字符串做确定性散列，一天一签、刷新不变；中英各 14 支签文在 `I18N.flowerSigns`（文案改这里，中英都要改）；卡片 `.flower-sign` 跟随头像定位、9 秒自动消失、点击卡片可关闭；reduced-motion 下仍显示（过渡由全局降级压平）。
  - `prefers-reduced-motion: reduce` 下关闭动画与 halo 呼吸。
  - 别把按钮改成链接；若需要跳转，另做。
- 社交图标：B 站图标 → `siteConfig.author.bilibiliUrl`（外链新窗口）；信封 → `mailto:3913021595@qq.com`；RSS → `/rss.xml`。只有三个可见图标，没加 GitHub 图标。
- 统计：`index.astro` 把 `posts.length`、分类数、标签数传给 HomeProfile，分别链接 `/posts/`、`/categories/`、`/tags/`。当前 5 篇文章、3 个分类、13 个标签。
- 菜单：首页（active 渐变）、时间轴、文章、友链、关于。均链接现有路由。
- **个人兴趣栏**（用户指定只展示图标 + UID + LV，不显示名称/段位/战绩）：
  - 数据硬编码在 `HomeProfile.astro` 的 `gameInterests` 数组：

    ```ts
    { name: "原神", uid: "349334483", level: 55, icon: "/assets/games/genshin.webp" }
    { name: "暗区突围", uid: "12816463725", level: 30, icon: "/assets/games/arena-breakout.webp" }
    ```

  - 可见结构：图标 `<img class="game-icon" alt="…游戏图标">` + `UID <b>…</b>` + `LV <strong>…</strong>`。图标带 `title`/`alt` 供 hover/无障碍识别游戏名称。
  - 改 UID/LV/图标只改这个数组和对应 WebP；游戏名不在界面可见文字中出现，别误加多余字段。
  - 当前图标来源于 App Store 官方图标（Apple iTunes lookup，原图 512×512 JPEG，保存在 `feiye-blog-design/reference/*-app-icon.jpg`），已转换 `public/assets/games/*.webp`。游戏图标/角色插画版权归原方。

### 7.3 置顶文章与文章列表（HomeFeed.astro）

- 数据来自 `getPublishedPosts()`（`src/utils/posts.ts`）：过滤 `draft`，按 `pinned` 优先、`publishedAt` 降序排序。
- `pinned = posts.filter(p => p.data.pinned)`；`regular = 其余`。置顶块使用 `.story-card.is-featured`，正文块使用 `.story-card`，`regular` 第 2/4/6… 项（index 奇数）加 `.is-reversed` 实现封面在右的左右交替。
- 每项展示：封面 `post.data.cover ?? "/assets/chixiao.webp"`、分类、日期（`formatDate` → YYYY.MM.DD）、字数、预计分钟、标题、摘要、前 2 个 tags、`more...`。
- 标题换行使用 `word-break:auto-phrase; text-wrap:wrap`。置顶示例原标题过长出现「思/考」被拆，因此已将示例文章标题改为「写在开站：把思考写成花」。修改标题后看桌面截图，避免单字孤行。
- 封面是真实 `<img>` 2400? 实际封面 1200×760；卡片容器 16:9 左右，用 `object-fit:cover`。
- 首页的 B 站区仍是全局 `BilibiliSection`，在 `.home-stage` 后；不要误以为首页只有文章没有 B 站。

### 7.4 桃花花瓣（Canvas）

- `HomeHero.astro` 旧实例和当前 `index.astro` 的 `.home-stage[data-petal-host]` 都可以作为花瓣舞台。`site.ts` 中 `hero = $("[data-petal-host], .hero[data-home-hero]")`。
- `#petal-canvas` 在 `.home-stage` 内，绝对定位覆盖整个 stage（z-index 2；内容 z-index 3+）。花瓣从 stage 顶部飘到底部。
- 参数：`palettes.dark/light`，粒子数量 `clamp(32, area/21000, 82)`，`prefers-reduced-motion` 时只绘制静态一帧，`visibilitychange`/resize 处理暂停和重算。
- **点击花瓣绽放桃花**（`bloomNearestPetal` / `drawBlossom` / `renderBlooms`）：
  - JS 在 `#petal-canvas` 后动态插入 `#petal-bloom-canvas`（样式在 `global.css` 紧邻 `#petal-canvas`：`z-index:8`、`pointer-events:none`、`aria-hidden`）。飘落花瓣仍在下层 z-index 2，绽放的完整桃花画在上层画布（显示在卡片/Banner 上方，永不挡点击）。
  - 在 `hero` 上以**捕获阶段**（`addEventListener("click", ..., true)`）监听点击：仅当点击位置命中半径 `max(22, size*2)` 内最近的飘落花瓣时，才 `preventDefault()` + `stopPropagation()`（避免点到卡片拉伸链接热区直接跳走），随后该花瓣替换为顶部新花瓣、原位置生成一朵五瓣桃花（复用 `petalPath` + 金色花蕊/花药 + 扩散环与微粒）；**未命中花瓣时不做任何拦截**，链接/按钮/卡片/轮播点击照常。
  - 生命周期 `BLOOM_LIFE = 4.6s`（约 0.68s 展开 + 停留微旋 + 末尾 1.15s 淡出），同时最多保留 16 朵；画布每帧在 `renderBlooms` 中清空重绘。
  - `prefers-reduced-motion` 下：直接静态绘制完全绽放的花（无扩散环、微粒、旋转/浮动），不自动消散，**再点一次该花朵即可移除**；切换明暗主题时绽放花同步换色并在 reduced-motion 下重绘；resize 重播种时清空绽放花。
- **注意**：`const isHome = Boolean($(".hero[data-home-hero]"))` 现在只表示「旧 immersive hero 页面是否存在」，在新首页为 false；花瓣初始化在 boot 里由 `if (hero && canvas && ctx)` 决定，不是由 `isHome` 决定。修改这里不要误删新首页花瓣。
- `scenes` 四场景 / `applyScene` / `chooseTheme` 仍供 header 主题切换与旧 hero 存档使用：新首页没有 `.hero[data-home-hero]`，主题按钮走 `chooseTheme()`，只改颜色，不换新 banner。
- `chixiao-mobile.webp` 只在旧 `applyScene` 的移动分支使用，新 banner 当前未引用它。

## 8. 主题、状态与 localStorage

- 服务端默认 `<html data-tone="light" data-scene="zhumo">`、`<body data-tone="light" data-scene="zhumo">`；`BaseLayout` 的 inline head 脚本在首帧前恢复主题，避免闪烁。默认主题是**亮色暖白**（沿用旧场景 id `zhumo` 的 accent）。
- `site.ts` 的 `scenes`：`chixiao`（dark，accent `#ffb38f`）、`zhuqiang`（dark，`#ffd29b`）、`qianling`（dark，`#ffc185`）、`zhumo`（light，`#9d1b36`）。新首页只使用其 tone/accent；旧四场景切换按钮已不在首页 DOM。
- 主题切换按钮 `#tone-toggle`：亮→暗用 `lastDark`（默认 `chixiao`），暗→亮固定 `zhumo`；状态通过 `body/root.dataset.tone` 和 CSS 变量 `--accent` 生效。
- `localStorage` 键：
  - `feiye-scene`：当前整体主题对应的场景 id（默认 `zhumo`）。
  - `feiye-last-dark`：上次暗色主题 id（默认 `chixiao`）。
  - `feiye-banner-index`：首页横幅下标（默认 0）。
- 恢复默认外观：清掉上述三个 localStorage 键并刷新。当前主题只持久化在前端浏览器，不影响服务端渲染。
- 首页 `.home-stage` 有一组自己的 CSS 变量 `--home-ink / --home-muted / --home-faint / --home-accent / --home-accent-deep / --home-heading / --home-line / --home-card / --home-card-border / --home-card-shadow / --home-bg / --home-dot / …`，亮色默认写在 `.home-stage{}`，覆盖写在 `body[data-tone="dark"] .home-stage{}`。改新首页配色主要动这里，不要动到旧 hero 变量。

## 9. 内容系统与写作规范

- Schema：`src/content.config.ts` 使用 `defineCollection` + `glob({ base: "./src/content/posts", pattern: "**/*.{md,mdx}" })`，字段：

  | 字段 | 类型 | 说明 |
  | --- | --- | --- |
  | `title` | string ≥1 | 文章标题 |
  | `description` | string ≥1 | 列表/SEO/摘要 |
  | `publishedAt` | coerce date | 必填，YYYY-MM-DD 即可 |
  | `updatedAt` | coerce date optional | 填写且与发布日期不同才显示更新 |
  | `category` | string default 随笔 | 单分类；中文路径 |
  | `tags` | string[] default [] | 多标签 |
  | `pinned` | boolean default false | 置顶（首页单独大卡片） |
  | `draft` | boolean default false | 草稿不生成页面、不进列表 |
  | `cover` | string optional | 封面 URL；首页不填回退 `/assets/chixiao.webp` |

- 示例 frontmatter 已在 `README.md`；五篇示例文章的 `cover` 均指向 `/assets/covers/<slug>.webp`。
- 文件名即 slug：`src/content/posts/hello-feiye.md` → `/posts/hello-feiye/`。`postSlug()` 会去掉可能的 `.md/.mdx` 后缀。
- 正文一级标题 `#` 留给页面标题，正文从 `##` 开始；`headings` 深度 2–4 进入桌面右目录与移动折叠目录。
- 数学：行内 `$...$`、块级 `$$...$$`（remark-math + KaTeX）。代码块用三反引号 + 语言名，Shiki 高亮；`site.ts` 在 `.prose pre` 里插入 `复制代码` 按钮（客户端 DOM 插入，不是静态 HTML 自带）。
- 「复制 Markdown」按钮 `#copy-markdown` 的来源是 `post.body` 序列化进 `<script type="application/json" id="markdown-source">`，由 `site.ts` 解析复制；隐藏/移除这个 script 会使按钮失效。
- 字数/阅读分钟：`readingStats(body)` 粗估，CJK 字符 + 英文数字词计数，`ceil(words/330)` 最少 1 分钟。仅展示用途。
- 排序/聚合/相关文章：`getPublishedPosts / collectCategories / collectTags / groupPostsByYear / relatedPosts` 都在 `src/utils/posts.ts`。分类、标签的 URL 用 `encodeURIComponent`，中文目录由 Astro `getStaticPaths` 生成。
- 五篇示例文章（内容为演示排版用，发布前可替换或删除）：
  - `hello-feiye.md`：置顶，随笔，标题「写在开站：把思考写成花」
  - `linear-sieve.md`：学习笔记/数论，代码块多
  - `binary-search-answer.md`：算法题解/二分，含块级公式
  - `zero-one-knapsack.md`：算法题解/DP，含公式与表格
  - `problem-solving-template.md`：学习笔记/题解写作
- 目前 Tag 有 13 个、分类 3 个（算法题解 2、学习笔记 2、随笔 1）。增删文章会自动改变这些页面数量。文章列表页 `/posts/` 没做独立分页，量少时直接全量展示；如果未来文章很多，需要加分页或加载更多。
- 关于页、友链页的部分文案是初版/示例；友链目前只加了一条「林月物语」作为灵感来源，其余待填。编辑入口：`src/pages/about.astro`、`src/pages/friends.astro`、`src/data/friends.ts`。
- 多语言：文章正文目前只有中文，**没有**自动翻译；英文页面只是界面英文（见 §6.1）。不要误以为英文文章页会翻译正文；要真正的英文文章需要单独维护译文（当前未实现）。

## 10. 模板、组件与客户端交互

组件（`src/components/`）：

- `Header.astro`：全局顶部悬浮玻璃胶囊导航（首页/文章/归档/分类/标签/B站/友链/关于）、搜索按钮、明暗切换、移动端菜单按钮、搜索 popover；`active` 来自各页 BaseLayout/页面参数。它还有 `data-pagefind-ignore`。
- `Footer.astro`：品牌、版权、RSS/归档/关于链接。
- `BrandMark.astro`：五瓣桃花 SVG 品牌标志。
- `PageIntro.astro`：内页暖色/暗色渐变头部。
- `HomeBanner.astro`、`HomeProfile.astro`、`HomeFeed.astro`：新首页三块。
- `PostCard.astro`：文章列表/分类标签/相关文章共用小卡（`.note-card`），不使用封面图；`HomeFeed` 用的是新 `.story-card`，两者样式不同。
- `BilibiliSection.astro`：B 站资料卡+视频卡，首页与 `/bilibili/` 共用；`standalone` prop 决定标题显示与小字。
- `HomeHero.astro`：旧 immersive hero 归档组件，目前无页面引用。

BaseLayout (`src/layouts/BaseLayout.astro`) 的主要职责：

- import `src/styles/global.css`（含 KaTeX CSS 也在 Layout 中 import）。
- `<html data-scene/data-tone>` + inline 首屏主题恢复脚本。
- 注入 `<Header active isHome>` 与 `<Footer>`，`<main id="main-content">`；文章页传 `indexable` → `<main data-pagefind-body>`；非文章页 body 带 `data-pagefind-ignore="true"`。
- inline body 复制 root 主题到 body，`meta name="author"`、canonical、OG/Twitter 元数据、RSS link、favicon。
- 结尾加载 `<script> import "../scripts/site.ts"; </script>`；返回顶部按钮 `#back-to-top`；请保留 `data-petal-host` 的舞台。
- Props：`title`、`description`、`active`、`isHome`、`indexable`、`image`（默认 `/assets/covers/hello-feiye.webp`）、`lang`（`zh` | `en`，默认 `zh`）。

`src/scripts/site.ts` 负责的客户端功能（不要在这些功能同时改坏）：

1. 旧 hero 场景切换（legacy）与整体主题 `chooseTheme`；`#tone-toggle` / `updateChrome`。
2. 新首页 banner（`#home-banner`，独立于旧 scenes，详见 §7.1）：含 9 秒自动轮播（悬停暂停 / 隐藏跳过 / reduced-motion 不启动）。
3. Canvas 花瓣（`#petal-canvas`）与点击花瓣绽放桃花（`#petal-bloom-canvas`，见 §7.4）。
4. 移动抽屉（`#mobile-drawer`、`#menu-toggle`、`[data-close-drawer]`、`#drawer-close`）；`body.drawer-open` 锁滚动，Esc 关闭。
5. Pagefind 搜索（`#search-toggle` / `#search-pop` / `#search-input` / `#search-results` / `#search-msg`）；`Ctrl/⌘+K` 或 `/` 打开，Esc 关闭；懒加载 `/pagefind/pagefind.js`（带 `/* @vite-ignore */`）。动态渲染 `data.meta.title` 与 `data.excerpt`，结果最多 6 条。开发模式未 build 时提示索引未就绪。
6. 复制代码、复制 Markdown、`flashLabel`；剪贴板优先 `navigator.clipboard`，降级为 textarea+execCommand。
7. 阅读进度 `#reading-progress`、目录滚动高亮 `.toc-link`（按标题 id，阈值 top<=150）、`#back-to-top`。
8. 头像摇摆动效与「今日花签」卡片（见 §7.2）。
9. `announce`/`#scene-live` aria-live。
10. 评论/留言加载器（见 §6.2）：giscus（文章页 `#giscus-host` + `#giscus-config`，含 `syncGiscusTheme` 明暗换肤）与 Twikoo（留言箱 `#twikoo-host` + `#twikoo-config`）；配置为空时组件只渲染指引占位，这里什么都不做。

注意：`site.ts` 顶部 `// @ts-nocheck` 是历史选择。新增代码尽量写类型；如果去掉这行，要准备处理大量已有 DOM 类型问题并跑 `npm run check`。
- `site.ts` 里的动态界面文案（搜索提示、复制按钮、主题按钮 aria、横幅 live 文案等）集中在文件顶部的 `I18N` 对象中，按 `<html lang>` 选择中英文；改文案时中英文两处都要改。

## 11. 样式与设计系统

- 入口：`src/styles/global.css`，单个超大文件（顶部到末尾依次是：原型/旧 hero 基础样式、生产文章/归档/关于/404样式、首页双栏样式、新首页 banner + 个人兴趣）。**后面的规则覆盖前面的规则**；改前用 `grep` 查重复选择器。
- 页面字体只用系统字体栈：`STKaiti/KaiTi`（大标题、手写感）、`STZhongsong/Noto Serif SC`（标题正文）、`Microsoft YaHei`（UI/正文无衬线）、`Georgia`（数字/英文小标）。没有联网字体依赖。生成脚本额外用 Windows 字体文件。
- 全局主题在 `body` 上：`--ink / --muted / --faint / --page / --card-bg / --card-border / --header-bg / --accent / --line / --tag-* / --wash` 等；`body[data-tone="light"]` 切换暖色，`body[data-tone="dark"]` 暗酒红。
- 新首页私有变量在 `.home-stage`（`--home-*`）；修改亮色只改 `.home-stage`，暗色只改 `body[data-tone="dark"] .home-stage`。
- 全站响应式断点（大致）：`1160px`（首页双栏变窄）、`1050/1080px`（文章目录变折叠等）、`960px`（首页改单列，侧栏在文章上方）、`900px`（顶部主导航隐藏→抽屉，文章网格2列）、`760px`（手机：banner 16:9、卡片纵向、侧栏宽100%）、`420px`（小手机）。改布局务必在 1680×~1000 desktop 与 430px 宽手机下实测。
- Banner 桌面 5:2、手机 16:9；`banner-caption` 字号 desktop 41px / mobile 27px；dots 在手机隐藏，箭头保留。
- 动效：`prefers-reduced-motion: reduce` 全局把 animation/transition 压到 0.001ms，并单独关闭 avatar halo/wobble。新增动画要遵守同样降级。
- 常用 CSS class：`.note-card`（PostCard）、`.story-card`（HomeFeed）、`.profile-panel`、`.home-banner`、`.bili-section`、`.video-card`、`.prose`（文章正文排版）、`.toc-desktop/.mobile-toc`、`.page-head/.post-head`。具体以 CSS 为准。

## 12. 图片与素材生成管线

### 12.1 目录约定

- 站点可访问的资源：`Git/public/assets/…`（或开发镜像 `feiye-blog/public/assets/…`）。
- 设计源稿：`feiye-blog-design/`（**不在 GitHub 仓库**；离线保存原图、SVG、生成脚本）。
- 原参考图：`feiye-blog-design/reference/`；用户提供背景原图在 `reference/user-provided/`。
- 文章取图：frontmatter `cover`；banner 取图：`src/data/banners.ts`；封面可由 `scripts/make_covers.py` 重生成。

### 12.2 原创场景（4 张桌面 + 1 张 mobile）

`public/assets/`：

| 文件 | 尺寸 | 当前用途 |
| --- | --- | --- |
| `chixiao.webp` | 2560×1440 | banner 素材原始稿（banner 目录另有 2400×960 成品）/ 封面素材 / 旧 hero |
| `zhuqiang.webp` | 2560×1440 | 同上 |
| `qianling.webp` | 2560×1440 | 同上 |
| `zhumo.webp` | 2560×1440 | 同上；也是旧 light 场景素材 |
| `chixiao-mobile.webp` | 1080×1920 | 旧 hero 移动端用；新首页 banner 不直接引用 |

原始 PNG、SVG、生成脚本与总览：

- `feiye-blog-design/src/generate_backgrounds.py`：5 个场景（`chixiao / zhuqiang / qianling / zhumo / chixiao_mobile`）的 SVG 生成、`@resvg/resvg-js` 栅格化；需要 Python Pillow/numpy、Node 与 `feiye-blog-design/node_modules/@resvg/resvg-js`。
- `feiye-blog-design/src/render_svg.cjs` 负责把 SVG 转成 PNG。SVG 源在 `feiye-blog-design/svg/`，PNG 成品在 `feiye-blog-design/backgrounds/`。
- `feiye-blog-design/src/make_overview.py` 合成 `overview.png/jpg`（设计总览，不是线上页面）。脚本里字体路径是 Windows `C:\Windows\Fonts`，换系统要改。
- 重新生成背景后，要重新运行 `scripts/make_banners.py` 和 `scripts/make_covers.py`，把结果同步到 `public/assets/` 并重新构建。

### 12.3 横幅 banners（10 张 2400×960 WebP）

- 输出：`public/assets/banners/*.webp`；生成脚本：`scripts/make_banners.py`。
- 读取来源：
  - 原创：`public/assets/{chixiao,zhuqiang,qianling,zhumo}.webp`
  - 用户图：`../feiye-blog-design/reference/user-provided/{genshin-key-visual.jpg,planet-night.jpg,hutao-sofa.jpg,hutao-bubble.jpg,hutao-closeup.jpg,hutao-official.jpg}`（原始参考，未提交到远程）
- 脚本对原图先按需裁底去水印（H2 100px、H3 64px、H1 130px、官方立绘 260px），再用 `ImageOps.fit(..., (2400,960), centering=(0.5, focus_y))`。当前 `focus_y` 见脚本 `ITEMS`（例如 chixiao .16、zhuqiang .36、zhumo .12、genshin .20、hutao-closeup .64）。改动焦点后重跑 `python scripts/make_banners.py`。
- 用户图片原稿版权归原作者/米哈游等原权利人；四张胡桃图底部快手水印已在裁剪中去除。**公开使用前确认授权**，不要把参考原图当站点原创素材。

### 12.4 头像

- 来源：用户提供第三张参考图（原 `avatar-reference.jpg`，1080×1920），裁切框 `(140, 300)-(760, 920)`，避开原图底部水印，输出 640×640 `feiye-blog-design/reference/avatar-final.png/jpg`。
- 站点：`public/assets/avatar-author.webp`（480×480 左右）与 `avatar-author-256.webp`，用于 `siteConfig.author.avatar` / `avatarSmall`。
- 若用户换头像：替换两个 WebP 即可，不必动组件；注意保持正方形与环形裁剪后的可读性。当前原图版权同样需确认。

### 12.5 游戏图标与文章封面

- 游戏图标：`public/assets/games/genshin.webp`、`arena-breakout.webp`；原图是 App Store 512×512 JPEG（`reference/genshin-app-icon.jpg`、`arena-breakout-app-icon.jpg`），来自 Apple iTunes 查询（CN 区：原神 trackId 1467190251，暗区突围 trackId 1505445106）。图标仅作识别用途，版权归腾讯/米哈游等。
- 封面：`public/assets/covers/{hello-feiye,linear-sieve,binary-search-answer,zero-one-knapsack,problem-solving-template}.webp`，1200×760；`scripts/make_covers.py` 基于原创场景生成并渲染文字（Windows STXINGKA/STKai 字体）。改标题/主题后重生成。示例文章 frontmatter 的 `cover` 已指向它们。
- 旧 `public/assets` 另有 `chixiao.webp` 等全尺寸原稿；不要为了省体积误删，旧 `site.ts` 的 `preload`/旧 banner 生成脚本和封面生成脚本会用到它们。

## 13. B 站集成与数据同步

- 目标 UID：**3546934027488030**（这是 B 站账号 UID；站点作者笔名/QQ 邮箱与它无关）。
- 快照文件：`src/data/bilibili.json`（已提交）。主要字段：
  - `uid`, `syncedAt`
  - `profile`: `name`（实际昵称「容易出覅好吃」）、`face/faceLocal`、`sign`、`level`、`vipLabel`、`fans`、`following`、`archiveCount`、`likes`、`spaceUrl`
  - `videos[]`: `bvid`, `aid`, `title`, `description`, `publishedAt`, `pubdate`, `duration`, `cover/coverLocal`, `category`, `url`, `stats{views,danmaku,likes,coins,favorites,shares,replies}`
  - `live`: `isLive`, `roomId`, `title`, `url`
  - `source.videoList`: 投稿列表来源；`warnings[]`: 技术提示（不会显示给访客）
- 当前视频（2 个，均为 12 秒）：
  - `BV1ihY265Eqc`（「最新视频来袭…」）
  - `BV1LaY26CE7J`（「第一支视频求三连！」）
- 当前 B 站 API 行为已踩坑：
  - `card` + `relation/stat` 可取得资料、粉丝数、关注数；`web-interface/view` 可逐条取视频详情。
  - `space/wbi/arc/search` 常有匿名风控（-352/-412）；`polymer/web-dynamic/v1/feed/space` 有时返回 0 条或 412。
  - 所以 `scripts/sync-bilibili.mjs` 是「尽力更新 + 缓存兜底」：A 试 WBI 签名 arc/search，B 公共 dynamic feed，C 用旧快照 + 种子 BVID (`SEED_BVIDS`) + `BILI_EXTRA_BVIDS`；每个 bvid 用公开 `view` 拉最新；`sharp` 下载头像/封面转 WebP 到 `public/bili/`。
  - 改 B 站 UID：同时改 `src/data/bilibili.json` 的快照（重新同步）、`site.ts`/`HomeProfile` 中的 `bilibiliUrl` 来源（目前 `siteConfig` 从 snapshot.profile.spaceUrl 取）、`sync-bilibili.mjs` 的 `SEED_BVIDS`/默认 UID，并更新本文件/README。
- 本地同步：`npm run sync:bili`。可覆盖 `BILI_UID`、`BILI_EXTRA_BVIDS`。公开接口不需要 Cookie/access_key；不要向仓库加入 B 站 Cookie。
- 线上自动同步：`.github/workflows/sync-bilibili.yml` 每 6 小时（UTC cron `17 */6 * * *`）和手动 `workflow_dispatch`，在 Ubuntu runner 上 `npm ci` → `npm run sync:bili` → 有变化就 `git add src/data/bilibili.json public/bili` 并 commit/push。`permissions: contents: write`。
  - **已知限制**：Actions 用默认 `GITHUB_TOKEN` 做的 commit 不会再次触发 push 事件，因此同步提交不一定自动触发 `Deploy to GitHub Pages`；B 站快照可能已更新在仓库但线上仍旧，需要手动 Run `Deploy to GitHub Pages`，或以后把两个 workflow 用 `workflow_run`/repository_dispatch 串联（改动需测试）。
  - 仓库需要 Actions 的 Workflow permissions 至少允许 Read and write（若同步 workflow 提交失败先检查 Settings → Actions → General → Workflow permissions）。
  - GitHub 对长时间无提交的公开仓库可能暂停定时 schedule；也可手动触发。
- 直播：`live` 字段已保留；当前账号没有直播间，`isLive=false`, `roomId=0`。UI `BilibiliSection` 有直播徽标条件但当前不显示。不要把「未实现实时直播/动态」说成已实现。

## 14. 搜索、RSS、Sitemap、SEO

- Pagefind 在 `npm run build` 最后执行。配置默认索引 `dist`。只有 `BaseLayout` 中 `indexable` 的页面（文章 `[slug].astro`）给 `<main data-pagefind-body>`；其他页 `body` 带 `data-pagefind-ignore`。最近索引：5 个文章页、约 2022 词（随内容变动）。
- `site.ts` 的 `loadPagefind()` 动态 import `/pagefind/pagefind.js`，所以**绝对根路径**。当前仓库名让线上站点在域名根路径；若把仓库改成项目路径（如 `username/other-repo`），搜索、图片、路由的根绝对路径都要全面改为带 base，不能只改 `astro.config.mjs`。
- `astro.config.mjs`：`site = process.env.SITE_URL || "https://feiye-huaxin.pages.dev"`；部署 workflow 会传 `SITE_URL=${{ steps.pages.outputs.origin }}`，线上 origin 即 `https://3913021595.github.io`。本地没设 `SITE_URL` 时 RSS/sitemap/canonical 会含占位域名 `feiye-huaxin.pages.dev`，属预期，不要误以为站点坏了。
- RSS：`src/pages/rss.xml.ts`，全部 published posts，按排序顺序；`robots.txt.ts` 输出 sitemap 地址；sitemap integration 排除 `/404`；`BaseLayout` 带 canonical、og、twitter、`meta name="author"`，默认 OG image `/assets/covers/hello-feiye.webp`（首页显式 `/assets/avatar-author.webp`）。
- 页面 markdown 输出通过 `astro:content` `render(post)`，`<Content/>` 正文在 `.prose`；`<script type="application/json" id="markdown-source">` 保存原始 body 用于复制 Markdown。
- 改路由/URL 时同步更新 `src/utils/posts.ts` 的 `postUrl/categoryUrl/tagUrl` 与所有手写 `<a href>`；文章页 `getStaticPaths` 用 `postSlug(post)`；`trailingSlash:'always'`，链接要带尾斜杠。

## 15. GitHub Pages 部署与 CI/CD

- 仓库：`https://github.com/3913021595/3913021595.GitHub.io`；账号名 **3913021595**；不要改成 `RYCFC/RYCFC.github.io`（那是错误假设，`RYCFC` 用户也不存在）。
- 本站按**域名根路径**配置，所以仓库必须是用户站点仓库 `<owner>.github.io`；当前 owner=3913021595，仓库名已是 `3913021595.github.io`（显示大小写 `GitHub.io` 无妨）。**若把仓库改名成 `RYCFC.github.io` 或普通项目仓库，会变成子路径，当前绝对路径会失效**。若确实要改名，先做全站 base 适配（`import.meta.env.BASE_URL` 与所有绝对链接/资源路径、Pagefind、RSS、sitemap、GitHub Actions 环境变量），再改名。
- `.github/workflows/deploy-pages.yml`：
  - `on: push: branches: [main]` + `workflow_dispatch`
  - permissions: `contents: read`, `pages: write`, `id-token: write`; concurrency group pages
  - jobs: `build`（checkout@v4 → setup-node@v4 Node24 cache npm → configure-pages@v5 id pages → `npm ci` → `npm run build` env `SITE_URL=${{ steps.pages.outputs.origin }}`, `ASTRO_TELEMETRY_DISABLED="1"` → upload-pages-artifact@v3 上传 `./dist`）→ `deploy`（deploy-pages@v4，environment `github-pages`）。
- GitHub Pages 已设为 **Source: GitHub Actions**，已开启 Enforce HTTPS，站点已实际可用：<https://3913021595.github.io/>。线上验证过 HTTP 200、首页包含 banner/作者/兴趣 UID、`/assets/banners/*.webp`、`/assets/games/*.webp`、`/pagefind/pagefind.js`、`/posts/linear-sieve/` 均可访问。
- 本机 `git -C Git remote -v` 应输出 origin `https://github.com/3913021595/3913021595.GitHub.io.git`（fetch/push）。GitHub 可能提示旧地址已移动；使用上面规范地址。旧错误 remote 曾为 `https://github.com/RYCFC/RYCFC.github.io.git`，已纠正。
- 发布流程（详细检查清单见 §21）：
  1. 改源文件；必要时同步 `Git/` 与 `feiye-blog/`；`npm run check`、`npm run build`、本地验证（见 §17）。
  2. 同步更新文档与状态：`AGENTS.md`、`README.md`（功能变化时）、`log.md`、`states.json`。其中 `log.md` / `states.json` **只保留当前最终状态**；`states.json` 的 `project.version` / `tag`、提交与验证结果要与当前 Git 一致。
  3. **推送前提醒用户开启 VPN**（本地代理 `http://127.0.0.1:12450`；系统代理可能未启用）。确认后再推；连接失败时不要把未推送当作已完成。
  4. 提交并推送 `main`；新版本打 annotated tag 并推送（第 N 版 ↔ `vN`，已发布 tag 不移动）：`git -C Git add -A` → `git -C Git commit -m "..."` → `git -C Git push origin main`，标签用 `git -C Git tag -a vX -m "..."`、`git -C Git push origin vX`。
  5. GitHub Actions → Deploy to GitHub Pages 绿灯；访问线上 URL 检查新内容。
- 若 GitHub Pages 首次构建失败：确认 Settings→Pages Source=GitHub Actions；确认仓库 Public；Actions 权限允许 `pages: write,id-token:write`；在 Actions 点 Re-run。
- 临时把 `SITE_URL` 设成本地域名时，构建产物里的 canonical/RSS 会变；默认部署 workflow 已自动取 Pages origin，一般不要在 workflow 手写错地址。

## 16. Git、代理、凭据与本机环境

- 规范 Git 仓库目录：`Git\`；`git -C Git status` 干净；`main` 跟踪 `origin/main`；现有 annotated tag：`v0`（初始版本，提交 `46f0780...`）、`v1`（中英文界面，功能提交 `6227059`）与 `v2`（第 2 版交互，功能提交 `df4588a`）；`git push origin main`、`git push origin v0`、`git push origin v1`、`git push origin v2` 均已成功。
- 本机终端直连 GitHub 的 HTTPS 曾 `Recv failure: Connection was reset`；开启 VPN 后系统代理为 `http://127.0.0.1:12450`，并且只在 `Git\.git\config`（local）里配置了：

  ```text
  http.sslbackend = openssl
  http.version = HTTP/1.1
  http.proxy = http://127.0.0.1:12450
  https.proxy = http://127.0.0.1:12450
  ```

  这些配置**不随仓库提交**。以后 `git push/fetch` 前先确保 VPN/本地代理在运行且端口没变；如端口变化，更新 local config（或在 `git -c http.proxy=...` 里临时传）。若不需要代理可 `git -C Git config --local --unset http.proxy` 与 `--unset https.proxy`。
- 若本机重新出现 `schannel: AcquireCredentialsHandle failed`（Git for Windows 的 TLS 后端问题），可临时用 `git -c http.sslBackend=openssl ...`；仓库已设 local 配置。不要把这些设置提交到 `.git/config` 以外的文件。
- GitHub 凭据由 Git Credential Manager/系统凭据管理；**仓库里没有也不应该有 PAT、密码或 .env**。不要把 token 发到聊天或提交。首次推送到新仓库如要求认证，用 GitHub 账号 `3913021595` 的浏览器授权或 Personal Access Token（repo 写权限）作为密码。
- 代理端口、VPN 状态、当前屏幕/浏览器窗口都是本机环境，不是项目源码。更新本文件时保留故障排查信息即可，不要把代理端口当成生产配置。
- 历史背景：GitHub 用户名一度被误写成 `RYCFC`，后来确认实际账号是 `3913021595`；新仓库初名 `RYCFC.github.io` 后改为 `3913021595.github.io`。不要再去推 `RYCFC` 那个 remote。

## 17. 测试与验收清单

代码/构建：

- `npm run check` 通过。最后一次（2026-12-29，点击花瓣绽放功能后）：`Result (52 files): 0 errors, 0 warnings, 0 hints`。
- `npm run build` 通过：最近产出 62 个静态 HTML 页面（中文 31 + 英文 31）；Pagefind 1.6 只索引 5 篇中文文章页（约 2022 词），英文页未进索引。
- 点击花瓣绽放验收（2026-12-29，本地与线上均实测通过，**第 4 版已上线**）：点击飘落花瓣后 `#petal-bloom-canvas` 出现五瓣桃花与金色花蕊，且在文章卡片封面上方完整可见；命中卡片热区的花瓣时不跳转、留在原页；未命中花瓣的点击不拦截（Banner 点击切图、明暗切换按钮正常）；约 4.6s 后绽放层画布非透明像素清零（自动消散）；本地浏览器控制台无报错。线上验证：线上首页 HTTP 200，线上 `/_astro/*.js` bundle 包含 `petal-bloom-canvas`；线上页面浏览器实测点击花瓣成功绽放桃花（画布非透明像素 1222）且地址未跳转。`prefers-reduced-motion` 未在浏览器工具中开启系统级仿真复测，仅代码路径保证静态直出与点击移除。
- 写作日历产物核对（第 3 版）：中文归档页 12 个月格子，1–10 月 `is-0`（0 篇）、11 月 `is-1`（1 篇）、12 月 `is-3`（4 篇）；英文归档页 Jan–Oct 0 posts、Nov 1 post、Dec 4 posts；图例「少/多」与 tooltip 正确。
- 第 2 版交互验收（Chrome，本地 preview :4321）：首页 banner 无操作等待 20 秒计数 01 → 03、标题同步（9 秒自动轮播正常）；点头像出现「✦ 今日花签」浮动卡片（摇摆动效同现，9 秒自动消失）；`/guestbook/` 显示「给作者的话」「亲爱的访客…」引导与 Twikoo 部署指引占位，顶栏出现「留言」导航；`/posts/linear-sieve/` 底部「评论」区 giscus iframe（`giscus.app/zh-CN/widget`）真实加载、显示「0 条评论 / 使用 GitHub 登录」空状态，点击 `#tone-toggle` 后 iframe 在浅色/深色间换肤正常。**Twikoo 后端部署并填入 envId 后需复测真实留言组件**（当前占位是预期行为，不是故障）。
- 站内链接/资源检查（Python 一次性脚本，解析 `dist` 全部 HTML 的 `href` / `src`）上次结果：2332 条站内链接 0 broken；60 个页面的 `.lang-toggle` 目标全部存在（中文 ↔ 英文对应页面）。`dist/assets/banners` 10 个 webp、`dist/assets/games` 2 个 webp 都存在。新增资源/路由后重新查。
- 线上验证（第 2 版推送后，2026-12-28）：`/`、`/guestbook/`、`/en/guestbook/`、`/posts/linear-sieve/`、`/en/posts/linear-sieve/` 均 HTTP 200；首页含「留言」导航与 `/guestbook/` 链接；文章页构建产物含 `#giscus-host` 与 repoId；浏览器实测线上文章页 giscus iframe 正常加载（zh-CN 界面、0 条评论空状态）；`/guestbook/` 显示 Twikoo 部署指引占位、「留言」导航高亮。线上地址均要求强刷（Ctrl+F5）避免旧缓存。
- 英文版验收：`/en/` 在 Chrome 桌面宽度（约 1680×1003）与窄窗口（约 754×911）下实际打开：英文导航、横幅英文标题/标签（如 Hu Tao · Lounging）、`中文` 切换按钮、移动抽屉（英文菜单 + 底部语言入口）正常；`/en/posts/linear-sieve/` 的界面英文、日期与字数格式英文、正文中文并带「中文」标记；`/en/about/`、`/en/posts/` 正常。已在 `/en/posts/linear-sieve/` 点语言按钮跳回 `/posts/linear-sieve/`，中文页显示 `EN` 按钮。**尚未**用真实手机/430px 视口复测英文页（本机无头截图被沙箱拦截），改移动端样式后请补测。
- 线上验证（推送后）：`https://3913021595.github.io/` 首页含 `EN` 语言切换链接；`https://3913021595.github.io/en/` 返回 HTTP 200，标题英文，出现 `Pinned Posts`、`中文` 切换链接与英文横幅（Moonlit Blossoms），文章正文仍为中文并带「中文」标记。若浏览器仍显示旧版，先强刷（Ctrl+F5）。
- 首页构建产物应包含：`data-banner-host`、`banner-dot`、`assets/banners/*.webp`；`容易出覅吃`、`大二菜鸟ACMer`、`3913021595@qq.com`、`IP 属地 · 辽宁`、`UID <b>349334483`、`UID <b>12816463725`、`assets/games/genshin.webp`、`assets/games/arena-breakout.webp`、`个人兴趣`。

浏览器人工验收（Chrome，通过 Computer Use；截图见 `screenshots/`）：

- 默认亮色首页：顶部导航、5:2 banner 与默认「赤霄花月」、箭头/圆点/计数、下方侧栏与置顶卡对齐；不因 banner 出现而挤出/遮挡。
- banner：点 `下一张` 从 01 赤霄→02 朱墙，图片、标题、标签、计数、active dot 同步（快速连点也不能文字/图片错位）；点击第一/第五/第七个圆点可看到对应图；用户发来的胡桃背景真实显示且无水印；刷新后记住所选下标。检查 `localStorage["feiye-banner-index"]`。
- 点 `#avatar-button` 一次：头像 `.avatar-inner` 左右摆动后回正；多次可重触发；不要触发导航。`prefers-reduced-motion` 下无动画。
- 兴趣栏：两个游戏图标，原神 UID 349334483 / LV 55，暗区 UID 12816463725 / LV 30，文本无缺字/溢出；移动端仍在侧栏下方。
- 暗色切换：`#tone-toggle` 切换后 body `data-tone` 与 `--accent` 生效，banner 仍保持之前选中的图片（banner 与主题彼此独立）。
- 手机（约 430px 宽）：顶部菜单按钮、banner 16:9、标题/计数不重叠、圆点隐藏、侧栏纵向堆叠；抽屉菜单可打开/关闭。
- 文章页：TOC 高亮、阅读进度、代码复制按钮、复制 Markdown、KaTeX 公式、表格、上下篇/相关文章正常；搜索（build+preview）能搜到“线性筛”并导航到文章。
- 线上 `https://3913021595.github.io/` 打开 200，资源正常；GitHub Actions Deploy to GitHub Pages 最近成功，Pages 显示 GitHub Actions Source、Enforce HTTPS。

## 18. 常见维护操作

### 改作者资料

- 笔名/简介/邮箱/属地/头像/B站主页：`src/data/site.ts`。
- B 站公开粉丝数/视频：`src/data/bilibili.json`（跑同步或手改）；不要与笔名混用。
- 改完 `npm run check && npm run build`，同步 `Git/` 并提交推送。

### 新增/替换首页背景

1. 准备一张 5:2 的图（建议源 2400×960 或更大），WebP 质量 85–90，放到 `public/assets/banners/<id>.webp`。
2. 在 `src/data/banners.ts` 末尾追加 `{ id,name,tag,src:"/assets/banners/<id>.webp",alt }`；若要长期由脚本生成，同时改 `scripts/make_banners.py` 的 `ITEMS`（按 2400×960 重跑）。
3. 不需要手动改 DOM/JS：HomeBanner 用 `banners.map` 自动生成圆点和 `#banner-data`；`site.ts` 自动读取。
4. 若要删除/重排，会改变保存的 index；老访客的 `feiye-banner-index` 可能指向另一张（合法范围内），要重置请让用户清 localStorage 或换 key 名（不推荐）。

### 新增/替换文章封面

- 可把 1200×760 WebP 放 `public/assets/covers/<slug>.webp` 并在 frontmatter `cover: "/assets/covers/<slug>.webp"`。
- 或改 `scripts/make_covers.py` 的 `finish_cover(...)`，运行 `python scripts/make_covers.py`，再构建。图片路径以 `/` 开头，不要用相对路径；注意 GitHub Pages 根路径约束。

### 新增/编辑文章

- 复制现有 md 或新建 `src/content/posts/<slug>.md`，填齐 frontmatter；标题/描述不要留空；日期用 `YYYY-MM-DD`。
- 运行 `npm run check`（Zod schema 校验）→ `npm run build`，看首页/归档/分类/标签自动变化。`draft:true` 不显示。
- 示例内容是占位；真实内容上线前与用户确认，不要把示例文章当真实经历/真实题解事实。

### 改主题/样式/移动端

- 改 `src/styles/global.css` 的 `.home-stage` 变量（首页）或 `body` 变量（全站）；新加规则尽量放到对应块而不是覆盖旧 hero。
- 改完必须实测桌面+手机。不要删除 `HomeBanner` 的 `.banner-*` 规则或 `HomeProfile` 的 `.profile-interests`；它们依赖 JS 中的 ID。改 ID 时同时改 `site.ts`。

### B 站数据更新

- 先开 VPN（若本地直连失败）→ `cd Git; npm run sync:bili`（会覆盖 `src/data/bilibili.json` 与 `public/bili/` 缓存；检查 `warnings`）。
- 若被风控，脚本应继续成功退出并使用旧快照/种子；不要手动伪造播放量/粉丝数。新视频可 `BILI_EXTRA_BVIDS=BV... npm run sync:bili` 补录（脚本仍用 `view` 校验 owner==UID）。
- 提交并推送到 GitHub 后，记得手动重新触发 Deploy to GitHub Pages（见 §13 已知限制）。

### 更新部署或域名

- 默认 URL `https://3913021595.github.io/` 与仓库名绑定。自定义域名：Settings→Pages→Custom domain，DNS 按 GitHub 提示；并把 `astro.config.mjs`/workflow 的 `SITE_URL` 改为新域名（workflow 当前自动取 origin，可改 env）。改完检查 RSS/canonical。
- 如果用户想换仓库名（非 `<username>.github.io`），先做 base 重构，不能只改 remote；否则所有 `/assets`、`/posts`、Pagefind 会 404。

### 依赖升级

- 升级 Astro：先看 Astro 7→8 等的 breaking changes（尤其 Content Layer `glob` loader、`unified()`、MDX、sitemap/rss）。先 `npm run check` 和 `npm run build`，再浏览器过一遍 banner/头像/搜索/公式/代码复制/移动端。不要跳过 lockfile；`npm ci` 应保持一致。

## 19. 已知限制、历史遗留与技术债

- 首页 banner 10 张中 6 张来自用户提供图片；用户原图/官方角色/游戏图标版权归原权利人，商业转载/公开传播需确认授权。当前头像、H1–H3、官方立绘、原神群像等按用户要求使用，快手/米哈游底部水印已通过裁切从 banner 成品去除；原图留在设计参考目录。
- 旧 `HomeHero.astro`、旧 `Hero` 页面操作逻辑、旧 `chixiao-mobile`、`screenshots/legacy-hero/` 是历史存档；不在默认首页，不代表当前功能。不要为了简洁随意删它们，也不要把它们当成“新首页正在使用”的证据。
- 评论（giscus）**已启用**（参数已填，本地实测正常；线上待推送后验证）；留言箱（Twikoo）**待部署**——后端没部署前页面显示部署指引占位，把 envId 填入 `src/data/comments.ts` 重新构建即启用（见 §6.2）。giscus 数据存 GitHub Discussions、Twikoo 数据存其自部署后端，均不在本仓库；第三方 CDN（giscus.app / jsdelivr）可用性不受本站控制。在线后台/登录/访问统计未实现；B 站动态/直播实时推送未实现；B 站列表匿名接口可能风控；GitHub Actions 的 B 站同步 commit 不会自动触发 deploy（见 §13）。文章页没有分页、没有独立站内图片优化服务（普通 img）。
- 关于/友链/示例文章仍是初版或 demo 内容（README 也标注）；上线前需要用户决定是否替换。示例标题/摘要/统计数字会随内容变动。
- 站点所有内部资源和路由用根绝对路径。当前部署域名为根路径才工作；不能直接换到 GitHub 项目子路径。换域名/仓库名要全局改（见 §15）。
- `src/styles/global.css` 是大的历史累加文件，有旧 hero 与新首页两套样式并存；新增改样式时注意选择器优先级/媒体查询顺序，不要大范围重构而无视觉回归。
- `src/scripts/site.ts` 有 `// @ts-nocheck`，内有很多 DOM 空值/类型隐式；`npm run check` 只保证不报错，不代表所有 JS 运行时分支已被类型保证。改交互后必须浏览器手测。
- 本地 Git 需要 VPN/代理；不同环境代理端口可能变化，文档中端口 12450 是故障时的本机事实，非项目运行必需。GitHub Actions 云端不需要本地 VPN。
- 旧错误仓库/远端（如 `RYCFC/RYCFC.github.io`、大写/小写变体）不应再使用；若在 GitHub 遗留空仓库可手动删除，避免混淆。
- 发 blog 前确认用户内容授权、邮箱公开带来的隐私、B 站公开数据更新延迟；不要捏造 B 站数据。
- 英文版只翻译界面，不翻译文章正文、分类名与标签名；搜索索引也只含中文文章页。若用户要求「整篇文章变英文」，需要另做译文内容方案，不能把现有 `/en/posts/<slug>/` 当成已翻译正文。

## 20. 文档变更记录

| 日期 | 核对内容 | 版本/提交 |
| --- | --- | --- |
| 2026-12-29 | 新增点击飘落花瓣绽放完整桃花：`#petal-bloom-canvas` 上层画布（z-index 8、pointer-events none）、捕获阶段仅在命中花瓣时拦截跳转、4.6s 生命周期、reduced-motion 静态绽放与再点移除；同步更新 §7.4 / §10 / §17 / §20 | 第 4 版（`v4`，功能提交 `b584447`） |
| 2026-12-28 | 新增第 3 版：归档页写作日历热力图（中英文；`groupPostsByMonth` 按月聚合、5 档颜色分级、少/多图例、移动端适配）；同步更新 §2 / §6 / §17 / §20 | 第 3 版（`v3`，功能提交 `8f66423`） |
| 2026-12-28 | 新增第 2 版交互：Banner 自动轮播（9s、悬停暂停、reduced-motion 关闭）、今日花签彩蛋（确定性每日一签）、giscus 文章评论（中英文、明暗换肤）、留言箱 `/guestbook/` + `/en/guestbook/`（Twikoo）；新增 `src/data/comments.ts` 统一配置、`PostComments.astro`、留言箱页面、Header「留言」导航；同步更新 §2 / §6 / §6.2 / §7.1 / §7.2 / §10 / §17 / §19 | 第 2 版（`v2`，功能提交 `df4588a`，已推送并部署上线） |
| 2026-12-28 | 补充 §21「每次同步提交到 GitHub 的检查清单」：推送前提醒用户开启 VPN、同步更新 `log.md` / `states.json`（只保留最终状态）、版本号与 tag 对齐、镜像同步与部署验证；修正 §3/§16 的 tag 描述 | 文档更新（`v1` 之后） |
| 2026-12-28 | 新增中英文界面切换：`/en/` 路由、`src/i18n/ui.ts` 字典、顶栏/抽屉语言入口、`lang` prop、hreflang、英文横幅文案、英文页面验收结果与已知限制 | 第 1 版（`v1`），功能提交 `6227059`，已推送并部署上线 |
| 2026-12-28 | 初始建立维护指南：项目结构、新首页、10 张 banner、作者侧栏/头像动效、个人兴趣栏、素材管线、B站同步、GitHub Pages 部署、Git/代理注意事项、验收结果 | `v0` 后的文档提交 |

## 21. 每次同步提交到 GitHub 的检查清单（必做）

1. **先提醒用户开启 VPN**：本地 Git 走 `http://127.0.0.1:12450`（系统代理可能未启用、代理进程可能没运行）；未开代理时 `git push` 会连接失败或连接被重置。每次要同步/推送到 GitHub 前，先用一句话提醒用户开启 VPN，等用户确认可用后再推送；不要把“连接失败/未推送”当成已完成，也不要反复静默重试。
2. **同步更新文档与状态文件**：
   - `log.md` 与 `states.json` **只记录这一次完成后的最终状态**，不写过程流水、不保留历史版本段落；
   - `states.json` 的 `project.version`、`project.tag`、`repository` 提交信息、`delivered`、`verification` 要与当前版本一致；
   - `AGENTS.md` 的 §2 发布基线、§17 验收结果、§20 变更记录同步更新；
   - `README.md` 在功能/结构变化时更新。
3. **维护 Git 版本**：发布新版本时递增版本号并打 annotated tag（第 N 版 ↔ `vN`，现有 `v0`、`v1`；已发布 tag 不移动），并保证 `AGENTS.md`、`log.md`、`states.json` 中的版本号、tag 一致。
4. **同步镜像**：`Git/` 是唯一真源；改完把同批源文件和上述文档同步到 `feiye-blog/`，以及 `.agent/` 中的 `AGENTS.md` / `log.md` / `states.json`。
5. **提交与推送顺序**：先在本地 commit，再推送 `main`；新 tag 单独推送：
   ```
   git -C Git push origin main
   git -C Git push origin vX
   ```
6. **部署验证**：确认 GitHub Pages 部署完成（Actions 绿灯或线上页面已出现新内容），再向用户报告“已同步/已上线”；只看到本地提交或仅推送成功不算结束。
