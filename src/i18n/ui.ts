/**
 * 站点界面文案（i18n）。
 *
 * 约定：
 * - 中文是默认语言，URL 不变（`/`、`/posts/`…）；
 * - 英文走 `/en/` 前缀（`/en/`、`/en/posts/`…）；
 * - 只翻译「界面」——导航、按钮、说明文字等；文章正文与分类/标签等
 *   内容字段保持中文，英文页面会显示「中文」标记（与参考站一致）。
 */
export type Lang = "zh" | "en";

export const languages: Lang[] = ["zh", "en"];
export const defaultLang: Lang = "zh";

const zh = {
  // 全站 / 布局
  siteTitleSuffix: "绯夜花信",
  skipToContent: "跳到正文",
  backToTop: "回到页面顶部",
  rssTitle: "绯夜花信 · RSS",
  footerHomeAria: "绯夜花信 · 回到首页",
  footerTagline: "桃花落在纸上，也落在代码里。",
  footerArchive: "归档",
  footerAbout: "关于",

  // 导航
  mainNavAria: "主导航",
  brandAria: "绯夜花信 · 回到首页",
  navHome: "首页",
  navPosts: "文章",
  navArchives: "归档",
  navCategories: "分类",
  navTags: "标签",
  navBilibili: "B站",
  navFriends: "友链",
  navGuestbook: "留言",
  navAbout: "关于",
  navTimeline: "时间轴",

  // 顶栏工具
  searchOpen: "搜索文章",
  searchTitle: "搜索文章（Ctrl / ⌘ + K）",
  searchPlaceholder: "搜索题解、笔记或任意关键词…",
  searchInputAria: "搜索文章关键词",
  searchHint: "输入关键词，搜索站内文章标题与正文。",
  searchSearching: "正在翻找桃花笺…",
  searchEmpty: "没有找到相关的文章，换个关键词试试看。",
  searchFound: "找到 {n} 篇相关文章",
  searchNotReady: "搜索索引尚未就绪。请先执行 npm run build，再通过 npm run preview 或部署后的网站访问。",
  searchUntitled: "未命名文章",
  toneToLight: "切换到亮色背景",
  toneToDark: "切换到深色背景",
  toneTitle: "切换明暗主题",
  menuOpen: "打开导航菜单",
  menuClose: "关闭导航菜单",
  langSwitchLabel: "EN",
  langSwitchAria: "切换到英文版",
  langSwitchHreflang: "en",

  // 移动端抽屉
  drawerKicker: "FEIYE HUAXIN · NAVIGATION",
  drawerNavAria: "移动端主导航",
  drawerNoteTitle: "绯夜花信 · FEIYE HUAXIN",
  drawerNoteBody: "桃花落在纸上，也落在代码里。愿每一次思考，都留下一点微光。",
  drawerOpenMenu: "打开导航菜单",
  drawerCloseMenu: "关闭导航菜单",

  // 首页
  homeTitle: "{penName} · 绯夜花信｜{bio}的算法与生活笔记",
  homeDescription: "{penName}的个人博客「绯夜花信」。{bio}，来自{location}。记录算法题解、学习笔记、B 站投稿与偶尔的胡思乱想。",
  homeStageAria: "首页：博主资料与文章",

  // 作者侧栏
  profileAria: "博主资料与站点导航",
  avatarTitle: "点一下头像，让我晃晃，还会翻出今日花签",
  avatarAria: "点击头像，触发左右摇摆动效与今日花签",
  avatarAlt: "{name} 的头像",
  ipLabel: "IP 属地 · {location}",
  socialAria: "联系与订阅",
  biliProfileAria: "B 站个人主页",
  mailAria: "发送邮件至 {email}",
  mailTitle: "邮箱：{email}",
  rssAria: "RSS 订阅",
  statsAria: "站点统计",
  statAllPostsTitle: "全部文章",
  statAllCategoriesTitle: "全部分类",
  statAllTagsTitle: "全部标签",
  statPosts: "文章",
  statCategories: "分类",
  statTags: "标签",
  profileNavAria: "主页导航",
  interestsHeading: "个人兴趣",
  interestsAria: "个人兴趣",
  interestsSmall: "GAME LIFE",
  gameIconAlt: "{name} 游戏图标",
  profileHint: "点一下头像，让她晃晃，还能翻出今日花签",

  // 首页文章流
  pinnedPosts: "置顶文章",
  postsList: "文章列表",
  wordsCount: "{n} 字",
  minutesRead: "{n} min read",
  pinnedBadge: "置顶",
  morePosts: "more...",

  // 首页横幅
  bannerAria: "可切换的首页背景图：点击图片或使用左右方向键切换",
  bannerViewportTitle: "点击图片切换下一张",
  bannerPrev: "上一张背景图",
  bannerNext: "下一张背景图",
  bannerDotsAria: "选择背景图",
  bannerCounter: "BANNER",
  currentBackgroundPrefix: "当前背景：",
  currentThemePrefix: "当前主题：",

  // 文章卡片 / 详情
  readMore: "阅读全文",
  minutesReadUpper: "{n} MIN READ",
  langBadge: "中文",
  langBadgeTitle: "文章正文为中文",
  copyCode: "复制代码",
  copyCodeAria: "复制这段代码",
  copiedCode: "已复制 ✓",
  copyFailed: "复制失败",
  copiedMarkdown: "已复制 Markdown ✓",

  // B 站区域
  biliStandaloneHeading: "公开主页与投稿",
  biliHomeHeading: "在 B 站，也能遇见我",
  biliStandaloneKicker: "BILIBILI · PUBLIC PROFILE",
  biliHomeKicker: "BILIBILI · 公开动态",
  biliViewStandalone: "前往 B 站主页",
  biliViewHome: "查看 B 站主页",
  biliSectionAria: "B 站公开资料",
  biliAvatarAlt: "{name} 的 B 站头像",
  biliLive: "直播中",
  biliFans: "粉丝",
  biliFollowing: "关注",
  biliSubmissions: "投稿",
  biliGoProfile: "去 B 站主页",
  biliVideosAria: "最新 B 站投稿",
  biliWatchAria: "在 B 站观看：{title}",
  biliViews: "{count} 次播放",
  biliEmpty: "暂时没有读取到公开投稿，去 B 站主页看看吧。",
  biliSynced: "以上为 B 站公开主页数据，由本站同步并缓存；最近同步于 {time}。",
  biliStandaloneExtra: "投稿列表接口偶尔会触发匿名风控，此时会继续展示上次成功获取的快照。",
  biliHomeFootnoteBefore: "想看在 B 站的完整主页，可以前往 ",
  biliHomeFootnoteLink: "B 站连接页",
  biliHomeFootnoteAfter: "。",
  biliStandaloneNote:
    "数据来源：Bilibili 公开接口（UID {uid}）。本站只展示公开的头像、昵称、签名、统计与投稿信息，不涉及登录、Cookie 或任何非公开内容。若你发现数据未更新，可以在部署环境手动运行 npm run sync:bili。",

  // 留言箱 / 评论
  guestbookNote: "留言会记录内容、时间、笔名与邮箱；IP 地址仅站长在后台可见，不会对外展示。",
  twikooSetupHint:
    "留言箱后端（Twikoo）尚未部署：把后端部署到 Vercel 等平台后，将访问地址填入 src/data/comments.ts 的 envId 并重新构建，留言功能即自动启用。",
  commentsHeading: "评论",
  commentsSetupHint:
    "评论（giscus）尚未启用：请在仓库开启 Discussions 并安装 giscus App，再到 giscus.app 生成 repoId / categoryId 填入 src/data/comments.ts，重新构建即自动启用。",
} as const;

