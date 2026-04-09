import { UNSAFE_withComponentProps, useParams, redirect, data } from "react-router";
import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { c as useRootData, I as IconLink } from "./root-DlWt0BM5.js";
import { X as XIcon } from "./icons-M5kjgFpC.js";
import { a as H6, P as Paragraph } from "./typography-DDpAXXrz.js";
import { F as FavoriteToggle, g as getEpisodeFavoriteContentId } from "./favorite-k_MShDQQ.js";
import { g as getEpisodeFromParams, a as getEpisodePath } from "./call-kent-BLqBomXF.js";
import { r as reuseUsefulLoaderHeaders, c as getUrl } from "./misc-FrBARr7d.js";
import { prisma } from "./prisma.server-D3ywbPCT.js";
import { g as getSocialMetas } from "./seo-4BdTaTzS.js";
import { getUser } from "./session.server-C6rao1fm.js";
import { T as Themed } from "./theme-D1p3-T7X.js";
import { getServerTimeHeader } from "./timing.server-qK66_eiK.js";
import { getEpisodes as getCachedEpisodes } from "./transistor.server-CSUVcWMt.js";
import { u as useCallsData } from "./_layout-Cq-rYOmj.js";
import "@tanstack/react-hotkeys";
import "clsx";
import "framer-motion";
import "react";
import "spin-delay";
import "./misc-react-C2uRIOc8.js";
import "@sentry/react-router";
import "md5-hash";
import "./images-re7rojUo.js";
import "cloudinary-build-url";
import "emoji-regex";
import "@reach/dialog";
import "./arrow-button-DdRHDpj_.js";
import "./button-Afykt1z-.js";
import "error-stack-parser";
import "./grid-Bsvu4qfo.js";
import "./cloudinary-video-CwoAhjR_.js";
import "lru-cache";
import "mdx-bundler/client/index.js";
import "./form-elements-D3OfaKUp.js";
import "./external-links-C48RBC53.js";
import "downshift";
import "./promotification-v5y-pxqh.js";
import "@epic-web/invariant";
import "cookie";
import "./spacer-CSktuGpg.js";
import "./header-section-DFZoJrvW.js";
import "./hero-section-BMV7UOik.js";
import "zod";
import "@radix-ui/react-tooltip";
import "date-fns";
import "@epic-web/remember";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "./env.server-ZY72TWmb.js";
import "litefs-js";
import "litefs-js/remix";
import "node:path";
import "node:url";
import "@prisma/client/runtime/client";
import "@conform-to/zod/v4";
import "@epic-web/client-hints";
import "@epic-web/client-hints/color-scheme";
import "@epic-web/client-hints/time-zone";
import "@sindresorhus/slugify";
import "uuid";
import "./abort-utils.server-Bx3f6jnJ.js";
import "./cache.server-2JABZFe3.js";
import "node:fs";
import "node:sqlite";
import "@epic-web/cachified";
import "./markdown.server-j4UBNgbo.js";
import "hast-util-to-string";
import "rehype-document";
import "rehype-format";
import "rehype-parse";
import "rehype-stringify";
import "remark-parse";
import "remark-rehype";
import "unified";
import "./user-info.server-kF1ZSfFC.js";
import "./kit.server-DZL11c9X.js";
import "./discord.server-C7ZLZFlA.js";
import "./fetch-with-timeout.server-BL1zZ7UJ.js";
import "@reach/tabs";
import "./podcast-subs-C0RheH6V.js";
import "./blog.server-B6K4ppE_.js";
import "p-limit";
import "lodash/groupBy.js";
import "lodash/isEqual.js";
import "lodash/omit.js";
import "lodash/orderBy.js";
import "lodash/pick.js";
import "lodash/shuffle.js";
import "lodash/sortBy.js";
import "match-sorter";
import "./client.server-C4R8WQy0.js";
import "./mdx.server-VXH_XE_2.js";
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
import "./github.server-CiCPbhra.js";
import "path";
import "@octokit/plugin-throttling";
import "@octokit/rest";
const handle = {
  id: "call-player",
  getSitemapEntries: async (request) => {
    const episodes = await getCachedEpisodes({
      request
    });
    return episodes.map((episode) => {
      return {
        route: getEpisodePath(episode),
        changefreq: "weekly",
        lastmod: new Date(episode.updatedAt).toISOString(),
        priority: 0.3
      };
    });
  }
};
const meta = ({
  matches,
  params
}) => {
  const rootData = matches.find((m) => m.id === "root")?.data;
  if (!rootData) {
    return [{
      title: "Call not found"
    }];
  }
  const {
    requestInfo
  } = rootData;
  const callsData = matches.find((m) => m.id === "routes/calls/_layout")?.data;
  if (!callsData) {
    console.error(`A call was unable to retrieve the parent's data by routes/calls/_layout`);
    return [{
      title: "Call not found"
    }];
  }
  const episode = getEpisodeFromParams(callsData.episodes, params);
  if (!episode) {
    console.error(`A call was unable to retrieve the parent's data by routes/calls/_layout`);
    return [{
      title: "Call not found"
    }];
  }
  const title = `${episode.title} | Call Abhi Dev Podcast | ${episode.episodeNumber}`;
  const playerUrl = episode.embedHtml.match(/src="(?<src>.+)"/)?.groups?.src;
  return [...getSocialMetas({
    title,
    description: episode.description,
    keywords: `call abhi, abhi dev, ${episode.keywords}`,
    url: getUrl(requestInfo),
    image: episode.imageUrl
  }), {
    "twitter:card": "player"
  }, {
    "twitter:player": playerUrl ?? ""
  }, {
    "twitter:player:width": "500"
  }, {
    "twitter:player:height": "180"
  }, {
    "twitter:player:stream": episode.mediaUrl
  }, {
    "twitter:player:stream:content_type": "audio/mpeg"
  }];
};
async function loader({
  params,
  request
}) {
  const timings = {};
  const {
    season,
    episode: episodeParam,
    slug
  } = params;
  if (!season || !episodeParam || !slug) {
    throw new Error("params.season or params.episode or params.slug is not defined");
  }
  const [user, episodes] = await Promise.all([getUser(request, {
    timings
  }), getCachedEpisodes({
    request,
    timings
  })]);
  const episode = getEpisodeFromParams(episodes, {
    season,
    episode: episodeParam
  });
  if (!episode) {
    return redirect("/calls");
  }
  if (episode.slug !== params.slug) {
    return redirect(getEpisodePath(episode));
  }
  const contentId = getEpisodeFavoriteContentId({
    seasonNumber: episode.seasonNumber,
    episodeNumber: episode.episodeNumber
  });
  const favorite = user ? await prisma.favorite.findUnique({
    where: {
      userId_contentType_contentId: {
        userId: user.id,
        contentType: "call-kent-episode",
        contentId
      }
    },
    select: {
      id: true
    }
  }) : null;
  return data({
    isFavorite: Boolean(favorite)
  }, {
    headers: {
      // `isFavorite` is user-specific when logged in, so ensure it isn't
      // cached in shared/CDN caches. For anonymous users it's always false,
      // so allow public caching.
      "Cache-Control": user ? "private, max-age=600" : "public, max-age=600",
      Vary: "Cookie",
      "Server-Timing": getServerTimeHeader(timings)
    }
  });
}
const headers = reuseUsefulLoaderHeaders;
const $slug = UNSAFE_withComponentProps(function Screen({
  loaderData
}) {
  const params = useParams();
  const {
    episodes
  } = useCallsData();
  const {
    requestInfo
  } = useRootData();
  const episode = getEpisodeFromParams(episodes, params);
  if (!episode) {
    return /* @__PURE__ */ jsxs("div", {
      children: ["Oh no... No episode found with this slug: ", params.slug]
    });
  }
  const path = getEpisodePath(episode);
  const keywords = Array.from(
    new Set(
      episode.keywords.split(/[,;\s]/g).map((x) => x.trim()).filter(Boolean)
      // remove empties
    )
    // omit duplicates
  ).slice(0, 3);
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [/* @__PURE__ */ jsxs("div", {
      className: "flex justify-between gap-4",
      children: [/* @__PURE__ */ jsxs("div", {
        children: [/* @__PURE__ */ jsx(H6, {
          as: "div",
          className: "flex-auto",
          children: "Keywords"
        }), /* @__PURE__ */ jsx(Paragraph, {
          className: "mb-8 flex",
          children: keywords.join(", ")
        })]
      }), /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-4",
        children: [/* @__PURE__ */ jsx(FavoriteToggle, {
          mode: "icon",
          contentType: "call-kent-episode",
          contentId: getEpisodeFavoriteContentId({
            seasonNumber: episode.seasonNumber,
            episodeNumber: episode.episodeNumber
          }),
          initialIsFavorite: loaderData.isFavorite
        }), /* @__PURE__ */ jsx(IconLink, {
          target: "_blank",
          rel: "noreferrer noopener",
          href: `https://x.com/intent/tweet?${new URLSearchParams({
            url: `${requestInfo.origin}${path}`,
            text: `I just listened to "${episode.title}" on the Chats with Abhi Dev Podcast 🎙 by @kentcdodds`
          })}`,
          children: /* @__PURE__ */ jsx(XIcon, {
            title: "Post this"
          })
        })]
      })]
    }), /* @__PURE__ */ jsx(H6, {
      as: "div",
      children: "Description"
    }), /* @__PURE__ */ jsx(Paragraph, {
      as: "div",
      className: "mb-8",
      dangerouslySetInnerHTML: {
        __html: episode.descriptionHTML
      }
    }), /* @__PURE__ */ jsx(Themed, {
      initialOnly: true,
      dark: /* @__PURE__ */ jsx("div", {
        dangerouslySetInnerHTML: {
          __html: episode.embedHtmlDark
        }
      }),
      light: /* @__PURE__ */ jsx("div", {
        dangerouslySetInnerHTML: {
          __html: episode.embedHtml
        }
      })
    })]
  });
});
export {
  $slug as default,
  handle,
  headers,
  loader,
  meta
};
//# sourceMappingURL=_slug-CXh760cA.js.map
