import { UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps, data } from "react-router";
import { jsxs, jsx } from "react/jsx-runtime";
import { B as ButtonLink } from "./button-Afykt1z-.js";
import { B as BlogSection, S as ServerError } from "./root-DlWt0BM5.js";
import { I as IntroductionSection, P as ProblemSolutionSection, D as DiscordSection, A as AboutSection } from "./problem-solution-section-pmW6rhro.js";
import { C as CourseSection } from "./course-section-CxtcjUTe.js";
import { H as HeroSection } from "./hero-section-BMV7UOik.js";
import { S as Spacer } from "./spacer-CSktuGpg.js";
import { g as getRandomFlyingKody } from "./images-re7rojUo.js";
import { g as getTotalPostReads, a as getBlogReadRankings, b as getReaderCount, c as getBlogRecommendations, d as getRankingLeader } from "./blog.server-B6K4ppE_.js";
import { g as getBlogMdxListItems } from "./mdx.server-VXH_XE_2.js";
import { u as useCapturedRouteError } from "./misc-react-C2uRIOc8.js";
import { getUser } from "./session.server-C6rao1fm.js";
import { getServerTimeHeader } from "./timing.server-qK66_eiK.js";
import { r as reuseUsefulLoaderHeaders, g as getOptionalTeam, t as teams, f as formatNumber } from "./misc-FrBARr7d.js";
import "clsx";
import "@tanstack/react-hotkeys";
import "framer-motion";
import "react";
import "spin-delay";
import "@reach/dialog";
import "./icons-M5kjgFpC.js";
import "./typography-DDpAXXrz.js";
import "./arrow-button-DdRHDpj_.js";
import "error-stack-parser";
import "./grid-Bsvu4qfo.js";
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
import "./seo-4BdTaTzS.js";
import "./header-section-DFZoJrvW.js";
import "./fullscreen-yt-embed-W7rSb4jy.js";
import "react-lite-youtube-embed";
import "@reach/tabs";
import "date-fns";
import "./course-card-BJ7lfH9a.js";
import "cloudinary-build-url";
import "emoji-regex";
import "p-limit";
import "lodash/groupBy.js";
import "lodash/isEqual.js";
import "lodash/omit.js";
import "lodash/orderBy.js";
import "lodash/pick.js";
import "lodash/shuffle.js";
import "lodash/sortBy.js";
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
import "./client.server-C4R8WQy0.js";
import "uuid";
import "./discord.server-C7ZLZFlA.js";
import "./prisma.server-D3ywbPCT.js";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "node:url";
import "@prisma/client/runtime/client";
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
import "@sentry/react-router";
import "md5-hash";
async function loader({
  request
}) {
  const timings = {};
  const [user, posts, totalBlogReads, blogRankings, totalBlogReaders, blogRecommendations] = await Promise.all([getUser(request), getBlogMdxListItems({
    request,
    timings
  }), getTotalPostReads({
    request,
    timings
  }), getBlogReadRankings({
    request,
    timings
  }), getReaderCount({
    request,
    timings
  }), getBlogRecommendations({
    request,
    timings
  })]);
  return data({
    blogRecommendations,
    blogPostCount: formatNumber(posts.length),
    totalBlogReaders: totalBlogReaders < 1e4 ? "hundreds of thousands of" : formatNumber(totalBlogReaders),
    totalBlogReads: totalBlogReads < 1e5 ? "hundreds of thousands of" : formatNumber(totalBlogReads),
    currentBlogLeaderTeam: getRankingLeader(blogRankings)?.team,
    kodyTeam: getOptionalTeam(user?.team ?? teams[Math.floor(Math.random() * teams.length)]),
    randomImageNo: Math.random()
  }, {
    headers: {
      "Cache-Control": "private, max-age=3600",
      Vary: "Cookie",
      "Server-Timing": getServerTimeHeader(timings)
    }
  });
}
const headers = reuseUsefulLoaderHeaders;
const index1 = UNSAFE_withComponentProps(function IndexRoute({
  loaderData: data2
}) {
  const kodyFlying = getRandomFlyingKody(data2.kodyTeam, data2.randomImageNo);
  return /* @__PURE__ */ jsxs("div", {
    children: [/* @__PURE__ */ jsx(HeroSection, {
      title: "Helping people make the world a better place through quality software.",
      imageBuilder: kodyFlying,
      imageSize: "giant",
      arrowUrl: "#intro",
      arrowLabel: "Learn more about Kent",
      action: /* @__PURE__ */ jsxs("div", {
        className: "mr-auto flex flex-col gap-4",
        children: [/* @__PURE__ */ jsx(ButtonLink, {
          to: "/blog",
          variant: "primary",
          prefetch: "intent",
          children: "Read the blog"
        }), /* @__PURE__ */ jsx(ButtonLink, {
          to: "/courses",
          variant: "secondary",
          prefetch: "intent",
          children: "Take a course"
        })]
      })
    }), /* @__PURE__ */ jsxs("main", {
      children: [/* @__PURE__ */ jsx(IntroductionSection, {}), /* @__PURE__ */ jsx(Spacer, {
        size: "lg"
      }), /* @__PURE__ */ jsx(ProblemSolutionSection, {
        blogPostCount: data2.blogPostCount,
        totalBlogReads: data2.totalBlogReads,
        currentBlogLeaderTeam: data2.currentBlogLeaderTeam,
        totalBlogReaders: data2.totalBlogReaders
      }), /* @__PURE__ */ jsx(Spacer, {
        size: "base"
      }), /* @__PURE__ */ jsx(BlogSection, {
        articles: data2.blogRecommendations,
        title: "Blog recommendations",
        description: "Prepared especially for you."
      }), /* @__PURE__ */ jsx(Spacer, {
        size: "lg"
      }), /* @__PURE__ */ jsx(CourseSection, {}), /* @__PURE__ */ jsx(Spacer, {
        size: "lg"
      }), /* @__PURE__ */ jsx(DiscordSection, {}), /* @__PURE__ */ jsx(Spacer, {
        size: "lg"
      }), /* @__PURE__ */ jsx(AboutSection, {})]
    })]
  });
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2() {
  const error = useCapturedRouteError();
  console.error(error);
  return /* @__PURE__ */ jsx(ServerError, {});
});
export {
  ErrorBoundary,
  index1 as default,
  headers,
  loader
};
//# sourceMappingURL=index1-C1fk3q6l.js.map