export type UiKey = keyof typeof zh;

const en: Record<UiKey, string> = {
  // Site / layout
  siteTitleSuffix: "Feiye Huaxin",
  skipToContent: "Skip to content",
  backToTop: "Back to top",
  rssTitle: "Feiye Huaxin · RSS",
  footerHomeAria: "Feiye Huaxin · back to home",
  footerTagline: "Peach blossoms fall on paper, and on code too.",
  footerArchive: "Archives",
  footerAbout: "About",

  // Navigation
  mainNavAria: "Main navigation",
  brandAria: "Feiye Huaxin · back to home",
  navHome: "Home",
  navPosts: "Posts",
  navArchives: "Timeline",
  navCategories: "Categories",
  navTags: "Tags",
  navBilibili: "Bilibili",
  navFriends: "Friends",
  navGuestbook: "Guestbook",
  navAbout: "About",
  navTimeline: "Timeline",

  // Header tools
  searchOpen: "Search posts",
  searchTitle: "Search posts (Ctrl / ⌘ + K)",
  searchPlaceholder: "Search solutions, notes, or any keyword…",
  searchInputAria: "Search posts by keyword",
  searchHint: "Type a keyword to search post titles and content.",
  searchSearching: "Searching…",
  searchEmpty: "No matching posts found. Try another keyword.",
  searchFound: "Found {n} matching posts",
  searchNotReady: "The search index is not ready yet. Run npm run build first, then use npm run preview or the deployed site.",
  searchUntitled: "Untitled post",
  toneToLight: "Switch to light theme",
  toneToDark: "Switch to dark theme",
  toneTitle: "Toggle light / dark theme",
  menuOpen: "Open navigation menu",
  menuClose: "Close navigation menu",
  langSwitchLabel: "中文",
  langSwitchAria: "Switch to Chinese",
  langSwitchHreflang: "zh-CN",

  // Mobile drawer
  drawerKicker: "FEIYE HUAXIN · NAVIGATION",
  drawerNavAria: "Mobile navigation",
  drawerNoteTitle: "Feiye Huaxin · FEIYE HUAXIN",
  drawerNoteBody: "Peach blossoms fall on paper, and on code too. May every thought leave a glimmer of light.",
  drawerOpenMenu: "Open navigation menu",
  drawerCloseMenu: "Close navigation menu",

  // Home
  homeTitle: "Feiye Huaxin · Algorithm & Life Notes by {penName}",
  homeDescription:
    "The personal blog of {penName} (Feiye Huaxin). {bio}, based in {location}. Contest solutions, study notes, Bilibili videos, and the occasional late-night thought.",
  homeStageAria: "Home: author profile and posts",

  // Author sidebar
  profileAria: "Author profile and site navigation",
  avatarTitle: "Tap the avatar — she wobbles, and today's flower sign appears",
  avatarAria: "Tap the avatar for a playful wobble and today's flower sign",
  avatarAlt: "{name}'s avatar",
  ipLabel: "Based in {location}",
  socialAria: "Contact and subscribe",
  biliProfileAria: "Bilibili profile",
  mailAria: "Email {email}",
  mailTitle: "Email: {email}",
  rssAria: "RSS feed",
  statsAria: "Site statistics",
  statAllPostsTitle: "All posts",
  statAllCategoriesTitle: "All categories",
  statAllTagsTitle: "All tags",
  statPosts: "Articles",
  statCategories: "Categories",
  statTags: "Tags",
  profileNavAria: "Profile navigation",
  interestsHeading: "Interests",
  interestsAria: "Interests",
  interestsSmall: "GAME LIFE",
  gameIconAlt: "{name} game icon",
  profileHint: "Tap the avatar — she wobbles and reveals today's flower sign",

  // Home feed
  pinnedPosts: "Pinned Posts",
  postsList: "Posts",
  wordsCount: "{n} words",
  minutesRead: "{n} min read",
  pinnedBadge: "Pinned",
  morePosts: "more...",

  // Home banner
  bannerAria: "Switchable homepage banners: click the image or use the left and right arrow keys",
  bannerViewportTitle: "Click the image to see the next one",
  bannerPrev: "Previous banner",
  bannerNext: "Next banner",
  bannerDotsAria: "Choose a banner",
  bannerCounter: "BANNER",
  currentBackgroundPrefix: "Current background: ",
  currentThemePrefix: "Current theme: ",

  // Post cards / article
  readMore: "Read more",
  minutesReadUpper: "{n} MIN READ",
  langBadge: "中文",
  langBadgeTitle: "Article text is in Chinese",
  copyCode: "Copy code",
  copyCodeAria: "Copy this code block",
  copiedCode: "Copied ✓",
  copyFailed: "Copy failed",
  copiedMarkdown: "Copied Markdown ✓",

  // Bilibili section
  biliStandaloneHeading: "Public profile & videos",
  biliHomeHeading: "Find me on Bilibili too",
  biliStandaloneKicker: "BILIBILI · PUBLIC PROFILE",
  biliHomeKicker: "BILIBILI · UPDATES",
  biliViewStandalone: "Visit Bilibili profile",
  biliViewHome: "View Bilibili profile",
  biliSectionAria: "Bilibili public profile",
  biliAvatarAlt: "{name}'s Bilibili avatar",
  biliLive: "LIVE",
  biliFans: "Followers",
  biliFollowing: "Following",
  biliSubmissions: "Videos",
  biliGoProfile: "Visit Bilibili",
  biliVideosAria: "Latest Bilibili videos",
  biliWatchAria: "Watch on Bilibili: {title}",
  biliViews: "{count} views",
  biliEmpty: "No public videos were loaded. Take a look at the Bilibili profile instead.",
  biliSynced: "Public Bilibili profile data, synced and cached by this site. Last synced on {time}.",
  biliStandaloneExtra:
    "The video-list endpoint occasionally rate-limits anonymous requests; in that case the last successful snapshot is shown.",
  biliHomeFootnoteBefore: "For the full profile on Bilibili, visit ",
  biliHomeFootnoteLink: "the Bilibili page",
  biliHomeFootnoteAfter: ".",
  biliStandaloneNote:
    "Data source: public Bilibili API (UID {uid}). This site only shows public avatar, nickname, signature, statistics, and video info — no login, cookies, or private data. If the data looks stale, run npm run sync:bili in the deployment environment.",

  // Guestbook / comments
  guestbookNote:
    "Messages record the content, time, pen name, and email you enter; the IP address is visible only to the site owner in the admin panel and is never shown publicly.",
  twikooSetupHint:
    "The guestbook backend (Twikoo) is not deployed yet. Deploy it (e.g. on Vercel), fill its URL into envId in src/data/comments.ts, and rebuild — the guestbook enables itself automatically.",
  commentsHeading: "Comments",
  commentsSetupHint:
    "Comments (giscus) are not enabled yet: enable Discussions on the repo, install the giscus App, generate repoId / categoryId at giscus.app, and fill them in src/data/comments.ts. Rebuild to enable.",
};

