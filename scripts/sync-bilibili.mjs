#!/usr/bin/env node
/**
 * 绯夜花信 · Bilibili 公开数据同步
 * ---------------------------------------------------------------------------
 * 只读取公开主页数据，不需要也不接受任何 Cookie、密码或 access_key。
 *
 * B 站部分匿名接口有频率风控，因此脚本采用「尽力更新 + 本地缓存兜底」：
 *   1. 账号资料 / 粉丝数：公开 card + relation 接口，通常稳定；
 *   2. 投稿列表：尝试 WBI 签名的 space 接口；若被风控，则保留上次快照；
 *   3. 每条视频的封面、标题、时长、播放量：用公开 view 接口按 bvid 获取；
 *   4. 首次运行时，用接入时已确认属于该 UID 的两个公开投稿作为种子。
 *
 * 用法：
 *   npm run sync:bili
 *   BILI_UID=... npm run sync:bili
 *   BILI_EXTRA_BVIDS=BV1xx,BV1yy npm run sync:bili
 */
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_FILE = path.join(ROOT, "src", "data", "bilibili.json");
const PUBLIC_DIR = path.join(ROOT, "public", "bili");
const COVER_DIR = path.join(PUBLIC_DIR, "covers");

const UID = process.env.BILI_UID || "3546934027488030";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// 首次接入时由公开动态 / 相关推荐确认属于该 UID 的投稿；后续可继续通过 WBI 接口发现新视频。
const SEED_BVIDS = ["BV1ihY265Eqc", "BV1LaY26CE7J"];
const EXTRA_BVIDS = (process.env.BILI_EXTRA_BVIDS || "")
  .split(",")
  .map((v) => v.trim())
  .filter(Boolean);

const REPORT = {
  profile: "unchanged",
  videoList: "cache",
  downloaded: 0,
  warnings: [],
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const sha1 = (text) => crypto.createHash("md5").update(text).digest("hex");

function baseHeaders(referer = `https://space.bilibili.com/${UID}`) {
  return {
    "user-agent": UA,
    accept: "application/json, text/plain, */*",
    "accept-language": "zh-CN,zh;q=0.9,en;q=0.8",
    referer,
    origin: "https://space.bilibili.com",
  };
}

async function tryJson(url, { headers = baseHeaders(), timeout = 22000 } = {}) {
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(timeout) });
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      /* risk-control pages are HTML */
    }
    return { ok: res.ok, status: res.status, json, text };
  } catch (error) {
    return { ok: false, status: 0, json: null, text: String(error?.message || error) };
  }
}

async function readCache() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, "utf8"));
  } catch {
    return null;
  }
}

/* ── WBI signer（供投稿列表接口使用） ───────────────────────────────────── */
const MIXIN_TAB = [
  46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19,
  29, 28, 14, 39, 12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4,
  22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36, 20, 34, 44, 52,
];

