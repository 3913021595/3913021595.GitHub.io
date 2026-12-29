# 绯夜花信 · FEIYE HUAXIN

一个红黑新中式 × 二次元潮流风格的个人博客。使用 **Astro 7** 构建为纯静态站点，不依赖数据库或服务端框架。

首页采用「顶部品牌导航 → 可切换背景横幅 → 左侧作者名片 + 右侧置顶文章 / 文章列表」的布局：作者名片包含裁切头像、点击头像的左右摇摆动效、笔名、简介、IP 属地、B 站 / 邮箱 / RSS 图标、站点数据与个人兴趣游戏栏；右侧是杂志式的文章卡片，封面左右交替。页面使用暖白与绯红配色，默认亮色，可切到暗色酒红主题。文章区支持 Markdown、代码高亮与复制、KaTeX 数学公式、自动目录、分类、标签、归档、全文搜索和 RSS。B 站 UID **3546934027488030** 的公开资料与投稿已接入为本地快照。

## 快速开始

需要 Node.js **24+**（Astro 7 要求 `>=22.23.4`）。

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # Astro 类型 / 内容检查
npm run build      # 生成 dist/ 并运行 Pagefind 索引
npm run preview    # 本地预览构建结果，建议用这个测试搜索
```

> 搜索索引由 `npm run build` 末尾的 Pagefind 生成。开发模式（`npm run dev`）里搜索会提示“索引尚未就绪”，这是正常现象。  
> 若终端里 Astro 提示无法写入用户目录遥测配置，可先设置环境变量 `ASTRO_TELEMETRY_DISABLED=1`。

## 已实现功能

- **首页 · 可切换背景横幅**：位于顶部「绯夜花信」导航与置顶文章之间，5:2 的画框，手机端 16:9。共 10 张可选：4 张原创场景 + 4 张胡桃插画 + 《原神》空月之歌群像 + 星空远行。左右箭头、底部圆点、直接点击图片、键盘 `←` `→` 均可切换；切换时图片淡入淡出，标题 / 计数器 / 标签在图片真正显示后同步更新，选择会写入 `localStorage`，刷新后保持。
- **首页 · 作者侧栏**：圆形头像使用 `public/assets/avatar-author.webp`（从用户提供的第三张参考图裁切），粉金渐变头像环；**点击头像触发左右摇摆 + 轻微回弹的动效**；笔名「容易出覅吃」，简介「大二菜鸟ACMer」，IP 属地辽宁。B 站图标链接到 `https://space.bilibili.com/3546934027488030`，信封图标为 `mailto:3913021595@qq.com`，RSS 图标链接 `/rss.xml`。下方是文章 / 分类 / 标签实时数量和侧栏导航。
- **首页 · 个人兴趣**：侧栏导航下方的「个人兴趣」栏展示游戏图标 + UID + LV，不显示其他段位或战绩。原神：UID `349334483`，LV `55`；暗区突围：UID `12816463725`，LV `30`。图标使用 App Store 官方应用图标并转换成本地 WebP。
- **首页 · 右侧内容**：居中花饰标题「置顶文章」「文章列表」；置顶文章使用带封面的横向大卡片；普通文章按时间列表并左右交替封面。每张卡片显示分类、日期、字数、预计阅读时间、摘要、标签与 `more...` 按钮。小屏时侧栏会堆叠到文章列表上方。
- **桃花花瓣**：Canvas 实时动画，远近、大小、旋转、飘落速度各不相同；**点击飘落的花瓣可原地绽放成一朵完整的五瓣桃花**（带金色花蕊与微光，约 4.6 秒后消散；开启「减少动态效果」时静态呈现、再点一次花朵即可移除）；支持 `prefers-reduced-motion`，窄屏自动减少数量。
- **主题**：新首页默认是暖白 / 绯红；右上角月亮按钮可切到暗色酒红主题，选择通过 `localStorage` 记忆，刷新和跨页面保持。
- **导航**：桌面悬浮胶囊导航 + 作者侧栏导航；移动端抽屉菜单。
- **搜索**：Pagefind 静态全文检索，`Ctrl / ⌘ + K` 或 `/` 打开，`Esc` 关闭；输入即搜，最多展示 6 条结果。
- **文章**：Markdown / MDX 内容集合；字数与预计阅读时长；置顶；上一篇 / 下一篇；相关文章；标签与分类入口；复制 Markdown 原文。
- **排版**：Shiki 代码高亮、代码块“复制代码”按钮、KaTeX 行内与块级公式、表格、引用块、图片、列表、脚注样式。
- **目录**：桌面右侧粘性目录，滚动自动高亮当前章节；窄屏折叠为文章顶部目录。
- **归档 / 分类 / 标签**：按年份时间线（顶部带「写作日历」按月写作热力图，颜色深浅表示当月篇数）、分类卡片、标签云；每个分类、标签都有独立列表页。
- **阅读进度**：文章页顶部渐变进度条 + 返回顶部按钮。
- **B 站**：公开头像、昵称、签名、等级、粉丝 / 关注 / 投稿数；最新视频封面、标题、时长、发布日期、播放量；跳转原视频与 B 站主页。
- **独立页面**：关于、友链、B 站连接页、留言箱（Twikoo）、自定义 404。
- **评论与留言**：文章页 giscus 评论（中英文、随明暗主题换肤），留言箱 Twikoo（笔名 + 邮箱留言，IP 仅站长可见）；参数集中在 `src/data/comments.ts`，Twikoo 后端待部署。
- **SEO**：RSS、Sitemap、robots.txt、canonical、Open Graph / Twitter 卡片、Favicon。
- **多语言界面**：中文默认在根路径；英文版在 `/en/` 前缀下（`/en/`、`/en/posts/`、`/en/about/` 等），顶栏与移动抽屉提供 `EN / 中文` 同页切换。界面文案集中在 `src/i18n/ui.ts`；文章正文、分类名、标签名仍为中文，英文列表与文章页会显示「中文」标记，文章正文目前没有自动翻译。