export const dictionaries: Record<Lang, Record<UiKey, string>> = {
  zh: zh as unknown as Record<UiKey, string>,
  en,
};

/** 取某个语言的界面文案表。 */
export function t(lang: Lang = defaultLang): Record<UiKey, string> {
  return dictionaries[lang] ?? dictionaries.zh;
}

/** 把 `{name}` 占位符替换成实际值；缺失的占位符原样保留。 */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/** 当前 pathname 是否属于英文分区（`/en` 或 `/en/...`）。 */
export function isEnglishPath(pathname: string): boolean {
  return pathname === "/en" || pathname.startsWith("/en/");
}

/** 从 pathname 推断语言；默认中文。 */
export function getLangFromPath(pathname: string): Lang {
  return isEnglishPath(pathname || "/") ? "en" : "zh";
}

/** 给站内路径加上语言前缀（中文不加前缀，英文加 `/en`）。 */
export function localePath(path: string, lang: Lang): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang !== "en") return clean;
  if (clean === "/en" || clean.startsWith("/en/")) return clean;
  return clean === "/" ? "/en/" : `/en${clean}`;
}

/** 当前页面在另一种语言下的地址（语言切换按钮用）。 */
export function switchLangHref(pathname: string): string {
  const clean = pathname || "/";
  // 404 在中英文下的产物路径不同：/404.html ↔ /en/404/（Astro 对嵌套 404 使用目录格式）。
  if (clean === "/404.html" || clean === "/404/" || clean === "/404") return "/en/404/";
  if (clean === "/en/404/" || clean === "/en/404.html" || clean === "/en/404") return "/404.html";
  if (isEnglishPath(clean)) {
    const stripped = clean.replace(/^\/en(?=\/|$)/, "");
    return stripped || "/";
  }
  return clean === "/" ? "/en/" : `/en${clean.startsWith("/") ? clean : `/${clean}`}`;
}

