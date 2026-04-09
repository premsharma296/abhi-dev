import { c as createDraftAudioResponse } from "./draft-audio-response.server-nFhjH29b.js";
import { prisma } from "./prisma.server-D3ywbPCT.js";
import { requireAdminUser } from "./session.server-C6rao1fm.js";
import "node:stream";
import "@react-router/node";
import "./call-kent-audio-storage.server-DbLw-p95.js";
import "@aws-sdk/client-s3";
import "./env.server-ZY72TWmb.js";
import "zod";
import "@epic-web/remember";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "litefs-js";
import "litefs-js/remix";
import "node:path";
import "node:url";
import "@prisma/client/runtime/client";
import "./timing.server-qK66_eiK.js";
import "react-router";
async function loader({
  request
}) {
  await requireAdminUser(request);
  const url = new URL(request.url);
  const callId = url.searchParams.get("callId");
  if (!callId) throw new Response("callId is required", {
    status: 400
  });
  const draft = await prisma.callKentEpisodeDraft.findUnique({
    where: {
      callId
    },
    select: {
      episodeAudioKey: true,
      episodeAudioContentType: true,
      episodeAudioSize: true
    }
  });
  if (!draft) throw new Response("Not found", {
    status: 404
  });
  if (!draft.episodeAudioKey) throw new Response("Not found", {
    status: 404
  });
  return await createDraftAudioResponse({
    request,
    key: draft.episodeAudioKey,
    contentType: draft.episodeAudioContentType,
    size: draft.episodeAudioSize,
    defaultContentType: "audio/mpeg"
  });
}
export {
  loader
};
//# sourceMappingURL=draft-episode-audio-CDznDaA2.js.map
