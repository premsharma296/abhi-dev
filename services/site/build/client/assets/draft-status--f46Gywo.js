import { data } from "react-router";
import { prisma } from "./prisma.server-D3ywbPCT.js";
import { requireAdminUser } from "./session.server-C6rao1fm.js";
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
      id: true,
      status: true,
      step: true,
      errorMessage: true
    }
  });
  if (!draft) throw new Response("Not found", {
    status: 404
  });
  return data({
    status: draft.status,
    step: draft.step,
    errorMessage: draft.errorMessage
  });
}
export {
  loader
};
//# sourceMappingURL=draft-status--f46Gywo.js.map