/** 英文页面用的十张横幅标题 / 标签 / alt（id 对应 src/data/banners.ts）。 */
export const bannerTranslationsEn: Record<string, { name: string; tag: string; alt: string }> = {
  chixiao: {
    name: "Moonlit Blossoms",
    tag: "Original Scene",
    alt: "Crimson night sky with a red moon over the eaves of a traditional building and flowering branches",
  },
  zhuqiang: {
    name: "Crimson Wall, Moon Gate",
    tag: "Original Scene",
    alt: "Vermilion palace wall with a circular moon gate framing a flowering garden",
  },
  qianling: {
    name: "Thousand-Lantern Alley",
    tag: "Original Scene",
    alt: "Long old street lit by a thousand lanterns under a night sky with fireworks",
  },
  zhumo: {
    name: "Xuan Paper & Vermilion Ink",
    tag: "Original Scene",
    alt: "Warm xuan paper background with vermilion ink wash and faint blossom motifs",
  },
  "genshin-moon-song": {
    name: "Moon Song",
    tag: "Genshin Impact",
    alt: "Genshin Impact key visual with several characters beneath the moon",
  },
  "genshin-starlight": {
    name: "Starlight Beyond",
    tag: "Genshin Impact",
    alt: "Genshin Impact starry night scene with characters on a journey",
  },
  "hutao-sofa": {
    name: "Hu Tao · Lounging",
    tag: "Hu Tao",
    alt: "Hu Tao from Genshin Impact lounging on a sofa",
  },
  "hutao-bubble": {
    name: "Hu Tao · Bubbles",
    tag: "Hu Tao",
    alt: "Hu Tao from Genshin Impact blowing bubbles",
  },
  "hutao-closeup": {
    name: "Hu Tao · Close-up",
    tag: "Hu Tao",
    alt: "Close-up illustration of Hu Tao from Genshin Impact",
  },
  "hutao-official": {
    name: "Hu Tao · Illustration",
    tag: "Hu Tao",
    alt: "Official character illustration of Hu Tao from Genshin Impact",
  },
};