### 实机截图

`screenshots/showcase.png` 是构建完成后在 Chrome 中实际打开验收的截图总览；`screenshots/clean/` 保存了去掉浏览器外框的独立页面截图：

- `home-feiye-light.webp`：新版首页 · 亮色默认（含可切换背景横幅）
- `home-feiye-dark.webp`：新版首页 · 暗色主题
- `home-banner-user-art.webp`：切换为用户发来的胡桃背景后的首页
- `home-interests-light.webp`：放大查看作者侧栏的「个人兴趣」图标 + UID + LV
- `home-feiye-mobile.webp` / `home-feiye-mobile-menu.webp`：手机竖屏首页与抽屉导航
- `article-linear-sieve.webp`：文章详情与公式排版
- `bilibili.webp`：真实 B 站连接页

另有 `screenshots/avatar-wobble.webp` 记录点击头像后的摇摆状态（来自实际浏览器操作）。旧版沉浸式 hero 的截图（`screenshots/legacy-hero/`）与 `HomeHero.astro` 保留在项目中作为设计存档，不再作为首页默认内容。

## 写文章

文章在 `src/content/posts/`，支持 `.md` / `.mdx`。文件名就是 URL slug，例如 `linear-sieve.md` → `/posts/linear-sieve/`。

````md
---
title: "文章标题"
description: "出现在文章列表、摘要与搜索引擎里的一句话。"
publishedAt: 2026-12-27
updatedAt: 2026-12-28      # 可选
category: "算法题解"
tags: ["数论", "线性筛", "C++"]
pinned: false              # 可选：置顶
draft: false               # 可选：草稿不会生成页面
cover: "/assets/covers/hello-feiye.webp"   # 可选：首页卡片封面；不填则用默认背景
---

## 小标题

行内公式 $O(n\log n)$，块级公式：

$$
\sum_{i=1}^{n} a_i
$$

```cpp
for (int i = 0; i < n; ++i) { /* ... */ }
```
````

一级标题 `#` 建议留给页面标题；正文从 `##` 开始写，这样目录更干净。新的分类 / 标签自动生成页面，无需手动登记。

当前仓库带了 **5 篇示例文章**（`hello-feiye`、`linear-sieve`、`binary-search-answer`、`zero-one-knapsack`、`problem-solving-template`），用于展示代码块、公式、目录、分类标签、置顶卡片与封面排版能力；可以在发布前替换或删除。首页的笔名、简介、邮箱、IP 属地在 `src/data/site.ts` 中集中配置。关于页与友链页的部分文案也是初版，可直接编辑对应 `.astro` 文件。

## B 站公开数据

- UID：`3546934027488030`
- 同步脚本：`scripts/sync-bilibili.mjs`
- 快照：`src/data/bilibili.json`
- 缓存图片：`public/bili/avatar.webp`、`public/bili/covers/*.webp`
- 手动刷新：`npm run sync:bili`
- 定时刷新：`.github/workflows/sync-bilibili.yml` 每 6 小时尝试一次，也可以手动触发。

脚本只访问公开接口（`card`、`relation`、`space/wbi/arc/search`、`web-interface/view`、直播房间公开状态等），**不读取 Cookie、密码、access_key 或任何非公开内容**。B 站匿名接口有频率风控：

