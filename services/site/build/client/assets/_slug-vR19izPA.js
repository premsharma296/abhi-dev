import { UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps, data } from "react-router";
import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import * as React from "react";
import { B as BackLink } from "./arrow-button-DdRHDpj_.js";
import { s as useMdxComponent, k as BlurrableImage, j as getBannerAltProp, t as getBannerTitleProp, F as FourOhFour, v as FourHundred, x as mdxPageMeta } from "./root-DlWt0BM5.js";
import { G as GeneralErrorBoundary } from "./error-boundary-DKep_1bW.js";
import { G as Grid } from "./grid-Bsvu4qfo.js";
import { c as H2, a as H6 } from "./typography-DDpAXXrz.js";
import { a as getImgProps, b as getImageBuilder } from "./images-re7rojUo.js";
import "lodash/groupBy.js";
import isEqual from "lodash/isEqual.js";
import "lodash/omit.js";
import "lodash/orderBy.js";
import "lodash/pick.js";
import "lodash/shuffle.js";
import "lodash/sortBy.js";
import { j as getDomainUrl, y as removeTrailingSlash, u as typedBoolean, r as reuseUsefulLoaderHeaders, x as requireValidSlug } from "./misc-FrBARr7d.js";
import { c as getBlogRecommendations } from "./blog.server-B6K4ppE_.js";
import { c as getMdxPagesInDirectory, a as getMdxPage } from "./mdx.server-VXH_XE_2.js";
import { getServerTimeHeader } from "./timing.server-qK66_eiK.js";
import "clsx";
import "framer-motion";
import "./icons-M5kjgFpC.js";
import "@tanstack/react-hotkeys";
import "spin-delay";
import "./misc-react-C2uRIOc8.js";
import "@sentry/react-router";
import "md5-hash";
import "@reach/dialog";
import "./button-Afykt1z-.js";
import "error-stack-parser";
import "./cloudinary-video-CwoAhjR_.js";
import "lru-cache";
import "mdx-bundler/client/index.js";
import "./theme-D1p3-T7X.js";
import "@conform-to/zod/v4";
import "zod";
import "@epic-web/client-hints";
import "@epic-web/client-hints/color-scheme";
import "@epic-web/client-hints/time-zone";
import "@epic-web/invariant";
import "./form-elements-D3OfaKUp.js";
import "./external-links-C48RBC53.js";
import "downshift";
import "./promotification-v5y-pxqh.js";
import "cookie";
import "./spacer-CSktuGpg.js";
import "./seo-4BdTaTzS.js";
import "./header-section-DFZoJrvW.js";
import "./hero-section-BMV7UOik.js";
import "cloudinary-build-url";
import "emoji-regex";
import "date-fns";
import "p-limit";
import "match-sorter";
import "./cache.server-2JABZFe3.js";
import "node:fs";
import "node:path";
import "node:sqlite";
import "@epic-web/cachified";
import "@epic-web/remember";
import "./env.server-ZY72TWmb.js";
import "litefs-js";
import "litefs-js/remix";
import "./session.server-C6rao1fm.js";
import "./prisma.server-D3ywbPCT.js";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "node:url";
import "@prisma/client/runtime/client";
import "./client.server-C4R8WQy0.js";
import "uuid";
import "./discord.server-C7ZLZFlA.js";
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
import "metascraper";
import "metascraper-description";
import "metascraper-image";
import "metascraper-title";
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
async function getSitemapXml(request, remixContext) {
  const domainUrl = getDomainUrl(request);
  function getEntry({ route, lastmod, changefreq, priority }) {
    return `
<url>
  <loc>${domainUrl}${route}</loc>
  ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}
  ${changefreq ? `<changefreq>${changefreq}</changefreq>` : ""}
  ${priority ? `<priority>${priority}</priority>` : ""}
</url>
  `.trim();
  }
  const rawSitemapEntries = (await Promise.all(
    Object.entries(remixContext.routeModules).map(async ([id, mod]) => {
      if (!mod) return;
      if (id === "root") return;
      if (id.startsWith("routes/_")) return;
      if (id.startsWith("__test_routes__")) return;
      const handle2 = mod.handle;
      if (handle2?.getSitemapEntries) {
        return handle2.getSitemapEntries(request);
      }
      if (!("default" in mod)) return;
      const manifestEntry = remixContext.manifest.routes[id];
      if (!manifestEntry) {
        console.warn(`Could not find a manifest entry for ${id}`);
        return;
      }
      let parentId = manifestEntry.parentId;
      let parent = parentId ? remixContext.manifest.routes[parentId] : null;
      let path;
      if (manifestEntry.path) {
        path = removeTrailingSlash(manifestEntry.path);
      } else if (manifestEntry.index) {
        path = "";
      } else {
        return;
      }
      while (parent) {
        const parentPath = parent.path ? removeTrailingSlash(parent.path) : "";
        path = `${parentPath}/${path}`;
        parentId = parent.parentId;
        parent = parentId ? remixContext.manifest.routes[parentId] : null;
      }
      if (path.includes(":")) return;
      if (id === "root") return;
      const entry = { route: removeTrailingSlash(path) };
      return entry;
    })
  )).flatMap((z) => z).filter(typedBoolean);
  const sitemapEntries = [];
  for (const entry of rawSitemapEntries) {
    const existingEntryForRoute = sitemapEntries.find(
      (e) => e.route === entry.route
    );
    if (existingEntryForRoute) {
      if (!isEqual(existingEntryForRoute, entry)) {
        console.warn(
          `Duplicate route for ${entry.route} with different sitemap data`,
          { entry, existingEntryForRoute }
        );
      }
    } else {
      sitemapEntries.push(entry);
    }
  }
  return `
<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd"
>
  ${sitemapEntries.map((entry) => getEntry(entry)).join("")}
</urlset>
  `.trim();
}
const pathedRoutes = {
  "/sitemap.xml": async (request, remixContext) => {
    const sitemap = await getSitemapXml(request, remixContext);
    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml",
        "Content-Length": String(Buffer.byteLength(sitemap))
      }
    });
  }
};
Object.entries(pathedRoutes).map(
  ([path, handler]) => {
    return (request, remixContext) => {
      if (new URL(request.url).pathname !== path) return null;
      return handler(request, remixContext);
    };
  }
);
const handle = {
  getSitemapEntries: async (request) => {
    const pages = await getMdxPagesInDirectory("pages", {
      request
    });
    return pages.filter((page) => !page.frontmatter.draft).map((page) => {
      return {
        route: `/${page.slug}`,
        priority: 0.6
      };
    });
  }
};
async function loader({
  params,
  request
}) {
  requireValidSlug(params.slug);
  if (pathedRoutes[new URL(request.url).pathname]) {
    throw new Response("Use other route", {
      status: 404
    });
  }
  const timings = {};
  const pathname = new URL(request.url).pathname;
  const page = await getMdxPage({
    contentDir: "pages",
    slug: params.slug
  }, {
    request,
    timings
  });
  if (!page) {
    const [{
      getNotFoundSuggestions
    }, recommendations] = await Promise.all([import("./not-found-suggestions.server-B5TazJ9N.js"), getBlogRecommendations({
      request,
      timings
    })]);
    const suggestions = await getNotFoundSuggestions({
      request,
      pathname,
      limit: 8
    });
    const data$1 = {
      recommendations
    };
    if (suggestions) {
      data$1.possibleMatches = suggestions.matches;
      data$1.possibleMatchesQuery = suggestions.query;
    }
    throw data(data$1, {
      status: 404,
      headers: {
        // Don't cache speculative 404 slugs for long.
        "Cache-Control": "private, max-age=60",
        Vary: "Cookie",
        "Server-Timing": getServerTimeHeader(timings)
      }
    });
  }
  return data({
    page
  }, {
    status: 200,
    headers: {
      "Cache-Control": "private, max-age=3600",
      Vary: "Cookie",
      "Server-Timing": getServerTimeHeader(timings)
    }
  });
}
const headers = reuseUsefulLoaderHeaders;
const meta = mdxPageMeta;
const $slug = UNSAFE_withComponentProps(function MdxScreen({
  loaderData: data2
}) {
  const {
    code,
    frontmatter
  } = data2.page;
  const isDraft = Boolean(frontmatter.draft);
  const isArchived = Boolean(frontmatter.archived);
  const Component = useMdxComponent(code);
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [/* @__PURE__ */ jsx(Grid, {
      className: "mt-24 mb-10 lg:mb-24",
      children: /* @__PURE__ */ jsx("div", {
        className: "col-span-full flex justify-between lg:col-span-8 lg:col-start-3",
        children: /* @__PURE__ */ jsx(BackLink, {
          to: "/",
          children: "Back to home"
        })
      })
    }), /* @__PURE__ */ jsxs(Grid, {
      as: "header",
      className: "mb-12",
      children: [/* @__PURE__ */ jsxs("div", {
        className: "col-span-full lg:col-span-8 lg:col-start-3",
        children: [isDraft ? /* @__PURE__ */ jsx("div", {
          className: "prose prose-light dark:prose-dark mb-6 max-w-full",
          children: React.createElement("callout-warning", {}, `This blog post is a draft. Please don't share it in its current state.`)
        }) : null, isArchived ? /* @__PURE__ */ jsx("div", {
          className: "prose prose-light dark:prose-dark mb-6 max-w-full",
          children: React.createElement("callout-warning", {}, `This blog post is archived. It's no longer maintained and may contain outdated information.`)
        }) : null, /* @__PURE__ */ jsx(H2, {
          children: frontmatter.title
        }), frontmatter.description ? /* @__PURE__ */ jsx(H6, {
          as: "p",
          variant: "secondary",
          className: "mt-2",
          children: frontmatter.description
        }) : null]
      }), frontmatter.bannerCloudinaryId ? /* @__PURE__ */ jsx("div", {
        className: "col-span-full mt-10 lg:col-span-10 lg:col-start-2 lg:mt-16",
        children: /* @__PURE__ */ jsx(BlurrableImage, {
          blurDataUrl: frontmatter.bannerBlurDataUrl,
          className: "md:aspect-1 aspect-[3/4] md:aspect-[3/2]",
          img: /* @__PURE__ */ jsx("img", {
            title: getBannerTitleProp(frontmatter),
            ...getImgProps(getImageBuilder(frontmatter.bannerCloudinaryId, getBannerAltProp(frontmatter)), {
              className: "rounded-lg object-cover object-center w-full",
              widths: [280, 560, 840, 1100, 1650, 2500, 2100, 3100],
              sizes: ["(max-width:1023px) 80vw", "(min-width:1024px) and (max-width:1620px) 67vw", "1100px"],
              transformations: {
                background: "rgb:e6e9ee"
              }
            })
          })
        }, frontmatter.bannerCloudinaryId)
      }) : null]
    }), /* @__PURE__ */ jsx(Grid, {
      as: "main",
      className: "prose prose-light dark:prose-dark",
      children: /* @__PURE__ */ jsx(Component, {})
    })]
  });
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2() {
  return /* @__PURE__ */ jsx(GeneralErrorBoundary, {
    statusHandlers: {
      400: ({
        error
      }) => /* @__PURE__ */ jsx(FourHundred, {
        error: error.data
      }),
      404: ({
        error
      }) => /* @__PURE__ */ jsx(FourOhFour, {
        articles: error.data.recommendations,
        possibleMatches: error.data.possibleMatches,
        possibleMatchesQuery: error.data.possibleMatchesQuery
      })
    }
  });
});
export {
  ErrorBoundary,
  $slug as default,
  handle,
  headers,
  loader,
  meta
};
//# sourceMappingURL=_slug-vR19izPA.js.map
