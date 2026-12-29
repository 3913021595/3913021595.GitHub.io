// @ts-nocheck
/* 绯夜花信 · 站点交互
 * 首页背景切换 / 明暗主题 / 实时桃花花瓣 / 搜索 / 移动抽屉 / 代码复制 / 目录高亮
 * 无第三方前端框架依赖。
 */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const pad2 = (value) => String(value).padStart(2, "0");
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const body = document.body;
const root = document.documentElement;
const isEnglish = (root.getAttribute("lang") || "zh-CN").toLowerCase().startsWith("en");
/* 界面动态文案：按 <html lang> 选择中/英文，其余内容（文章、横幅数据）由页面输出。 */
const I18N = isEnglish
  ? {
      toneToLight: "Switch to light theme",
      toneToDark: "Switch to dark theme",
      currentBackground: "Current background: ",
      currentTheme: "Current theme: ",
      drawerOpen: "Open navigation menu",
      drawerClose: "Close navigation menu",
      searchHint: "Type a keyword to search post titles and content.",
      searchSearching: "Searching…",
      searchEmpty: "No matching posts found. Try another keyword.",
      searchFound: (n) => `Found ${n} matching posts`,
      searchNotReady: "The search index is not ready yet. Run npm run build first, then use npm run preview or the deployed site.",
      searchUntitled: "Untitled post",
      copyCode: "Copy code",
      copyCodeAria: "Copy this code block",
      copiedCode: "Copied ✓",
      copyFailed: "Copy failed",
      copiedMarkdown: "Copied Markdown ✓",
      flowerSignLabel: "Today's Flower Sign",
      flowerSigns: [
        "Top sign · Blossoms open; the code passes on the first run.",
        "Top sign · When the flower letter arrives, every problem gets AC.",
        "Good sign · The moonlight is lovely tonight — perfect for one more DP.",
        "Good sign · Inspiration falls like petals; reach out and catch it.",
        "Fair sign · Petals fall at just the speed of your AC.",
        "Fair sign · WA is the wind; AC is the blooming season.",
        "Fair sign · Segment trees blossom; persistence sprouts.",
        "Fair sign · Solving problems is like flower-viewing — take it slow.",
        "Fair sign · Debug like arranging flowers — one branch at a time.",
        "Fair sign · Write slowly, fix slowly; flowers will bloom, problems will pass.",
        "Good sign · By the next cherry season, you'll be the expert.",
        "Top sign · Fear not the lonely road; one good write-up wins hearts.",
        "Good sign · Data structures are just the pot; you are the bloom.",
        "Fair sign · Today favors calm thinking; avoid hasty submissions.",
      ],
    }
  : {
      toneToLight: "切换到亮色背景",
      toneToDark: "切换到深色背景",
      currentBackground: "当前背景：",
      currentTheme: "当前主题：",
      drawerOpen: "打开导航菜单",
      drawerClose: "关闭导航菜单",
      searchHint: "输入关键词，搜索站内文章标题与正文。",
      searchSearching: "正在翻找桃花笺…",
      searchEmpty: "没有找到相关的文章，换个关键词试试看。",
      searchFound: (n) => `找到 ${n} 篇相关文章`,
      searchNotReady: "搜索索引尚未就绪。请先执行 npm run build，再通过 npm run preview 或部署后的网站访问。",
      searchUntitled: "未命名文章",
      copyCode: "复制代码",
      copyCodeAria: "复制这段代码",
      copiedCode: "已复制 ✓",
      copyFailed: "复制失败",
      copiedMarkdown: "已复制 Markdown ✓",
      flowerSignLabel: "今日花签",
      flowerSigns: [
        "上上签 · 桃花朵朵开，代码一遍过。",
        "上上签 · 花信一到，诸题皆 AC。",
        "上签 · 今晚月色很好，适合推一题 DP。",
        "上签 · 灵感如落英，伸手接住就成型。",
        "中上签 · 花瓣落下的速度，刚好够你 AC。",
        "中上签 · WA 是风，AC 是花期。",
        "中签 · 线段树会开花，坚持会发芽。",
        "中签 · 刷题如赏花，别急，慢慢来。",
        "中签 · 调试如折花，一枝一枝来。",
        "中签 · 慢慢写，慢慢改，花会开，题会过。",
        "上签 · 樱花再开的时候，你已经是大佬了。",
        "上上签 · 莫愁前路无知己，题解一发就三连。",
        "上签 · 数据结构只是花盆，你才是花开。",
        "中签 · 今日宜静心，忌莽撞提交。",
      ],
    };
const isHome = Boolean($(".hero[data-home-hero]"));
const mqNarrow = window.matchMedia("(max-width: 760px)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const storageGet = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const storageSet = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode / file protocol can reject localStorage */
  }
};

/* ──────────────────────────────────────────────────────────────────
   Scenes & theme
   ────────────────────────────────────────────────────────────────── */
const scenes = [
  { id: "chixiao", name: "赤霄花月", tags: "墨夜 · 红月 · 桃花", tone: "dark", accent: "#ffb38f", img: "/assets/chixiao.webp" },
  { id: "zhuqiang", name: "朱墙月洞", tags: "朱漆 · 月门 · 游园", tone: "dark", accent: "#ffd29b", img: "/assets/zhuqiang.webp" },
  { id: "qianling", name: "千灯夜巷", tags: "长街 · 千灯 · 烟火", tone: "dark", accent: "#ffc185", img: "/assets/qianling.webp" },
  { id: "zhumo", name: "宣纸朱墨", tags: "宣纸 · 朱砂 · 水墨", tone: "light", accent: "#9d1b36", img: "/assets/zhumo.webp" },
];
const mobileImg = "/assets/chixiao-mobile.webp";
const toneButton = $("#tone-toggle");