- 账号资料 / 粉丝数：公开 `card` + `relation`，通常稳定；
- 投稿列表：优先尝试 WBI 签名空间接口；被风控时使用上次快照 + 首次接入时确认的种子 BVID，并继续用公开 `view` 接口读取每条视频的最新数据；
- 图片抓取失败会保留旧缓存；
- 脚本永远优先写本地快照，不依赖 B 站接口实时可用。

所以如果 B 站风控导致列表接口暂时不可用，页面仍然可用，只是短时间内可能无法发现新投稿。要手动补录 / 指定视频，可运行：

```bash
BILI_EXTRA_BVIDS=BV1xxxx,BV1yyyy npm run sync:bili
```

同步脚本的 `source.videoList` 字段记录了投稿列表来源；`warnings` 数组记录了风控或图片失败等技术提示，不会显示在页面上。

## 视觉资源

`public/assets/` 中是网页用 WebP：

| 文件 | 场景 | 尺寸 |
| --- | --- | --- |
| `chixiao.webp` | 01 · 赤霄花月（原创主视觉素材） | 2560 × 1440 |
| `zhuqiang.webp` | 02 · 朱墙月洞 | 2560 × 1440 |
| `qianling.webp` | 03 · 千灯夜巷 | 2560 × 1440 |
| `zhumo.webp` | 04 · 宣纸朱墨（亮色主题） | 2560 × 1440 |
| `chixiao-mobile.webp` | 赤霄花月 · 手机竖屏 | 1080 × 1920 |

四张桌面背景 + 一张竖屏背景均为本项目用代码绘制的原创矢量插画，**没有**使用参考图中的角色、水印或原图。它们现在用来生成首页文章封面，原始高分辨率 PNG、SVG 源文件、生成脚本与总览图在同级的 `../feiye-blog-design/` 目录里。背景里的「花信 / FEIYE」等印记是本次视觉提案的占位品牌名，可按需重绘或在生成脚本中关闭。

新增的视觉资源：

- `public/assets/avatar-author.webp` / `avatar-author-256.webp`：从用户提供的第三张图裁切的头像（640×640 源裁切保存在 `../feiye-blog-design/reference/avatar-final.png`）。原参考图含游戏官方与平台水印，裁切范围避开了水印，仅用于头像；公开发布前请确认素材授权，或自行替换此文件。
- `public/assets/covers/*.webp`：五张 1200×760 文章封面（标题为本地排版字体渲染），由 `scripts/make_covers.py` 基于原创场景图生成。
- `public/assets/banners/*.webp`：10 张 2400×960 首页横幅，由 `scripts/make_banners.py` 生成。原创场景来自 `public/assets/`，用户图片来自 `../feiye-blog-design/reference/user-provided/`；后四张胡桃插画的底部平台水印已被裁切掉，裁切焦点也在脚本里逐张设置。
- `public/assets/games/genshin.webp`、`arena-breakout.webp`：来自 App Store 官方应用图标（512×512 JPEG 原图存于 `../feiye-blog-design/reference/`），用作个人兴趣栏图标。游戏图标与角色插画版权归原权利人所有，公开发布前请确认使用授权。
- `screenshots/showcase.png`：新版首页实际构建后截图总览，由 `scripts/make_showcase.py` 合成。

想换首页文案、按钮或配色，主要编辑：

- `src/pages/index.astro`：首页整体结构（作者侧栏 + 文章流 + B 站区）；
- `src/components/HomeBanner.astro`：可切换背景横幅的结构、按钮和数据注入；
- `src/data/banners.ts`：10 张横幅的标题、标签、图片路径与 alt；
- `src/components/HomeProfile.astro`：左侧作者名片、头像按钮、社交图标、统计、侧栏导航；
- `src/components/HomeFeed.astro`：置顶文章与文章列表卡片；
- `src/data/site.ts`：笔名、简介、邮箱、IP 属地、头像路径、B 站链接；
- `src/scripts/site.ts`：头像摇摆动效、桃花花瓣、明暗主题、搜索、复制代码、目录高亮；
- `src/styles/global.css`：全站设计令牌与所有页面样式；
- `src/components/Header.astro` / `Footer.astro`：导航、页脚；
- `public/favicon.svg`：站点图标。

## 部署

这是一个 `output: 'static'` 的站点，`npm run build` 后把 **`dist/`** 整个目录交给任意静态托管即可：

- Cloudflare Pages：Build command `npm run build`，Output directory `dist`；环境变量 `ASTRO_TELEMETRY_DISABLED=1`。
- Vercel / Netlify：框架选 Astro，其余默认。
- GitHub Pages：仓库已内置 `.github/workflows/deploy-pages.yml`，推送到 `main` 即可自动构建发布（见下一节）。

### GitHub Pages 自动部署

