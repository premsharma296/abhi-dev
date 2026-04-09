import { UNSAFE_withComponentProps, redirect } from "react-router";
import { jsx } from "react/jsx-runtime";
import { g as getEpisodeFromParams, a as getEpisodePath } from "./call-kent-BLqBomXF.js";
import { r as reuseUsefulLoaderHeaders } from "./misc-FrBARr7d.js";
import { getServerTimeHeader } from "./timing.server-qK66_eiK.js";
import { getEpisodes as getCachedEpisodes } from "./transistor.server-CSUVcWMt.js";
import "./images-re7rojUo.js";
import "cloudinary-build-url";
import "clsx";
import "emoji-regex";
import "date-fns";
import "@sindresorhus/slugify";
import "uuid";
import "./abort-utils.server-Bx3f6jnJ.js";
import "./cache.server-2JABZFe3.js";
import "node:fs";
import "node:path";
import "node:sqlite";
import "@epic-web/cachified";
import "@epic-web/remember";
import "lru-cache";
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
import "./misc-react-C2uRIOc8.js";
import "@sentry/react-router";
import "md5-hash";
import "react";
const handle = {
  getSitemapEntries: () => null
};
async function loader({
  params,
  request
}) {
  const timings = {};
  const {
    season,
    episode: episodeParam
  } = params;
  if (!season || !episodeParam) {
    throw new Error("params.season or params.episode is not defined");
  }
  const episodes = await getCachedEpisodes({
    request,
    timings
  });
  const episode = getEpisodeFromParams(episodes, {
    season,
    episode: episodeParam
  });
  if (!episode) {
    return redirect("/calls");
  }
  return redirect(getEpisodePath(episode), {
    headers: {
      "Server-Timing": getServerTimeHeader(timings)
    }
  });
}
const headers = reuseUsefulLoaderHeaders;
const $episode = UNSAFE_withComponentProps(function Screen() {
  return /* @__PURE__ */ jsx("div", {
    children: "You should have been redirected... Weird"
  });
});
export {
  $episode as default,
  handle,
  headers,
  loader
};
//# sourceMappingURL=_episode-B8Vhf2iS.js.map
