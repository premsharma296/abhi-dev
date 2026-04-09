import { data } from "react-router";
import { getAllUserData } from "./prisma.server-D3ywbPCT.js";
import { requireUser } from "./session.server-C6rao1fm.js";
import { getUserInfo } from "./user-info.server-kF1ZSfFC.js";
import "@epic-web/remember";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "./env.server-ZY72TWmb.js";
import "zod";
import "litefs-js";
import "litefs-js/remix";
import "node:path";
import "node:url";
import "@prisma/client/runtime/client";
import "./timing.server-qK66_eiK.js";
import "./images-re7rojUo.js";
import "cloudinary-build-url";
import "clsx";
import "emoji-regex";
import "./misc-FrBARr7d.js";
import "date-fns";
import "./kit.server-DZL11c9X.js";
import "./cache.server-2JABZFe3.js";
import "node:fs";
import "node:sqlite";
import "@epic-web/cachified";
import "lru-cache";
import "./discord.server-C7ZLZFlA.js";
import "./fetch-with-timeout.server-BL1zZ7UJ.js";
import "./misc-react-C2uRIOc8.js";
import "react/jsx-runtime";
import "@sentry/react-router";
import "md5-hash";
import "react";
async function loader({
  request
}) {
  const user = await requireUser(request);
  const sqlite = await getAllUserData(user.id);
  const cache = await getUserInfo(user, {
    request
  });
  return data({
    sqlite,
    cache
  });
}
export {
  loader
};
//# sourceMappingURL=download_._json-BU90xqx9.js.map
