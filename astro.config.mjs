import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// 上线时把 SITE_URL 换成自己的域名，例如 https://blog.example.com
// 未设置时使用一个占位地址，方便 RSS / sitemap 在本地正常生成。
const site = process.env.SITE_URL || "https://feiye-huaxin.pages.dev";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/404"),
    }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      theme: "github-dark-dimmed",
      wrap: true,
    },
  },
});
