import { getCollection, type CollectionEntry } from "astro:content";
import { localePath, type Lang } from "../i18n/ui";

export type PostEntry = CollectionEntry<"posts">;

/** Content Layer 的 id 在新版 Astro 中通常不带扩展名，这里兼容两种形态。 */
export function postSlug(post: Pick<PostEntry, "id">): string {
  return post.id.replace(/\.(md|mdx)$/i, "");
}

export function postUrl(post: Pick<PostEntry, "id">, lang: Lang = "zh"): string {
  return localePath(`/posts/${postSlug(post)}/`, lang);
}

export function categoryUrl(name: string, lang: Lang = "zh"): string {
  return localePath(`/categories/${encodeURIComponent(name)}/`, lang);
}

export function tagUrl(name: string, lang: Lang = "zh"): string {
  return localePath(`/tags/${encodeURIComponent(name)}/`, lang);
}

export function comparePosts(a: PostEntry, b: PostEntry): number {
  const pin = Number(b.data.pinned) - Number(a.data.pinned);
  if (pin !== 0) return pin;
  return b.data.publishedAt.getTime() - a.data.publishedAt.getTime();
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection("posts", ({ data }) => !data.draft);
  return posts.sort(comparePosts);
}

export function formatDate(date: Date, style: "dot" | "long" | "iso" = "dot", lang: Lang = "zh"): string {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  if (style === "iso") return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  if (style === "long") {
    if (lang === "en") {
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      }).format(date);
    }
    return `${y} 年 ${m} 月 ${d} 日`;
  }
  return `${y}.${String(m).padStart(2, "0")}.${String(d).padStart(2, "0")}`;
}

export function readingStats(body = ""): { words: number; minutes: number } {
  // 去掉 Markdown 围栏里的符号但保留代码/公式里的符号数量，给技术文章一个不虚低的阅读时长。
  const plain = body
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[^\n]*\n?/g, " "))
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|~\-]/g, " ");
  const cjk = (plain.match(/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) ?? []).length;
  const latinWords = (plain.replace(/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/g, " ").match(/[A-Za-z0-9]+/g) ?? []).length;
  const words = cjk + latinWords;
  return { words, minutes: Math.max(1, Math.ceil(words / 330)) };
}

export interface TaxonomyItem {
  name: string;
  count: number;
  posts: PostEntry[];
}

export function collectCategories(posts: PostEntry[]): TaxonomyItem[] {
  const map = new Map<string, PostEntry[]>();
  for (const post of posts) {
    const key = post.data.category;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(post);
  }
  return [...map.entries()]
    .map(([name, list]) => ({ name, count: list.length, posts: list }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "zh-CN"));
}

export function collectTags(posts: PostEntry[]): TaxonomyItem[] {
  const map = new Map<string, PostEntry[]>();
  for (const post of posts) {
    for (const tag of new Set(post.data.tags)) {
      if (!map.has(tag)) map.set(tag, []);
      map.get(tag)!.push(post);
    }
  }
  return [...map.entries()]
    .map(([name, list]) => ({ name, count: list.length, posts: list }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "zh-CN"));
}

export function groupPostsByYear(posts: PostEntry[]): { year: number; posts: PostEntry[] }[] {
  const groups = new Map<number, PostEntry[]>();
  for (const post of [...posts].sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime())) {
    const year = post.data.publishedAt.getUTCFullYear();
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(post);
  }
  return [...groups.entries()].sort((a, b) => b[0] - a[0]).map(([year, list]) => ({ year, posts: list }));
}

export interface MonthlyPostsRow {
  year: number;
  /** 长度 12，下标 0 对应 1 月，值为当月文章数 */
  months: number[];
}

export function groupPostsByMonth(posts: PostEntry[]): MonthlyPostsRow[] {
  const map = new Map<number, number[]>();
  for (const post of posts) {
    const d = post.data.publishedAt;
    const year = d.getUTCFullYear();
    const month = d.getUTCMonth();
    if (!map.has(year)) map.set(year, Array.from({ length: 12 }, () => 0));
    map.get(year)![month] += 1;
  }
  return [...map.entries()].sort((a, b) => b[0] - a[0]).map(([year, months]) => ({ year, months }));
}

export function relatedPosts(current: PostEntry, all: PostEntry[], limit = 2): PostEntry[] {
  const currentTags = new Set(current.data.tags);
  return all
    .filter((p) => p.id !== current.id)
    .map((p) => {
      const shared = p.data.tags.filter((t) => currentTags.has(t)).length;
      const sameCategory = p.data.category === current.data.category ? 1 : 0;
      return { p, score: shared * 3 + sameCategory };
    })
    .sort((a, b) => b.score - a.score || b.p.data.publishedAt.getTime() - a.p.data.publishedAt.getTime())
    .slice(0, limit)
    .map((x) => x.p);
}

export function uniqueCount(posts: PostEntry[], key: "category" | "tags"): number {
  if (key === "category") return new Set(posts.map((p) => p.data.category)).size;
  const tags = new Set<string>();
  posts.forEach((p) => p.data.tags.forEach((t) => tags.add(t)));
  return tags.size;
}