> **仓库名很重要**：当前站点的内部链接与图片都按域名根路径编写，所以请把仓库命名为 **`<你的GitHub用户名>.github.io`**（例如用户名为 `alice`，仓库就叫 `alice.github.io`）。部署后的网址就是 `https://<你的GitHub用户名>.github.io/`，不需要改代码。  
> 如果仓库叫 `feiye-blog` 之类的名字，GitHub Pages 的地址会带 `/feiye-blog/` 子路径，当前绝对路径会失效；这种情况请改名，或改用 Cloudflare Pages，或先把项目适配 `base` 子路径。

1. 在 GitHub 新建一个 **Public** 仓库，名称为 `<你的GitHub用户名>.github.io`，不要勾选自动生成 README / .gitignore。
2. 在本机 `feiye-blog` 目录初始化 Git 并推送：

   ```powershell
   cd "C:\Users\wangyue\Documents\Deep Seek\feiye-blog"
   git init -b main
   git config user.name "你的 GitHub 昵称"
   git config user.email "你的 GitHub 邮箱"
   git add .
   git commit -m "Initial commit: 绯夜花信 Astro blog"
   git remote add origin https://github.com/<你的GitHub用户名>/<你的GitHub用户名>.github.io.git
   git push -u origin main
   ```

3. 打开仓库的 **Settings → Pages → Build and deployment**，把 **Source** 选为 **GitHub Actions**。
4. 之后每次 push 到 `main`，`.github/workflows/deploy-pages.yml` 会自动执行 `npm ci`、`npm run build`（含 Pagefind 索引），并把 `dist/` 发布到 Pages。在仓库 **Actions** 页能看到 “Deploy to GitHub Pages” 的进度；成功后访问 `https://<你的GitHub用户名>.github.io/`。
5. 如果启动部署前仓库已推送过，第一次需要手动点一次 **Deploy to GitHub Pages → Run workflow**，或者随便再 push 一次。

工作流里的 `SITE_URL` 会自动取 GitHub Pages 的 origin，真实地址用于 RSS、Sitemap 和 canonical。  
也可以在仓库 **Settings → Pages → Custom domain** 绑定自己的域名；绑定后在 `astro.config.mjs` 或工作流环境里把 `SITE_URL` 改成自定义域名。  
推送到 GitHub 需要登录授权：用 GitHub Desktop 的 **File → Add local repository → feiye-blog → Commit → Publish repository**，或用已登录的 `gh`，或在 `git push` 弹出登录时用浏览器完成授权。不要把 Personal Access Token 发到聊天里。

上线前把 `SITE_URL` 环境变量设为真实地址，例如：

```powershell
$env:SITE_URL = "https://blog.example.com"
npm run build
```

若未设置，RSS / sitemap 的链接会使用占位地址 `https://feiye-huaxin.pages.dev`。发布到 GitHub Pages 后，想让 B 站同步机器人有权限 push，请确认仓库 Actions 的 Workflow permissions 为 Read and write。

## 目录结构

```
feiye-blog/
├─ .github/workflows/sync-bilibili.yml
├─ .github/workflows/deploy-pages.yml
├─ public/
│  ├─ assets/                 # 场景素材、作者头像、covers/ 文章封面
│  ├─ bili/                   # B 站头像与封面缓存
│  ├─ favicon.svg
├─ scripts/sync-bilibili.mjs  # B 站公开数据同步
├─ scripts/make_covers.py     # 生成首页文章封面
├─ scripts/make_banners.py    # 生成 10 张 5:2 背景横幅（含用户图片裁切）
├─ scripts/make_showcase.py
├─ src/
│  ├─ components/             # Header / Footer / HomeProfile / HomeFeed / BilibiliSection / PostCard / PageIntro
│  ├─ content/posts/          # Markdown / MDX 文章
│  ├─ data/site.ts            # 作者资料配置
│  ├─ data/bilibili.json      # B 站快照
│  ├─ data/friends.ts
│  ├─ i18n/ui.ts              # 中英文界面文案字典与语言切换辅助函数
│  ├─ layouts/BaseLayout.astro
│  ├─ pages/                  # 中文页面（根路径）+ en/ 下的英文页面 + RSS
│  ├─ scripts/site.ts
│  ├─ styles/global.css
│  ├─ utils/posts.ts
│  ├─ content.config.ts
├─ astro.config.mjs
├─ package.json
└─ README.md
```

## 暂未包含

- 在线后台编辑 / 登录注册 / 阅读统计；
- B 站图文动态与直播实时推送（直播字段已预留并会在有直播时显示徽标，但当前账号暂无直播间）；
- 把文章自动同步发布到 B 站动态——需要 B 站账号授权，不建议绑定在静态个人博客上。