async function getWbiSigner() {
  const nav = await tryJson("https://api.bilibili.com/x/web-interface/nav", {
    headers: { "user-agent": UA, accept: "application/json" },
  });
  const wbi = nav.json?.data?.wbi_img;
  if (!wbi?.img_url || !wbi?.sub_url) return null;
  const img = wbi.img_url.split("/").pop().split(".")[0];
  const sub = wbi.sub_url.split("/").pop().split(".")[0];
  const raw = img + sub;
  const mixin = MIXIN_TAB.map((i) => raw[i]).join("").slice(0, 32);
  return (params) => {
    const p = { ...params, wts: Math.floor(Date.now() / 1000) };
    const q = Object.keys(p)
      .sort()
      .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(String(p[k]).replace(/[!'()*]/g, ""))}`)
      .join("&");
    return `${q}&w_rid=${sha1(q + mixin)}`;
  };
}

/* ── profile ────────────────────────────────────────────────────────────── */
async function fetchProfile(cache) {
  const card = await tryJson(`https://api.bilibili.com/x/web-interface/card?mid=${UID}&photo=true`);
  const relation = await tryJson(`https://api.bilibili.com/x/relation/stat?vmid=${UID}`);
  if (card.json?.code !== 0 || !card.json.data?.card) {
    REPORT.warnings.push(`账号资料接口未返回正常数据（${card.json?.message || card.status}）`);
    return cache?.profile ?? null;
  }
  const c = card.json.data.card;
  const base = cache?.profile ?? {};
  const profile = {
    uid: UID,
    name: c.name,
    face: normalisePic(c.face ?? base.face ?? ""),
    faceLocal: base.faceLocal ?? null,
    sign: c.sign || "这个人很神秘，什么都没有写。",
    level: c.level_info?.current_level ?? base.level ?? 0,
    vipLabel: c.vip?.label?.text || base.vipLabel || "",
    fans: relation.json?.code === 0 ? relation.json.data.follower : (c.fans ?? base.fans ?? 0),
    following: relation.json?.code === 0 ? relation.json.data.following : (c.attention ?? base.following ?? 0),
    archiveCount: card.json.data.archive_count ?? c.archive_count ?? base.archiveCount ?? 0,
    likes: card.json.data.like_num ?? base.likes ?? 0,
    spaceUrl: `https://space.bilibili.com/${UID}`,
  };
  REPORT.profile = "updated";
  return profile;
}

/* ── video discovery ────────────────────────────────────────────────────── */
async function discoverBvids(cache) {
  let discovered = [];
  let source = "cache";
  const cachedList = (cache?.videos ?? []).map((v) => v.bvid);

  // Strategy A: signed arc/search
  const sign = await getWbiSigner();
  if (sign) {
    const query = sign({
      mid: UID,
      pn: 1,
      ps: 30,
      order: "pubdate",
      platform: "web",
      web_location: 333.1387,
    });
    const arc = await tryJson(`https://api.bilibili.com/x/space/wbi/arc/search?${query}`);
    if (arc.json?.code === 0 && Array.isArray(arc.json.data?.list?.vlist)) {
      discovered = arc.json.data.list.vlist.map((v) => v.bvid).filter(Boolean);
      source = "wbi-arc-search";
    } else {
      REPORT.warnings.push(`投稿列表接口触发风控（${arc.json?.code ?? arc.status}），使用已有快照兜底`);
    }
  }

  // Strategy B: public dynamic feed is also best-effort.
  if (!discovered.length) {
    const dyn = await tryJson(
      `https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/space?host_mid=${UID}`
    );
    if (dyn.json?.code === 0 && Array.isArray(dyn.json.data?.items)) {
      const fromDynamic = dyn.json.data.items
        .filter((it) => it.type === "DYNAMIC_TYPE_AV")
        .map((it) => it.modules?.module_dynamic?.major?.archive?.bvid)
        .filter(Boolean);
      if (fromDynamic.length) {
        discovered = fromDynamic;
        source = "public-dynamic-feed";
      }
    }
  }

  // Strategy C: cached snapshot + initial seed + optional manual extras.
  const merged = [...new Set([...discovered, ...cachedList, ...SEED_BVIDS, ...EXTRA_BVIDS])];
  if (!discovered.length && merged.length) source = cachedList.length ? "cache+seed" : "initial-public-seed";
  REPORT.videoList = source;
  return merged;
}

/* ── video detail ───────────────────────────────────────────────────────── */
function normalisePic(url) {
  if (!url) return "";
  return url.startsWith("//") ? `https:${url}` : url.replace(/^http:\/\//, "https://");
}

async function fetchVideo(bvid) {
  const res = await tryJson(`https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`, {
    headers: { "user-agent": UA, referer: "https://www.bilibili.com/", accept: "application/json" },
  });
  if (res.json?.code !== 0 || !res.json.data) {
    REPORT.warnings.push(`视频 ${bvid} 详情读取失败（${res.json?.message || res.status}）`);
    return null;
  }
  const d = res.json.data;
  if (String(d.owner?.mid) !== String(UID)) {
    REPORT.warnings.push(`视频 ${bvid} 不属于目标 UID，已跳过`);
    return null;
  }
  return {
    bvid: d.bvid,
    aid: String(d.aid),
    title: d.title,
    description: d.desc && d.desc !== "-" ? d.desc : "",
    publishedAt: new Date(Number(d.pubdate) * 1000).toISOString(),
    pubdate: Number(d.pubdate),
    duration: Number(d.duration),
    cover: normalisePic(d.pic),
    coverLocal: null,
    category: d.tname || d.tname_v2 || "",
    url: `https://www.bilibili.com/video/${d.bvid}/`,
    stats: {
      views: d.stat?.view ?? 0,
      danmaku: d.stat?.danmaku ?? 0,
      likes: d.stat?.like ?? 0,
      coins: d.stat?.coin ?? 0,
      favorites: d.stat?.favorite ?? 0,
      shares: d.stat?.share ?? 0,
      replies: d.stat?.reply ?? 0,
    },
  };
}

/* ── images ─────────────────────────────────────────────────────────────── */
async function fetchBuffer(url, referer = `https://space.bilibili.com/${UID}`) {
  try {
    const res = await fetch(url, {
      headers: { "user-agent": UA, referer },
      signal: AbortSignal.timeout(24000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const ab = await res.arrayBuffer();
    return Buffer.from(ab);
  } catch (error) {
    REPORT.warnings.push(`图片下载失败：${url}（${error.message}）`);
    return null;
  }
}

async function cacheImages(profile, videos) {
  await fs.mkdir(COVER_DIR, { recursive: true });
  if (profile?.face) {
    const buf = await fetchBuffer(profile.face);
    if (buf) {
      try {
        await sharp(buf).resize(240, 240, { fit: "cover" }).webp({ quality: 86 }).toFile(path.join(PUBLIC_DIR, "avatar.webp"));
        profile.faceLocal = "/bili/avatar.webp";
        REPORT.downloaded++;
      } catch (error) {
        REPORT.warnings.push(`头像处理失败：${error.message}`);
      }
    }
  }
  const coverCache = new Map();
  for (const video of videos) {
    if (!video.cover) continue;
    let local = coverCache.get(video.cover);
    if (!local) {
      const buf = await fetchBuffer(video.cover, `https://www.bilibili.com/video/${video.bvid}/`);
      if (buf) {
        local = `/bili/covers/${video.bvid}.webp`;
        try {
          await sharp(buf)
            .resize(1120, 630, { fit: "cover", position: "centre" })
            .webp({ quality: 84 })
            .toFile(path.join(PUBLIC_DIR, "covers", `${video.bvid}.webp`));
          REPORT.downloaded++;
        } catch (error) {
          REPORT.warnings.push(`视频封面处理失败：${error.message}`);
          local = null;
        }
      }
      coverCache.set(video.cover, local);
    }
    video.coverLocal = local;
  }
}

async function main() {
  const cache = await readCache();
  console.log(`[bili] syncing public profile for UID ${UID}…`);
  const profile = await fetchProfile(cache);
  if (!profile) throw new Error("无法读取账号资料，且本地没有可用缓存");

  const bvids = await discoverBvids(cache);
  const oldByBvid = new Map((cache?.videos ?? []).map((v) => [v.bvid, v]));
  const videos = [];
  for (const bvid of bvids) {
    const fresh = await fetchVideo(bvid);
    if (fresh) videos.push(fresh);
    else if (oldByBvid.has(bvid)) videos.push(oldByBvid.get(bvid));
    await sleep(260);
  }
  videos.sort((a, b) => b.pubdate - a.pubdate);

  // live rooms: returns zeros for users who never opened a live room
  const liveRes = await tryJson(`https://api.live.bilibili.com/room/v1/Room/getRoomInfoOld?mid=${UID}`);
  const liveData = liveRes.json?.data ?? {};
  const live = {
    isLive: Number(liveData.liveStatus) === 1,
    roomId: liveData.roomid || 0,
    title: liveData.title || "",
    url: liveData.roomid ? `https://live.bilibili.com/${liveData.roomid}` : "",
  };

  await cacheImages(profile, videos);

  const snapshot = {
    uid: UID,
    syncedAt: new Date().toISOString(),
    profile,
    videos,
    live,
    source: {
      profile: "bilibili public card + relation",
      videoList: REPORT.videoList,
      note: "公开接口有匿名频率风控；同步失败时保留本地快照。",
    },
    warnings: REPORT.warnings,
  };
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
  console.log(`[bili] profile: ${profile.name} · ${profile.fans} fans · ${profile.archiveCount} uploads`);
  console.log(`[bili] videos: ${videos.length} (${REPORT.videoList}) · images cached: ${REPORT.downloaded}`);
  if (REPORT.warnings.length) for (const w of REPORT.warnings) console.log(`[bili] note: ${w}`);
  console.log(`[bili] saved → ${path.relative(ROOT, DATA_FILE)}`);
}

main().catch((error) => {
  console.error("[bili] sync failed:", error?.message || error);
  process.exitCode = 1;
});
