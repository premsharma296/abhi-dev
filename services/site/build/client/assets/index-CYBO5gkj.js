import { UNSAFE_withComponentProps } from "react-router";
import { jsx } from "react/jsx-runtime";
import { B as ButtonLink } from "./button-Afykt1z-.js";
import { e as externalLinks } from "./external-links-C48RBC53.js";
import { h as getDiscordAuthorizeURL } from "./misc-FrBARr7d.js";
import { c as useRootData } from "./root-DlWt0BM5.js";
import "clsx";
import "./misc-react-C2uRIOc8.js";
import "@sentry/react-router";
import "md5-hash";
import "react";
import "./images-re7rojUo.js";
import "cloudinary-build-url";
import "emoji-regex";
import "date-fns";
import "@tanstack/react-hotkeys";
import "framer-motion";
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
import "downshift";
import "./promotification-v5y-pxqh.js";
import "cookie";
import "./spacer-CSktuGpg.js";
import "./seo-4BdTaTzS.js";
import "./header-section-DFZoJrvW.js";
import "./hero-section-BMV7UOik.js";
const index = UNSAFE_withComponentProps(function DiscordIndex() {
  const {
    requestInfo,
    user
  } = useRootData();
  const authorizeURL = user ? getDiscordAuthorizeURL(requestInfo.origin) : externalLinks.discord;
  return /* @__PURE__ */ jsx(ButtonLink, {
    variant: "primary",
    href: authorizeURL,
    className: "mr-auto",
    children: "Join Discord"
  });
});
export {
  index as default
};
//# sourceMappingURL=index-CYBO5gkj.js.map
