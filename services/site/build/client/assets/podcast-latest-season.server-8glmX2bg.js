import { z } from "zod";
import { t as throwIfAborted, i as isAbortError } from "./abort-utils.server-Bx3f6jnJ.js";
import { c as cachified, b as cache } from "./cache.server-2JABZFe3.js";
import "node:fs";
import "node:path";
import "node:sqlite";
import "@epic-web/cachified";
import "@epic-web/remember";
import "lru-cache";
import "react-router";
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
import "./timing.server-qK66_eiK.js";
const latestPodcastSeasonLinksSchema = z.object({
  chats: z.object({
    latestSeasonNumber: z.number().nullable(),
    latestSeasonPath: z.string().min(1)
  }),
  calls: z.object({
    latestSeasonNumber: z.number().nullable(),
    latestSeasonPath: z.string().min(1)
  })
});
function formatSeasonParam(seasonNumber) {
  return String(seasonNumber).padStart(2, "0");
}
async function getLatestChatsSeasonNumber({
  request,
  timings,
  signal
}) {
  try {
    throwIfAborted(signal);
    const { getSeasonListItems } = await import("./simplecast.server-BZZtWPuB.js");
    const seasons = await getSeasonListItems({ request, timings, signal });
    const latestSeasonNumber = seasons.reduce(
      (max, s) => Math.max(max, s.seasonNumber ?? 0),
      0
    );
    return latestSeasonNumber || null;
  } catch (error) {
    if (isAbortError(error)) return null;
    console.error("podcast-latest-season: failed to load chats seasons", error);
    return null;
  }
}
async function getLatestCallsSeasonNumber({
  request,
  timings,
  signal
}) {
  try {
    throwIfAborted(signal);
    const { getEpisodes } = await import("./transistor.server-CSUVcWMt.js");
    const episodes = await getEpisodes({ request, timings, signal });
    const latestSeasonNumber = episodes.reduce(
      (max, e) => Math.max(max, e.seasonNumber ?? 0),
      0
    );
    return latestSeasonNumber || null;
  } catch (error) {
    if (isAbortError(error)) return null;
    console.error("podcast-latest-season: failed to load calls episodes", error);
    return null;
  }
}
async function getLatestPodcastSeasonLinks({
  request,
  timings,
  signal
}) {
  return cachified({
    cache,
    request,
    timings,
    key: "podcasts:latest-season-links",
    // Keep this fairly fresh; it's used on every page load for nav links.
    ttl: 1e3 * 60 * 5,
    staleWhileRevalidate: 1e3 * 60 * 60 * 24,
    checkValue: latestPodcastSeasonLinksSchema,
    getFreshValue: async () => {
      throwIfAborted(signal);
      const [latestChatsSeasonNumber, latestCallsSeasonNumber] = await Promise.all([
        getLatestChatsSeasonNumber({ request, timings, signal }),
        getLatestCallsSeasonNumber({ request, timings, signal })
      ]);
      return {
        chats: {
          latestSeasonNumber: latestChatsSeasonNumber,
          latestSeasonPath: latestChatsSeasonNumber ? `/chats/${formatSeasonParam(latestChatsSeasonNumber)}` : "/chats"
        },
        calls: {
          latestSeasonNumber: latestCallsSeasonNumber,
          latestSeasonPath: latestCallsSeasonNumber ? `/calls/${formatSeasonParam(latestCallsSeasonNumber)}` : "/calls"
        }
      };
    }
  });
}
export {
  getLatestPodcastSeasonLinks
};
//# sourceMappingURL=podcast-latest-season.server-8glmX2bg.js.map
