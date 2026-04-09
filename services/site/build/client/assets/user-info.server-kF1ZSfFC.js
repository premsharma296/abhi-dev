import { i as images, b as getImageBuilder } from "./images-re7rojUo.js";
import { g as getKitSubscriber, a as getKitSubscriberTags } from "./kit.server-DZL11c9X.js";
import { b as cache, c as cachified } from "./cache.server-2JABZFe3.js";
import { g as getDiscordUser } from "./discord.server-C7ZLZFlA.js";
import { f as fetchWithTimeout } from "./fetch-with-timeout.server-BL1zZ7UJ.js";
import { g as getAvatar } from "./misc-react-C2uRIOc8.js";
import { g as getOptionalTeam } from "./misc-FrBARr7d.js";
import "cloudinary-build-url";
import "clsx";
import "emoji-regex";
import "./env.server-ZY72TWmb.js";
import "zod";
import "node:fs";
import "node:path";
import "node:sqlite";
import "@epic-web/cachified";
import "@epic-web/remember";
import "lru-cache";
import "react-router";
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
import "react/jsx-runtime";
import "@sentry/react-router";
import "md5-hash";
import "react";
import "date-fns";
async function gravatarExistsForEmail({
  email,
  request,
  timings,
  forceFresh
}) {
  return cachified({
    key: `gravatar-exists-for:${email}`,
    cache,
    request,
    timings,
    forceFresh,
    ttl: 1e3 * 60 * 60 * 24 * 90,
    staleWhileRevalidate: 1e3 * 60 * 60 * 24 * 365,
    checkValue: (prevValue) => typeof prevValue === "boolean",
    getFreshValue: async (context) => {
      const gravatarUrl = getAvatar(email, { fallback: "404" });
      try {
        const timeoutMs = context.background || forceFresh ? 1e3 * 10 : 100;
        const avatarResponse = await fetchWithTimeout(
          gravatarUrl,
          { method: "HEAD" },
          timeoutMs
        );
        if (avatarResponse.status === 200) {
          context.metadata.ttl = 1e3 * 60 * 60 * 24 * 365;
          return true;
        } else {
          context.metadata.ttl = 1e3 * 60;
          return false;
        }
      } catch (error) {
        console.error(`Error getting gravatar for ${email}:`, error);
        context.metadata.ttl = 1e3 * 60;
        return false;
      }
    }
  });
}
async function getDirectAvatarForUser({ email, team }, {
  size = 128,
  request,
  timings,
  forceFresh
}) {
  const hasGravatar = await gravatarExistsForEmail({
    email,
    request,
    timings,
    forceFresh
  });
  if (hasGravatar) {
    return { hasGravatar, avatar: getAvatar(email, { size, fallback: null }) };
  } else {
    const imageProfileIds = {
      RED: images.kodyProfileRed.id,
      BLUE: images.kodyProfileBlue.id,
      YELLOW: images.kodyProfileYellow.id,
      UNKNOWN: images.kodyProfileGray.id
    };
    return {
      hasGravatar,
      avatar: getImageBuilder(imageProfileIds[getOptionalTeam(team)])({
        resize: {
          type: "pad",
          width: size,
          height: size
        }
      })
    };
  }
}
const getKitCacheKey = (kitId) => `kit:${kitId}`;
const getDiscordCacheKey = (discordId) => `discord:${discordId}`;
async function getUserInfo(user, {
  request,
  forceFresh,
  timings
}) {
  const { discordId, kitId, email } = user;
  const [discordUser, kitInfo] = await Promise.all([
    discordId ? cachified({
      cache,
      request,
      timings,
      forceFresh,
      ttl: 1e3 * 60 * 60 * 24 * 30,
      staleWhileRevalidate: 1e3 * 60 * 60 * 24 * 30,
      key: getDiscordCacheKey(discordId),
      checkValue: (value) => typeof value === "object" && value !== null && "id" in value,
      getFreshValue: async () => {
        const result = await getDiscordUser(discordId);
        return result;
      }
    }) : null,
    kitId ? cachified({
      cache,
      request,
      timings,
      forceFresh,
      ttl: 1e3 * 60 * 60 * 24 * 30,
      staleWhileRevalidate: 1e3 * 60 * 60 * 24 * 30,
      key: getKitCacheKey(kitId),
      checkValue: (value) => typeof value === "object" && value !== null && "tags" in value,
      getFreshValue: async () => {
        const subscriber = await getKitSubscriber(email);
        if (!subscriber) {
          return {
            tags: []
          };
        }
        const tags = await getKitSubscriberTags(subscriber.id);
        return {
          tags: tags.map(({ name, id }) => ({ name, id }))
        };
      }
    }) : null
  ]);
  const { avatar, hasGravatar } = await getDirectAvatarForUser(user, {
    size: 128,
    request,
    timings
  });
  const userInfo = {
    avatar: {
      src: avatar,
      alt: user.firstName,
      hasGravatar
    },
    discord: discordUser,
    kit: kitInfo
  };
  return userInfo;
}
async function deleteKitCache(kitId) {
  await cache.delete(getKitCacheKey(String(kitId)));
}
async function deleteDiscordCache(discordId) {
  await cache.delete(getDiscordCacheKey(discordId));
}
export {
  deleteDiscordCache,
  deleteKitCache,
  getDirectAvatarForUser,
  getUserInfo,
  gravatarExistsForEmail
};
//# sourceMappingURL=user-info.server-kF1ZSfFC.js.map