const bootId = root.dataset.scene || "zhumo";
let current = Math.max(0, scenes.findIndex((s) => s.id === bootId));
let lastDark = storageGet("feiye-last-dark") || "chixiao";
if (!scenes.some((s) => s.id === lastDark && s.tone === "dark")) lastDark = "chixiao";
let tone = body.dataset.tone === "light" ? "light" : "dark";
let activeLayer = 0;
let loadToken = 0;
const layers = isHome ? [$("#scene-layer-a"), $("#scene-layer-b")] : [];
const dots = $$(".rail-dot");

function rememberScene(scene) {
  storageSet("feiye-scene", scene.id);
  if (scene.tone === "dark") {
    lastDark = scene.id;
    storageSet("feiye-last-dark", scene.id);
  }
}

function updateChrome(scene) {
  tone = scene.tone;
  root.dataset.scene = scene.id;
  root.dataset.tone = scene.tone;
  root.style.setProperty("--accent", scene.accent);
  body.dataset.scene = scene.id;
  body.dataset.tone = scene.tone;
  body.dataset.view = mqNarrow.matches ? "mobile" : "desktop";
  body.style.setProperty("--accent", scene.accent);
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", scene.tone === "light" ? "#f6ebd9" : "#0b0710");
  if (toneButton) {
    const label = scene.tone === "light" ? I18N.toneToDark : I18N.toneToLight;
    toneButton.setAttribute("aria-label", label);
    toneButton.title = label;
  }
  syncPetalTone();
  syncGiscusTheme();
}

