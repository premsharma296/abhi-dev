import { UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps, Link } from "react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { a as Button, L as LinkButton } from "./button-Afykt1z-.js";
import { R as RecordingForm, C as CallRecorder } from "./recording-form-ByRzRVVj.js";
import { G as Grid } from "./grid-Bsvu4qfo.js";
import { G as Grimmacing } from "./root-DlWt0BM5.js";
import { P as Paragraph, b as H4 } from "./typography-DDpAXXrz.js";
import { C as CallKentTextToSpeech, f as formatCallKentTextToSpeechNotes } from "./text-to-speech-Br17YJhq.js";
import "clsx";
import "./misc-react-C2uRIOc8.js";
import "@sentry/react-router";
import "md5-hash";
import "./images-re7rojUo.js";
import "cloudinary-build-url";
import "emoji-regex";
import "./misc-FrBARr7d.js";
import "date-fns";
import "@xstate/react";
import "gsap";
import "xstate";
import "./icons-M5kjgFpC.js";
import "./tag-Bs3TtQGk.js";
import "react-error-boundary";
import "./call-kent-BLqBomXF.js";
import "./character-countdown-D-g85829.js";
import "./form-elements-D3OfaKUp.js";
import "@tanstack/react-hotkeys";
import "framer-motion";
import "spin-delay";
import "@reach/dialog";
import "./arrow-button-DdRHDpj_.js";
import "error-stack-parser";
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
import "./external-links-C48RBC53.js";
import "downshift";
import "./promotification-v5y-pxqh.js";
import "cookie";
import "./spacer-CSktuGpg.js";
import "./seo-4BdTaTzS.js";
import "./header-section-DFZoJrvW.js";
import "./hero-section-BMV7UOik.js";
import "./cloudflare-ai-utils.server-Cz-KPybL.js";
import "./env.server-ZY72TWmb.js";
import "@epic-web/remember";
import "./session.server-C6rao1fm.js";
import "litefs-js";
import "litefs-js/remix";
import "./prisma.server-D3ywbPCT.js";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "node:path";
import "node:url";
import "@prisma/client/runtime/client";
import "./timing.server-qK66_eiK.js";
const handle = {
  getSitemapEntries: () => null
};
const _new = UNSAFE_withComponentProps(function RecordScreen({
  matches
}) {
  const routeTopRef = React.useRef(null);
  const [audio, setAudio] = React.useState(null);
  const [prefill, setPrefill] = React.useState(void 0);
  const [mode, setMode] = React.useState("record");
  const rootMatch = matches.find((m) => m?.id === "root");
  const rootData = rootMatch?.data;
  const {
    user,
    userInfo
  } = rootData ?? {};
  if (!user || !userInfo) throw new Error("user and userInfo required");
  function scrollToRouteTop() {
    requestAnimationFrame(() => {
      routeTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }
  return /* @__PURE__ */ jsx("div", {
    ref: routeTopRef,
    children: audio ? /* @__PURE__ */ jsxs("div", {
      className: "flex flex-col gap-6",
      children: [/* @__PURE__ */ jsx("div", {
        className: "flex flex-wrap gap-3",
        children: /* @__PURE__ */ jsx(Button, {
          type: "button",
          variant: "secondary",
          size: "medium",
          onClick: () => {
            setAudio(null);
            setPrefill(void 0);
            setMode("record");
          },
          children: "Start over"
        })
      }), /* @__PURE__ */ jsx(RecordingForm, {
        audio,
        intent: "create-call",
        data: prefill
      })]
    }) : /* @__PURE__ */ jsxs("div", {
      className: "flex flex-col gap-8",
      children: [userInfo.avatar.hasGravatar ? null : /* @__PURE__ */ jsxs(Paragraph, {
        children: [`
                I noticed that your avatar is generic. If you want your episode art
                to be a photo of you, set your avatar on `, /* @__PURE__ */ jsx("a", {
          href: "https://gravatar.com",
          target: "_blank",
          rel: "noreferrer noopener",
          children: "Gravatar"
        }), "."]
      }), mode === "record" ? /* @__PURE__ */ jsxs("div", {
        children: [/* @__PURE__ */ jsx(Paragraph, {
          className: "mb-4",
          children: `
                Choose which recording device you would like to use.
                Then click "Start Recording," introduce yourself
                ("Hi, Kent, my name is ${user.firstName}") and say whatever you'd like.
                Try to keep it 2 minutes or less. Thanks!
              `
        }), /* @__PURE__ */ jsx(CallRecorder, {
          onRecordingComplete: (recording) => setAudio(recording),
          team: user.team
        }), /* @__PURE__ */ jsxs(Paragraph, {
          className: "mt-6 text-sm text-gray-500 dark:text-slate-400",
          children: [`Prefer not to record? `, /* @__PURE__ */ jsx(LinkButton, {
            type: "button",
            underlined: true,
            onClick: () => setMode("text"),
            children: "Type your question instead"
          }), "."]
        })]
      }) : /* @__PURE__ */ jsxs("div", {
        children: [/* @__PURE__ */ jsxs(Paragraph, {
          className: "mb-6 text-sm text-gray-500 dark:text-slate-400",
          children: [`Prefer to record your own voice? `, /* @__PURE__ */ jsx(LinkButton, {
            type: "button",
            underlined: true,
            onClick: () => setMode("record"),
            children: "Record instead"
          }), "."]
        }), /* @__PURE__ */ jsx(CallKentTextToSpeech, {
          onAcceptAudio: ({
            audio: audio2,
            questionText
          }) => {
            setAudio(audio2);
            const formattedNotes = formatCallKentTextToSpeechNotes(questionText);
            setPrefill({
              fields: {
                title: "Call Abhi Dev question",
                notes: formattedNotes
              },
              errors: {}
            });
            scrollToRouteTop();
          }
        })]
      })]
    })
  });
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2({
  error
}) {
  console.error(error);
  return /* @__PURE__ */ jsx("div", {
    children: /* @__PURE__ */ jsxs(Grid, {
      nested: true,
      children: [/* @__PURE__ */ jsxs("div", {
        className: "col-span-6",
        children: [/* @__PURE__ */ jsx(H4, {
          as: "p",
          children: `Yikes... Something went wrong. Sorry about that.`
        }), /* @__PURE__ */ jsxs(H4, {
          as: "p",
          variant: "secondary",
          className: "mt-3",
          children: [`Want to `, /* @__PURE__ */ jsx(Link, {
            to: ".",
            children: "try again?"
          })]
        })]
      }), /* @__PURE__ */ jsx(Grimmacing, {
        className: "col-span-5 col-start-7 rounded-lg",
        aspectRatio: "3:4"
      })]
    })
  });
});
export {
  ErrorBoundary,
  _new as default,
  handle
};
//# sourceMappingURL=new-C6e86ZWH.js.map
