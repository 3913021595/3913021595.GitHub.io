import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPublishedPosts, postUrl } from "../utils/posts";

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: "绯夜花信",
    description: "把每一次思考，写成一朵不凋的桃花。算法题解、学习笔记与偶尔的二次元脑洞。",
    site: context.site ?? "https://feiye-huaxin.pages.dev",
    trailingSlash: true,
    customData: "<language>zh-CN</language><copyright>绯夜花信</copyright>",
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      link: postUrl(post),
      pubDate: post.data.publishedAt,
      categories: [post.data.category, ...post.data.tags],
    })),
  });
}