function updateSceneCaption(scene, index) {
  const narrowName = scene.id === "chixiao" && mqNarrow.matches ? `${scene.name} · 竖屏版` : scene.name;
  const noEl = $("#scene-no");
  const nameEl = $("#scene-name");
  const tagsEl = $("#scene-tags");
  const railEl = $("#rail-current");
  if (noEl) noEl.textContent = pad2(index + 1);
  if (railEl) railEl.textContent = pad2(index + 1);
  if (nameEl) nameEl.textContent = narrowName;
  if (tagsEl) tagsEl.textContent = mqNarrow.matches && scene.id === "chixiao" ? "红月 · 花枝 · 飞檐" : scene.tags;
  dots.forEach((dot, i) => {
    const on = i === index;
    dot.classList.toggle("is-active", on);
    if (on) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}

/** 首页：切换真实背景 + 全站主题。 */
function applyScene(index, { instant = false, persist = true } = {}) {
  if (!isHome) return;
  if (mqNarrow.matches && index !== 0) index = 0;
  index = (index + scenes.length) % scenes.length;
  current = index;
  const scene = scenes[index];
  updateChrome(scene);
  if (persist) rememberScene(scene);
  updateSceneCaption(scene, index);
  const live = $("#scene-live");
  if (live) live.textContent = `${I18N.currentBackground}${scene.name}`;

  if (!layers[0] || !layers[1]) return;
  const incoming = layers[1 - activeLayer];
  const outgoing = layers[activeLayer];
  const source = mqNarrow.matches && index === 0 ? mobileImg : scene.img;
  const token = ++loadToken;
  const reveal = () => {
    if (token !== loadToken) return;
    incoming.classList.add("is-active");
    outgoing.classList.remove("is-active");
    activeLayer = 1 - activeLayer;
  };
  if (instant || incoming.getAttribute("src") === source) {
    incoming.src = source;
    reveal();
  } else {
    incoming.onload = reveal;
    incoming.onerror = reveal;
    incoming.src = source;
  }
}

/** 内页 / 主题按钮：只改变全站主题（亮色或暗色），不涉及首页图层。 */
function chooseTheme(sceneId, { persist = true } = {}) {
  const index = scenes.findIndex((s) => s.id === sceneId);
  if (index < 0) return;
  if (isHome) {
    applyScene(index, { persist });
    return;
  }
  current = index;
  const scene = scenes[index];
  if (scene.tone === "dark") lastDark = scene.id;
  updateChrome(scene);
  if (persist) rememberScene(scene);
  const live = $("#scene-live");
  if (live) live.textContent = `${I18N.currentTheme}${scene.name}`;
}

if (isHome) {
  $("#scene-prev")?.addEventListener("click", () => applyScene(current - 1));
  $("#scene-next")?.addEventListener("click", () => applyScene(current + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => applyScene(i)));
}

toneButton?.addEventListener("click", () => {
  if (body.dataset.tone === "light") chooseTheme(lastDark);
  else chooseTheme("zhumo");
});

window.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
  const tag = (event.target?.tagName || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select" || event.target?.isContentEditable) return;
  if (!isHome || mqNarrow.matches) return;
  // 只占用左右方向键；上下方向键留给正常滚动。
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    applyScene(current - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    applyScene(current + 1);
  }
});

/* ──────────────────────────────────────────────────────────────────
   Live falling petals (Canvas)
   ────────────────────────────────────────────────────────────────── */
// 新首页用整个 .home-stage 作为花瓣舞台；旧沉浸式 hero 也保留兼容。
const hero = $("[data-petal-host], .hero[data-home-hero]");
const canvas = $("#petal-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let bloomCanvas = null;
let bctx = null;
if (hero && canvas) {
  bloomCanvas = document.createElement("canvas");
  bloomCanvas.id = "petal-bloom-canvas";
  bloomCanvas.setAttribute("aria-hidden", "true");
  hero.insertBefore(bloomCanvas, canvas.nextSibling);
  bctx = bloomCanvas.getContext("2d");
}
const palettes = {
  dark: [
    ["#fff4e1", "#ffb4c1", "#e94e73"],
    ["#ffe5dc", "#ff95ad", "#bd2851"],
    ["#fff4d6", "#ffd29a", "#df8a5c"],
    ["#ffd7da", "#f47d96", "#a61b43"],
  ],
  light: [
    ["#fff0e2", "#ec7386", "#b6203e"],
    ["#fff2d1", "#edb16e", "#bf6c43"],
    ["#ffe0d5", "#f28a94", "#a8203c"],
  ],
};
let petals = [];
let blooms = [];
let cw = 0;
let ch = 0;
let dpr = 1;
let rafId = 0;
let lastTime = 0;
let petalTone = tone;

function randomColor() {
  const arr = palettes[petalTone] || palettes.dark;
  return arr[Math.floor(Math.random() * arr.length)];
}

function newPetal(fromTop) {
  const depth = Math.pow(Math.random(), 1.55);
  const narrowScale = cw < 620 ? 0.78 : 1;
  const size = (6.4 + depth * 11.5 + Math.random() * 2.2) * narrowScale;
  return {
    x: Math.random() * (cw + 60) - 30,
    y: fromTop ? -20 - Math.random() * 36 : Math.random() * (ch + 80) - 40,
    z: depth,
    size,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 1.5 + (Math.random() < 0.5 ? -0.5 : 0.5),
    flip: Math.random() * Math.PI * 2,
    flipSpeed: 0.85 + Math.random() * 1.75,
    fall: 20 + depth * 44 + Math.random() * 15,
    drift: 7 + depth * 23 + Math.random() * 8,
    sway: 11 + depth * 18 + Math.random() * 14,
    phase: Math.random() * Math.PI * 6,
    opacity: (0.43 + depth * 0.44) * (petalTone === "light" ? 0.84 : 1),
    color: randomColor(),
  };
}

function seedPetals() {
  const count = Math.max(32, Math.min(82, Math.round((cw * ch) / 21000)));
  petals = Array.from({ length: count }, () => newPetal(false));
  blooms = [];
}

function syncPetalTone() {
  if (petalTone === tone) return;
  const wasLight = petalTone === "light";
  petalTone = tone;
  for (const petal of petals) {
    petal.color = randomColor();
    // 保证来回切换后透明度落在合理范围。
    if (petalTone === "light" && !wasLight) petal.opacity *= 0.84;
    if (petalTone === "dark" && wasLight) petal.opacity = Math.min(0.92, petal.opacity / 0.84);
  }
  for (const bloom of blooms) bloom.color = randomColor();
  if (reduceMotion.matches && ctx) renderFrame(0);
}

function resizeCanvas() {
  if (!hero || !canvas || !ctx) return;
  const rect = hero.getBoundingClientRect();
  cw = Math.max(1, rect.width);
  ch = Math.max(1, rect.height);
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(cw * dpr);
  canvas.height = Math.round(ch * dpr);
  canvas.style.width = `${cw}px`;
  canvas.style.height = `${ch}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (bloomCanvas && bctx) {
    bloomCanvas.width = Math.round(cw * dpr);
    bloomCanvas.height = Math.round(ch * dpr);
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  seedPetals();
  if (reduceMotion.matches) renderFrame(0);
}

function petalPath(c = ctx) {
  c.beginPath();
  c.moveTo(0, 1.02);
  c.bezierCurveTo(-0.43, 0.72, -0.91, 0.32, -1.0, -0.17);
  c.bezierCurveTo(-1.11, -0.67, -0.9, -1.17, -0.53, -1.33);
  c.bezierCurveTo(-0.3, -1.46, -0.13, -1.4, 0, -1.17);
  c.bezierCurveTo(0.13, -1.4, 0.33, -1.46, 0.57, -1.33);
  c.bezierCurveTo(0.93, -1.17, 1.13, -0.73, 1.0, -0.17);
  c.bezierCurveTo(0.9, 0.27, 0.43, 0.7, 0, 1.02);
  c.closePath();
}

function drawPetal(petal) {
  ctx.save();
  ctx.globalAlpha = petal.opacity;
  ctx.translate(petal.x, petal.y);
  ctx.rotate(petal.rot);
  const squash = 0.32 + 0.68 * Math.abs(Math.cos(petal.flip));
  ctx.scale(petal.size, petal.size * squash);
  if (petal.z > 0.82) {
    ctx.shadowColor = "rgba(255,98,126,.38)";
    ctx.shadowBlur = 10;
  }
  const gradient = ctx.createLinearGradient(0, -1.32, 0.2, 1.04);
  gradient.addColorStop(0, petal.color[0]);
  gradient.addColorStop(0.5, petal.color[1]);
  gradient.addColorStop(1, petal.color[2]);
  ctx.fillStyle = gradient;
  petalPath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(255,248,240,.38)";
  ctx.lineWidth = 0.075;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-0.52, -0.92);
  ctx.bezierCurveTo(-0.79, -0.68, -0.78, -0.4, -0.61, -0.19);
  ctx.stroke();
  ctx.strokeStyle = "rgba(111,19,51,.18)";
  ctx.lineWidth = 0.06;
  ctx.beginPath();
  ctx.moveTo(0, 0.88);
  ctx.quadraticCurveTo(-0.16, 0.02, 0, -0.96);
  ctx.stroke();
  ctx.restore();
}

const BLOOM_LIFE = 4.6;

function easeOutCubic(t) {
  const k = 1 - Math.min(1, Math.max(0, t));
  return 1 - k * k * k;
}

function easeOutBack(t) {
  const x = Math.min(1, Math.max(0, t)) - 1;
  return 1 + 2.70158 * x * x * x + 1.70158 * x * x;
}

function newBloom(petal) {
  return {
    x: petal.x,
    y: petal.y,
    rot: petal.rot,
    size: Math.max(32, Math.min(46, petal.size * 2.8)),
    color: petal.color,
    age: 0,
    life: BLOOM_LIFE,
    sparks: Array.from({ length: 10 }, (_, i) => ({
      angle: (i / 10) * Math.PI * 2 + (Math.random() - 0.5) * 0.45,
      speed: 28 + Math.random() * 34,
      r: 1.2 + Math.random() * 1.6,
    })),
  };
}

// 点击飘落的单瓣后原地舒展成一朵五瓣桃花，短暂停留后淡出，原花瓣从顶部重新飘落。
function drawBlossom(bloom) {
  if (!bctx) return;
  const ctx = bctx;
  const still = reduceMotion.matches;
  const age = still ? 0.7 : bloom.age;
  const openT = Math.min(1, age / 0.68);
  const unfold = easeOutCubic(openT);
  const scale = still ? 1 : Math.max(0.18, easeOutBack(openT));
  const alpha = still ? 0.96 : Math.min(1, age / 0.15) * Math.min(1, Math.max(0, (bloom.life - age) / 1.15));
  if (alpha <= 0.01) return;

  const x = bloom.x;
  const y = bloom.y + (still ? 0 : Math.sin(age * 2.4) * 2.2);
  const R = bloom.size;

  if (!still && bloom.age < 0.95) {
    const ringT = bloom.age / 0.95;
    ctx.save();
    ctx.globalAlpha = (1 - ringT) * 0.42;
    ctx.strokeStyle = petalTone === "light" ? "#d84b70" : "#ffc2cf";
    ctx.lineWidth = 1.6 * (1 - ringT * 0.5);
    ctx.beginPath();
    ctx.arc(x, y, R * (0.45 + ringT * 1.2), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  if (!still && bloom.age < 1.35) {
    const sparkAlpha = (1 - bloom.age / 1.35) * alpha;
    ctx.save();
    for (const spark of bloom.sparks) {
      const dist = R * 0.45 + spark.speed * bloom.age;
      ctx.globalAlpha = sparkAlpha * 0.85;
      ctx.fillStyle = "#ffd98a";
      ctx.beginPath();
      ctx.arc(x + Math.cos(spark.angle) * dist, y + Math.sin(spark.angle) * dist, spark.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(bloom.rot + (still ? 0 : age * 0.16));

  const s = (R / 2.45) * scale;
  const widthScale = s * (0.5 + 0.3 * unfold);
  const lenScale = s * (0.64 + 0.36 * unfold);
  for (let i = 0; i < 5; i++) {
    const angle = (i - 2) * (Math.PI * 2 / 5) * unfold;
    ctx.save();
    ctx.rotate(angle);
    ctx.scale(widthScale, lenScale);
    ctx.translate(0, -1.05);
    ctx.shadowColor = petalTone === "light" ? "rgba(206,52,92,.26)" : "rgba(255,98,126,.42)";
    ctx.shadowBlur = 14;
    const gradient = ctx.createLinearGradient(0, -1.45, 0.18, 1.04);
    gradient.addColorStop(0, bloom.color[0]);
    gradient.addColorStop(0.48, bloom.color[1]);
    gradient.addColorStop(1, bloom.color[2]);
    ctx.fillStyle = gradient;
    petalPath(ctx);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(255,248,240,.5)";
    ctx.lineWidth = 0.06;
    ctx.stroke();
    ctx.strokeStyle = "rgba(135,22,58,.18)";
    ctx.lineWidth = 0.05;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0.62);
    ctx.quadraticCurveTo(-0.12, -0.1, 0, -0.96);
    ctx.stroke();
    ctx.restore();
  }

  const stamenAlpha = still ? 1 : Math.min(1, Math.max(0, (unfold - 0.3) / 0.7));
  if (stamenAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = alpha * stamenAlpha;
    const innerR = R * 0.07 * scale;
    const outerR = R * 0.66 * scale;
    ctx.strokeStyle = petalTone === "light" ? "rgba(176,44,78,.72)" : "rgba(255,190,160,.78)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.18;
      const tipR = outerR * (i % 2 === 0 ? 1 : 0.86);
      const tx = Math.cos(a) * tipR;
      const ty = Math.sin(a) * tipR;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
      ctx.quadraticCurveTo(Math.cos(a + 0.12) * tipR * 0.62, Math.sin(a + 0.12) * tipR * 0.62, tx, ty);
      ctx.stroke();
      ctx.fillStyle = "#ffd477";
      ctx.beginPath();
      ctx.arc(tx, ty, Math.max(1.4, R * 0.048), 0, Math.PI * 2);
      ctx.fill();
    }
    const coreR = R * 0.15 * scale;
    const coreGrad = ctx.createRadialGradient(-coreR * 0.25, -coreR * 0.25, coreR * 0.1, 0, 0, coreR);
    coreGrad.addColorStop(0, "#fff4c8");
    coreGrad.addColorStop(0.55, "#f7c668");
    coreGrad.addColorStop(1, "#df8b3c");
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, coreR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function bloomNearestPetal(event) {
  if (!canvas || !ctx || (event.button != null && event.button > 0)) return;
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  if (x < 0 || y < 0 || x > cw || y > ch) return;
  if (reduceMotion.matches) {
    for (let i = blooms.length - 1; i >= 0; i--) {
      if (Math.hypot(blooms[i].x - x, blooms[i].y - y) <= blooms[i].size) {
        event.preventDefault();
        event.stopPropagation();
        blooms.splice(i, 1);
        renderBlooms(0);
        return;
      }
    }
  }
  let hitIndex = -1;
  let bestDist = Infinity;
  for (let i = petals.length - 1; i >= 0; i--) {
    const petal = petals[i];
    const dist = Math.hypot(petal.x - x, petal.y - y);
    const reach = Math.max(22, petal.size * 2.0);
    if (dist <= reach && dist < bestDist) {
      bestDist = dist;
      hitIndex = i;
    }
  }
  if (hitIndex === -1) return;
  // 仅在命中花瓣时拦截默认跳转，未命中时卡片、链接、按钮行为保持原样。
  event.preventDefault();
  event.stopPropagation();
  const picked = petals[hitIndex];
  blooms.push(newBloom(picked));
  if (blooms.length > 16) blooms.shift();
  Object.assign(picked, newPetal(true), { y: -20 - Math.random() * 28 });
  if (reduceMotion.matches) renderBlooms(0);
}

if (hero && canvas) hero.addEventListener("click", bloomNearestPetal, true);

function renderBlooms(dt) {
  if (!bctx) return;
  bctx.clearRect(0, 0, cw, ch);
  for (let i = blooms.length - 1; i >= 0; i--) {
    const bloom = blooms[i];
    if (dt > 0) bloom.age += dt;
    if (bloom.age >= bloom.life) {
      blooms.splice(i, 1);
      continue;
    }
    drawBlossom(bloom);
  }
}

function renderFrame(dt) {
  if (!ctx) return;
  ctx.clearRect(0, 0, cw, ch);
  for (const petal of petals) {
    if (dt > 0) {
      petal.y += petal.fall * dt;
      petal.x += (petal.drift + Math.sin(petal.phase + petal.y * 0.0018 * 0.7) * petal.sway * 0.38) * dt;
      petal.rot += petal.rotSpeed * dt;
      petal.flip += petal.flipSpeed * dt;
      petal.phase += (petal.sway / 28) * dt;
      if (petal.y > ch + 34 || petal.x > cw + 56) {
        const replacement = newPetal(true);
        Object.assign(petal, replacement, { y: -20 - Math.random() * 28 });
        if (Math.random() < 0.55) petal.x = Math.random() * cw;
      } else if (petal.x < -70) {
        petal.x = cw + 30;
      }
    }
    drawPetal(petal);
  }
  renderBlooms(dt);
}

function loop(now) {
  if (document.hidden) {
    lastTime = now;
    rafId = requestAnimationFrame(loop);
    return;
  }
  const dt = Math.min(0.04, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  renderFrame(dt);
  rafId = requestAnimationFrame(loop);
}

function startPetals() {
  if (!ctx || !canvas) return;
  cancelAnimationFrame(rafId);
  petalTone = tone;
  resizeCanvas();
  if (reduceMotion.matches) {
    renderFrame(0);
    return;
  }
  lastTime = performance.now();
  rafId = requestAnimationFrame(loop);
}

window.addEventListener("resize", () => {
  if (!hero) return;
  clearTimeout(window.__feiyeResize);
  window.__feiyeResize = setTimeout(startPetals, 150);
});

mqNarrow.addEventListener("change", (event) => {
  if (isHome) {
    if (event.matches) {
      applyScene(0, { instant: true, persist: false });
    } else {
      const saved = storageGet("feiye-scene") || "chixiao";
      applyScene(Math.max(0, scenes.findIndex((s) => s.id === saved)), { instant: true, persist: false });
    }
    window.setTimeout(startPetals, 90);
  } else {
    body.dataset.view = event.matches ? "mobile" : "desktop";
    if (hero) window.setTimeout(startPetals, 90);
  }
});
reduceMotion.addEventListener?.("change", startPetals);
document.addEventListener("visibilitychange", () => {
  lastTime = performance.now();
});

/* ──────────────────────────────────────────────────────────────────
   Mobile drawer
   ────────────────────────────────────────────────────────────────── */
const drawer = $("#mobile-drawer");
const menuToggle = $("#menu-toggle");

function setDrawer(open) {
  if (!drawer || !menuToggle) return;
  drawer.hidden = !open;
  body.classList.toggle("drawer-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? I18N.drawerClose : I18N.drawerOpen);
  if (open) {
    closeSearch();
    window.setTimeout(() => $("#drawer-close")?.focus(), 40);
  } else if (drawer.contains(document.activeElement)) {
    menuToggle.focus();
  }
}

menuToggle?.addEventListener("click", () => setDrawer(Boolean(drawer?.hidden)));
$("#drawer-close")?.addEventListener("click", () => setDrawer(false));
$$("[data-close-drawer]").forEach((el) => el.addEventListener("click", () => setDrawer(false)));
$$(".drawer-link").forEach((el) => el.addEventListener("click", () => setDrawer(false)));

/* ──────────────────────────────────────────────────────────────────
   Pagefind search
   ────────────────────────────────────────────────────────────────── */
const searchBtn = $("#search-toggle");
const searchPop = $("#search-pop");
const searchInput = $("#search-input");
const searchMsg = $("#search-msg");
const searchResults = $("#search-results");
let pagefind = null;
let pagefindLoading = null;
let searchSeq = 0;

async function loadPagefind() {
  if (pagefind) return pagefind;
  if (!pagefindLoading) {
    pagefindLoading = import(/* @vite-ignore */ "/pagefind/pagefind.js").then(async (mod) => {
      pagefind = mod;
      try {
        await pagefind.options({ excerptLength: 150 });
      } catch {
        /* older Pagefind builds have no options() */
      }
      return pagefind;
    });
  }
  return pagefindLoading;
}

function clearResults() {
  if (searchResults) searchResults.replaceChildren();
}

function setSearchMessage(text) {
  if (!searchMsg) return;
  searchMsg.textContent = text;
  searchMsg.classList.add("is-show");
}

function renderSearchResults(items) {
  if (!searchResults) return;
  searchResults.replaceChildren();
  for (const item of items) {
    const link = document.createElement("a");
    link.className = "search-result";
    link.href = item.url;
    const title = document.createElement("span");
    title.className = "search-result-title";
    let titleText = item.meta?.title || I18N.searchUntitled;
    titleText = titleText.replace(/\s*·\s*绯夜花信\s*$/, "");
    title.textContent = titleText;
    const excerpt = document.createElement("span");
    excerpt.className = "search-result-excerpt";
    excerpt.innerHTML = item.excerpt || "";
    const path = document.createElement("span");
    path.className = "search-result-path";
    path.textContent = item.url;
    link.append(title, excerpt, path);
    searchResults.appendChild(link);
  }
}

async function runSearch(rawQuery) {
  const query = rawQuery.trim();
  const seq = ++searchSeq;
  if (!query) {
    clearResults();
    setSearchMessage(I18N.searchHint);
    return;
  }
  clearResults();
  setSearchMessage(I18N.searchSearching);
  try {
    const pf = await loadPagefind();
    const result = await pf.search(query);
    if (seq !== searchSeq) return;
    const top = result.results.slice(0, 6);
    if (!top.length) {
      setSearchMessage(I18N.searchEmpty);
      return;
    }
    const data = await Promise.all(top.map((entry) => entry.data()));
    if (seq !== searchSeq) return;
    setSearchMessage(I18N.searchFound(result.results.length));
    renderSearchResults(data);
  } catch (error) {
    if (seq !== searchSeq) return;
    console.warn("[feiye] Pagefind is not available yet:", error);
    setSearchMessage(I18N.searchNotReady);
  }
}

let searchTimer = 0;
function openSearch() {
  if (!searchPop || !searchBtn || !searchInput) return;
  setDrawer(false);
  searchPop.hidden = false;
  searchBtn.setAttribute("aria-expanded", "true");
  window.setTimeout(() => searchInput.focus(), 40);
  if (searchInput.value.trim()) runSearch(searchInput.value);
}

function closeSearch() {
  if (!searchPop || !searchBtn) return;
  if (searchPop.hidden) return;
  searchPop.hidden = true;
  searchBtn.setAttribute("aria-expanded", "false");
}

searchBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  if (searchPop.hidden) openSearch();
  else closeSearch();
});
searchInput?.addEventListener("input", () => {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(() => runSearch(searchInput.value), 170);
});
searchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSearch();
    searchBtn.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!searchPop || searchPop.hidden) return;
  if (!searchPop.contains(event.target) && !searchBtn?.contains(event.target)) closeSearch();
});
document.addEventListener("keydown", (event) => {
  const tag = (event.target?.tagName || "").toLowerCase();
  const typing = tag === "input" || tag === "textarea" || event.target?.isContentEditable;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (searchPop.hidden) openSearch();
    else searchInput?.focus();
    return;
  }
  if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    openSearch();
    return;
  }
  if (event.key === "Escape") {
    if (searchPop && !searchPop.hidden) {
      closeSearch();
      searchBtn.focus();
    } else if (drawer && !drawer.hidden) {
      setDrawer(false);
    }
  }
});

/* ──────────────────────────────────────────────────────────────────
   Code copy + Markdown copy
   ────────────────────────────────────────────────────────────────── */
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to execCommand */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-2000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

function flashLabel(button, label, text, ms = 1600) {
  if (!button || !label) return;
  const original = button.dataset.originalLabel || label.textContent || "";
  button.dataset.originalLabel = original;
  label.textContent = text;
  button.classList.add("is-copied");
  window.setTimeout(() => {
    label.textContent = original;
    button.classList.remove("is-copied");
  }, ms);
}

$$(".prose pre").forEach((pre) => {
  if (pre.closest("[data-no-copy]")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-code";
  button.textContent = I18N.copyCode;
  button.setAttribute("aria-label", I18N.copyCodeAria);
  button.addEventListener("click", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    const code = pre.querySelector("code");
    const ok = await copyText(code ? code.innerText : pre.innerText);
    if (ok) {
      button.textContent = I18N.copiedCode;
      button.classList.add("is-copied");
      window.setTimeout(() => {
        button.textContent = I18N.copyCode;
        button.classList.remove("is-copied");
      }, 1600);
    } else {
      button.textContent = I18N.copyFailed;
    }
  });
  pre.appendChild(button);
});

const copyMarkdownBtn = $("#copy-markdown");
if (copyMarkdownBtn) {
  copyMarkdownBtn.addEventListener("click", async () => {
    const sourceEl = $("#markdown-source");
    let source = "";
    try {
      source = JSON.parse(sourceEl?.textContent || '""');
    } catch {
      source = "";
    }
    const label = copyMarkdownBtn.querySelector("span") || copyMarkdownBtn;
    const ok = await copyText(source);
    flashLabel(copyMarkdownBtn, label, ok ? I18N.copiedMarkdown : I18N.copyFailed);
  });
}

/* ──────────────────────────────────────────────────────────────────
   Reading progress, TOC active link, back-to-top
   ────────────────────────────────────────────────────────────────── */
const progress = $("#reading-progress");
const backToTop = $("#back-to-top");
const tocLinks = $$(".toc-link");
const headingPairs = [];
const seenIds = new Set();
for (const link of tocLinks) {
  const href = link.getAttribute("href") || "";
  const id = decodeURIComponent(href.replace(/^#/, ""));
  if (!id || seenIds.has(id)) continue;
  const el = document.getElementById(id);
  if (!el) continue;
  seenIds.add(id);
  headingPairs.push({ id, el });
}

let scrollTicking = false;
function updateScrollUI() {
  if (progress) {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  }
  if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 620);
  if (tocLinks.length) {
    let activeId = "";
    for (const pair of headingPairs) {
      if (pair.el.getBoundingClientRect().top <= 150) activeId = pair.id;
      else break;
    }
    tocLinks.forEach((link) => {
      const id = decodeURIComponent((link.getAttribute("href") || "").replace(/^#/, ""));
      const on = Boolean(activeId) && id === activeId;
      link.classList.toggle("is-active", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }
}

window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(() => {
    updateScrollUI();
    scrollTicking = false;
  });
}, { passive: true });

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
});

/* ──────────────────────────────────────────────────────────────────
   今日花签 · 点击头像触发的每日彩蛋（同一天翻出同一支签）
   ────────────────────────────────────────────────────────────────── */
let flowerSignCard = null;
let flowerSignTimer = 0;

/** 以本地日期字符串做确定性散列：一天一签，刷新不变。 */
function todayFlowerSign() {
  const signs = I18N.flowerSigns || [];
  if (!signs.length) return "";
  const now = new Date();
  const key = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  return signs[hash % signs.length];
}

function hideFlowerSign() {
  if (!flowerSignCard) return;
  flowerSignCard.classList.remove("is-visible");
  window.clearTimeout(flowerSignTimer);
}

function showFlowerSign() {
  if (!avatarButton) return;
  const text = todayFlowerSign();
  if (!text) return;
  if (!flowerSignCard) {
    flowerSignCard = document.createElement("div");
    flowerSignCard.className = "flower-sign";
    flowerSignCard.setAttribute("role", "status");
    flowerSignCard.addEventListener("click", hideFlowerSign);
    const label = document.createElement("span");
    label.className = "flower-sign-label";
    const body = document.createElement("p");
    flowerSignCard.append(label, body);
    document.body.appendChild(flowerSignCard);
  }
  const labelEl = flowerSignCard.querySelector(".flower-sign-label");
  const bodyEl = flowerSignCard.querySelector("p");
  if (labelEl) labelEl.textContent = `✦ ${I18N.flowerSignLabel}`;
  if (bodyEl) bodyEl.textContent = text;
  flowerSignCard.classList.add("is-visible");
  // 跟随头像定位（小屏时左右收敛进视口）。
  const rect = avatarButton.getBoundingClientRect();
  const cardW = flowerSignCard.offsetWidth || 248;
  const left = Math.min(Math.max(rect.left, 14), Math.max(14, window.innerWidth - cardW - 14));
  flowerSignCard.style.left = `${Math.round(left)}px`;
  flowerSignCard.style.top = `${Math.round(rect.bottom + 12)}px`;
  window.clearTimeout(flowerSignTimer);
  flowerSignTimer = window.setTimeout(hideFlowerSign, 9000);
}

/* ──────────────────────────────────────────────────────────────────
   Author avatar · playful left/right wobble on click
   ────────────────────────────────────────────────────────────────── */
const avatarButton = $("#avatar-button");
let avatarWobbleTimer = 0;
if (avatarButton) {
  avatarButton.addEventListener("click", () => {
    avatarButton.classList.remove("is-wobbling");
    // Force a reflow so repeated clicks retrigger the keyframes.
    void avatarButton.offsetWidth;
    avatarButton.classList.add("is-wobbling");
    window.clearTimeout(avatarWobbleTimer);
    avatarWobbleTimer = window.setTimeout(() => avatarButton.classList.remove("is-wobbling"), 1150);
    showFlowerSign();
  });
  avatarButton.addEventListener("animationend", (event) => {
    if (event.target instanceof Element && event.target.classList.contains("avatar-inner")) {
      avatarButton.classList.remove("is-wobbling");
      window.clearTimeout(avatarWobbleTimer);
    }
  });
}

/* ──────────────────────────────────────────────────────────────────
   Homepage background banner · generated + user-provided images
   ────────────────────────────────────────────────────────────────── */
const bannerHost = $("#home-banner");
const bannerDataEl = $("#banner-data");
let bannerItems = [];
try {
  bannerItems = JSON.parse(bannerDataEl?.textContent || "[]");
} catch {
  bannerItems = [];
}
const bannerLayers = [$("#banner-layer-a"), $("#banner-layer-b")];
const bannerDots = $$(".banner-dot");
const bannerTag = $("#banner-tag");
const bannerName = $("#banner-name");
const bannerCurrent = $("#banner-current");
let bannerIndex = 0;
let activeBannerLayer = 0;
let bannerToken = 0;

function updateBannerCaption(item, index) {
  if (bannerTag) bannerTag.textContent = item.tag;
  if (bannerName) bannerName.textContent = item.name;
  if (bannerCurrent) bannerCurrent.textContent = pad2(index + 1);
  bannerDots.forEach((dot, i) => {
    const on = i === index;
    dot.classList.toggle("is-active", on);
    if (on) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
  const live = $("#banner-live");
  if (live) live.textContent = `${I18N.currentBackground}${item.name}`;
}

function applyBanner(index, { instant = false, persist = true } = {}) {
  if (!bannerHost || !bannerItems.length) return;
  index = (index + bannerItems.length) % bannerItems.length;
  bannerIndex = index;
  const item = bannerItems[index];
  const incoming = bannerLayers[1 - activeBannerLayer];
  const outgoing = bannerLayers[activeBannerLayer];
  if (!incoming || !outgoing) return;
  const token = ++bannerToken;
  const reveal = () => {
    if (token !== bannerToken) return;
    incoming.alt = item.alt;
    incoming.classList.add("is-active");
    outgoing.classList.remove("is-active");
    incoming.removeAttribute("aria-hidden");
    outgoing.setAttribute("aria-hidden", "true");
    activeBannerLayer = 1 - activeBannerLayer;
    // Caption / dots / saved state follow the image that actually became visible.
    // This avoids showing a new name while rapid clicks still have an old image fading.
    updateBannerCaption(item, index);
    if (persist) storageSet("feiye-banner-index", String(index));
  };
  if (instant || incoming.getAttribute("src") === item.src) {
    incoming.alt = item.alt;
    incoming.src = item.src;
    reveal();
  } else {
    incoming.alt = item.alt;
    incoming.onload = reveal;
    incoming.onerror = reveal;
    incoming.src = item.src;
  }
}

if (bannerHost && bannerItems.length) {
  $("#banner-prev")?.addEventListener("click", (event) => {
    event.stopPropagation();
    applyBanner(bannerIndex - 1);
  });
  $("#banner-next")?.addEventListener("click", (event) => {
    event.stopPropagation();
    applyBanner(bannerIndex + 1);
  });
  bannerDots.forEach((dot, index) => {
    dot.addEventListener("click", (event) => {
      event.stopPropagation();
      applyBanner(index);
    });
  });
  const bannerViewport = $("#banner-viewport");
  bannerViewport?.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("button")) return;
    applyBanner(bannerIndex + 1);
  });
  bannerHost.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      applyBanner(bannerIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      applyBanner(bannerIndex + 1);
    }
  });
  let savedBanner = Number(storageGet("feiye-banner-index"));
  if (!Number.isInteger(savedBanner) || savedBanner < 0 || savedBanner >= bannerItems.length) savedBanner = 0;
  applyBanner(savedBanner, { instant: true, persist: false });
  // Warm the cache once the page is ready so switching feels instant.
  bannerItems.forEach((item) => {
    const preload = new Image();
    preload.src = item.src;
  });
  // Autoplay: advance every 9s. Pauses while hovering the banner;
  // skipped entirely when the tab is hidden or the user prefers reduced motion.
  const BANNER_AUTOPLAY_MS = 9000;
  let bannerAutoplayPaused = false;
  let bannerAutoplayTimer = 0;
  const stopBannerAutoplay = () => window.clearInterval(bannerAutoplayTimer);
  const startBannerAutoplay = () => {
    stopBannerAutoplay();
    if (reduceMotion.matches) return;
    bannerAutoplayTimer = window.setInterval(() => {
      if (document.hidden || bannerAutoplayPaused) return;
      applyBanner(bannerIndex + 1);
    }, BANNER_AUTOPLAY_MS);
  };
  bannerHost.addEventListener("pointerenter", () => {
    bannerAutoplayPaused = true;
  });
  bannerHost.addEventListener("pointerleave", () => {
    bannerAutoplayPaused = false;
  });
  startBannerAutoplay();
  reduceMotion.addEventListener?.("change", startBannerAutoplay);
}

/* ──────────────────────────────────────────────────────────────────
   Comments: giscus (article pages) + Twikoo (guestbook)
   配置来自 src/data/comments.ts，经页面上的 JSON script 传入；
   参数未填齐时组件根本不会渲染 host，这里自然什么都不做。
   ────────────────────────────────────────────────────────────────── */
/** 站点明暗主题对应的 giscus 皮肤。 */
function currentGiscusTheme() {
  return body.dataset.tone === "light" ? "light" : "dark_dimmed";
}

/** 明暗切换后让已加载的 giscus iframe 换肤。 */
function syncGiscusTheme() {
  const frame = document.querySelector("iframe.giscus-frame");
  if (!frame || !frame.contentWindow) return;
  frame.contentWindow.postMessage(
    { giscus: { setConfig: { theme: currentGiscusTheme() } } },
    "https://giscus.app",
  );
}

const giscusHostEl = $("#giscus-host");
const giscusConfigEl = $("#giscus-config");
if (giscusHostEl && giscusConfigEl) {
  try {
    const cfg = JSON.parse(giscusConfigEl.textContent || "{}");
    if (cfg.repo && cfg.repoId && cfg.categoryId) {
      const s = document.createElement("script");
      s.src = "https://giscus.app/client.js";
      s.async = true;
      s.crossOrigin = "anonymous";
      s.dataset.repo = cfg.repo;
      s.dataset.repoId = cfg.repoId;
      s.dataset.category = cfg.category || "";
      s.dataset.categoryId = cfg.categoryId;
      s.dataset.mapping = cfg.mapping || "pathname";
      s.dataset.strict = "1";
      s.dataset.reactionsEnabled = cfg.reactionsEnabled === false ? "0" : "1";
      s.dataset.emitMetadata = "0";
      s.dataset.inputPosition = "top";
      s.dataset.theme = currentGiscusTheme();
      s.dataset.lang = isEnglish ? "en" : "zh-CN";
      giscusHostEl.appendChild(s);
    }
  } catch {
    /* malformed config — leave the host empty */
  }
}

const twikooHostEl = $("#twikoo-host");
const twikooConfigEl = $("#twikoo-config");
if (twikooHostEl && twikooConfigEl) {
  try {
    const cfg = JSON.parse(twikooConfigEl.textContent || "{}");
    if (cfg.envId) {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/twikoo@1.6/dist/twikoo.all.min.js";
      s.onload = () => {
        if (typeof window.twikoo === "function") {
          window.twikoo.init({
            envId: cfg.envId,
            el: "#twikoo-host",
            lang: isEnglish ? "en" : "zh-CN",
          });
        }
      };
      document.head.appendChild(s);
    }
  } catch {
    /* malformed config — leave the host empty */
  }
}

/* ──────────────────────────────────────────────────────────────────
   Boot
   ────────────────────────────────────────────────────────────────── */
tone = body.dataset.tone === "light" ? "light" : "dark";
if (isHome) {
  applyScene(current, { instant: true, persist: false });
} else {
  updateChrome(scenes[current] || scenes[0]);
}
if (hero && canvas && ctx) {
  if (mqNarrow.matches) window.setTimeout(startPetals, 40);
  else startPetals();
}
updateScrollUI();
window.requestAnimationFrame(() => document.documentElement.classList.add("is-ready"));
