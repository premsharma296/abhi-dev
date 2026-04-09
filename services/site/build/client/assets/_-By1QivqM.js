import { UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps, data } from "react-router";
import { jsx } from "react/jsx-runtime";
import { A as ArrowLink } from "./arrow-button-DdRHDpj_.js";
import { G as GeneralErrorBoundary } from "./error-boundary-DKep_1bW.js";
import { F as FourOhFour, o as ErrorPage, p as Facepalm } from "./root-DlWt0BM5.js";
import "clsx";
import "framer-motion";
import "react";
import "./icons-M5kjgFpC.js";
import "./typography-DDpAXXrz.js";
import "./misc-react-C2uRIOc8.js";
import "@sentry/react-router";
import "md5-hash";
import "./images-re7rojUo.js";
import "cloudinary-build-url";
import "emoji-regex";
import "./misc-FrBARr7d.js";
import "date-fns";
import "@tanstack/react-hotkeys";
import "spin-delay";
import "@reach/dialog";
import "./button-Afykt1z-.js";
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
import "./spacer-CSktuGpg.js";
import "./seo-4BdTaTzS.js";
import "./header-section-DFZoJrvW.js";
import "./hero-section-BMV7UOik.js";
async function loader({
  request
}) {
  const accept = request.headers.get("accept") ?? "";
  const wantsHtml = accept.includes("text/html") || accept.includes("application/xhtml+xml");
  if (!wantsHtml || request.method.toUpperCase() !== "GET") {
    throw new Response("Not found", {
      status: 404
    });
  }
  const pathname = new URL(request.url).pathname;
  const {
    getNotFoundSuggestions
  } = await import("./not-found-suggestions.server-B5TazJ9N.js");
  const suggestions = await getNotFoundSuggestions({
    request,
    pathname,
    limit: 8
  });
  const data$1 = {};
  if (suggestions) {
    data$1.possibleMatches = suggestions.matches;
    data$1.possibleMatchesQuery = suggestions.query;
  }
  throw data(data$1, {
    status: 404,
    headers: {
      "Cache-Control": "private, max-age=60"
    }
  });
}
const $ = UNSAFE_withComponentProps(function NotFound() {
  return /* @__PURE__ */ jsx(ErrorBoundary, {});
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2() {
  return /* @__PURE__ */ jsx(GeneralErrorBoundary, {
    statusHandlers: {
      400: () => /* @__PURE__ */ jsx(ErrorPage, {
        heroProps: {
          title: "400 - Oh no, you did something wrong.",
          subtitle: `If you think I did something wrong, let me know...`,
          image: /* @__PURE__ */ jsx(Facepalm, {
            className: "rounded-lg",
            aspectRatio: "3:4"
          }),
          action: /* @__PURE__ */ jsx(ArrowLink, {
            href: "/",
            children: "Go home"
          })
        }
      }),
      404: ({
        error
      }) => /* @__PURE__ */ jsx(FourOhFour, {
        possibleMatches: error.data.possibleMatches,
        possibleMatchesQuery: error.data.possibleMatchesQuery
      })
    }
  });
});
export {
  ErrorBoundary,
  $ as default,
  loader
};
//# sourceMappingURL=_-By1QivqM.js.map
