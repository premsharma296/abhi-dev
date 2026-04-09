import { UNSAFE_withComponentProps, Await, Link, useAsyncError, redirect, data } from "react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import React__default, { Suspense } from "react";
import { A as ArrowLink } from "./arrow-button-DdRHDpj_.js";
import { E as ErrorPanel } from "./form-elements-D3OfaKUp.js";
import { e as PartyIcon, f as RefreshIcon } from "./icons-M5kjgFpC.js";
import { e as externalLinks } from "./external-links-C48RBC53.js";
import { t as tagKCDSiteSubscriber } from "./kit.server-DZL11c9X.js";
import { c as connectDiscord } from "./discord.server-C7ZLZFlA.js";
import "litefs-js";
import { ensurePrimary } from "litefs-js/remix";
import { h as getDiscordAuthorizeURL, i as getErrorMessage, j as getDomainUrl, k as isResponse } from "./misc-FrBARr7d.js";
import { requireUser } from "./session.server-C6rao1fm.js";
import { c as useRootData } from "./root-DlWt0BM5.js";
import { deleteDiscordCache } from "./user-info.server-kF1ZSfFC.js";
import "clsx";
import "framer-motion";
import "./typography-DDpAXXrz.js";
import "./env.server-ZY72TWmb.js";
import "zod";
import "./prisma.server-D3ywbPCT.js";
import "@epic-web/remember";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "node:path";
import "node:url";
import "@prisma/client/runtime/client";
import "./timing.server-qK66_eiK.js";
import "date-fns";
import "@tanstack/react-hotkeys";
import "spin-delay";
import "./misc-react-C2uRIOc8.js";
import "@sentry/react-router";
import "md5-hash";
import "./images-re7rojUo.js";
import "cloudinary-build-url";
import "emoji-regex";
import "@reach/dialog";
import "./button-Afykt1z-.js";
import "error-stack-parser";
import "./grid-Bsvu4qfo.js";
import "./cloudinary-video-CwoAhjR_.js";
import "lru-cache";
import "mdx-bundler/client/index.js";
import "./theme-D1p3-T7X.js";
import "@conform-to/zod/v4";
import "@epic-web/client-hints";
import "@epic-web/client-hints/color-scheme";
import "@epic-web/client-hints/time-zone";
import "@epic-web/invariant";
import "downshift";
import "./promotification-v5y-pxqh.js";
import "cookie";
import "./spacer-CSktuGpg.js";
import "./seo-4BdTaTzS.js";
import "./header-section-DFZoJrvW.js";
import "./hero-section-BMV7UOik.js";
import "./cache.server-2JABZFe3.js";
import "node:fs";
import "node:sqlite";
import "@epic-web/cachified";
import "./fetch-with-timeout.server-BL1zZ7UJ.js";
const handle = {
  getSitemapEntries: () => null
};
async function loader({
  request
}) {
  await ensurePrimary();
  const user = await requireUser(request);
  const domainUrl = getDomainUrl(request);
  const code = new URL(request.url).searchParams.get("code");
  const url = new URL(domainUrl);
  url.pathname = "/me";
  try {
    if (!code) {
      throw redirect("/discord", {
        headers: {
          "x-reason": "no-code"
        }
      });
    }
    const discordMemberPromise = connectDiscord({
      user,
      code,
      domainUrl
    }).then((discordMember) => {
      void tagKCDSiteSubscriber({
        email: user.email,
        firstName: user.firstName,
        fields: {
          kcd_site_id: user.id,
          kcd_team: user.team,
          discord_user_id: discordMember.user.id
        }
      });
      void deleteDiscordCache(discordMember.user.id);
      return discordMember;
    });
    return data({
      discordMember: discordMemberPromise
    });
  } catch (error) {
    if (isResponse(error)) throw error;
    console.error(error);
    return data({
      discordMember: Promise.reject(error)
    });
  }
}
const callback = UNSAFE_withComponentProps(function DiscordCallback({
  loaderData: data2
}) {
  React__default.useEffect(() => {
    const newSearchParams = new URLSearchParams(window.location.search);
    newSearchParams.delete("code");
    window.history.replaceState(null, "", [window.location.pathname, newSearchParams.toString()].filter(Boolean).join("?"));
  });
  return /* @__PURE__ */ jsx(Suspense, {
    fallback: /* @__PURE__ */ jsxs("div", {
      className: "flex flex-wrap gap-2",
      children: [/* @__PURE__ */ jsx("span", {
        className: "animate-reverse-spin",
        children: /* @__PURE__ */ jsx(RefreshIcon, {})
      }), /* @__PURE__ */ jsx("p", {
        className: "animate-pulse",
        children: "Connecting your account to discord..."
      })]
    }),
    children: /* @__PURE__ */ jsx(Await, {
      resolve: data2.discordMember,
      errorElement: /* @__PURE__ */ jsx(DiscordConnectionError, {}),
      children: (discordMember) => /* @__PURE__ */ jsxs("div", {
        className: "flex flex-wrap gap-1",
        children: [/* @__PURE__ */ jsx("span", {
          className: "text-team-current",
          children: /* @__PURE__ */ jsx(PartyIcon, {})
        }), /* @__PURE__ */ jsx("span", {
          className: "text-team-current",
          children: discordMember.user.username
        }), ` has been connected to `, /* @__PURE__ */ jsxs("span", {
          children: [/* @__PURE__ */ jsx(Link, {
            to: "/me",
            className: "text-team-current underline",
            children: "your account"
          }), "!"]
        }), /* @__PURE__ */ jsx("div", {
          className: "my-6",
          children: /* @__PURE__ */ jsx(ArrowLink, {
            href: "https://kcd.im/discord",
            children: "Start chatting..."
          })
        })]
      })
    })
  });
});
function DiscordConnectionError() {
  const error = useAsyncError();
  const {
    requestInfo,
    user
  } = useRootData();
  const authorizeURL = user ? getDiscordAuthorizeURL(requestInfo.origin) : externalLinks.discord;
  return /* @__PURE__ */ jsxs(ErrorPanel, {
    children: [/* @__PURE__ */ jsx("div", {
      children: "Whoops! Sorry, there was an error 😬"
    }), /* @__PURE__ */ jsx("hr", {
      className: "my-2"
    }), /* @__PURE__ */ jsx("pre", {
      className: "whitespace-pre-wrap",
      children: getErrorMessage(error)
    }), /* @__PURE__ */ jsx("hr", {
      className: "my-2"
    }), /* @__PURE__ */ jsx("a", {
      href: authorizeURL,
      className: "underline",
      children: "Try again?"
    })]
  });
}
export {
  callback as default,
  handle,
  loader
};
//# sourceMappingURL=callback-CKNQVi56.js.map
