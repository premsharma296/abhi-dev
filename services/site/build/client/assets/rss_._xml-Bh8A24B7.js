import { g as getBlogMdxListItems } from "./mdx.server-VXH_XE_2.js";
import { j as getDomainUrl, a as formatDate } from "./misc-FrBARr7d.js";
import "cloudinary-build-url";
import "@kentcdodds/md-temp";
import "@remark-embedder/core";
import "@remark-embedder/transformer-oembed";
import "lz-string";
import "mdx-bundler";
import "p-queue";
import "reading-time";
import "remark-autolink-headings";
import "remark-gfm";
import "remark-slug";
import "unist-util-visit";
import "http";
import "https";
import "@epic-web/cachified";
import "metascraper";
import "metascraper-description";
import "metascraper-image";
import "metascraper-title";
import "./cache.server-2JABZFe3.js";
import "node:fs";
import "node:path";
import "node:sqlite";
import "@epic-web/remember";
import "lru-cache";
import "react-router";
import "./env.server-ZY72TWmb.js";
import "zod";
import "litefs-js";
import "litefs-js/remix";
import "./session.server-C6rao1fm.js";
import "./prisma.server-D3ywbPCT.js";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "node:url";
import "@prisma/client/runtime/client";
import "./timing.server-qK66_eiK.js";
import "./fetch-with-timeout.server-BL1zZ7UJ.js";
import "./github.server-CiCPbhra.js";
import "path";
import "@octokit/plugin-throttling";
import "@octokit/rest";
import "./markdown.server-j4UBNgbo.js";
import "hast-util-to-string";
import "rehype-document";
import "rehype-format";
import "rehype-parse";
import "rehype-stringify";
import "remark-parse";
import "remark-rehype";
import "unified";
import "date-fns";
async function loader({
  request
}) {
  const posts = await getBlogMdxListItems({
    request
  });
  const blogUrl = `${getDomainUrl(request)}/blog`;
  const rss = `
    <rss xmlns:blogChannel="${blogUrl}" version="2.0">
      <channel>
        <title>Abhi Dev Blog</title>
        <link>${blogUrl}</link>
        <description>The Abhi Dev Blog</description>
        <language>en-us</language>
        <generator>Kody the Koala</generator>
        <ttl>40</ttl>
        ${posts.map((post) => `
            <item>
              <title>${cdata(post.frontmatter.title ?? "Untitled Post")}</title>
              <description>${cdata(post.frontmatter.description ?? "This post is... indescribable")}</description>
              <pubDate>${formatDate(post.frontmatter.date ?? /* @__PURE__ */ new Date(), "yyyy-MM-dd")}</pubDate>
              <link>${blogUrl}/${post.slug}</link>
              <guid>${blogUrl}/${post.slug}</guid>
            </item>
          `.trim()).join("\n")}
      </channel>
    </rss>
  `.trim();
  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
      "Content-Length": String(Buffer.byteLength(rss))
    }
  });
}
function cdata(s) {
  return `<![CDATA[${s}]]>`;
}
export {
  loader
};
//# sourceMappingURL=rss_._xml-Bh8A24B7.js.map
