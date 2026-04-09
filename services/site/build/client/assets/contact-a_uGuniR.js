import { UNSAFE_withComponentProps, useFetcher, Link, data } from "react-router";
import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { a as Button } from "./button-Afykt1z-.js";
import { F as Field, B as ButtonGroup, E as ErrorPanel } from "./form-elements-D3OfaKUp.js";
import { G as Grid } from "./grid-Bsvu4qfo.js";
import { H as HeroSection, g as getHeroImageProps } from "./hero-section-BMV7UOik.js";
import { c as H2, P as Paragraph } from "./typography-DDpAXXrz.js";
import { i as images, c as getGenericSocialImage } from "./images-re7rojUo.js";
import { h as handleFormSubmission } from "./actions.server-CjqzVMgA.js";
import { d as getDisplayUrl, c as getUrl } from "./misc-FrBARr7d.js";
import { s as sendEmail } from "./send-email.server-CJcSkZNj.js";
import { g as getSocialMetas } from "./seo-4BdTaTzS.js";
import { requireUser } from "./session.server-C6rao1fm.js";
import { c as useRootData } from "./root-DlWt0BM5.js";
import "clsx";
import "./misc-react-C2uRIOc8.js";
import "@sentry/react-router";
import "md5-hash";
import "react";
import "framer-motion";
import "./arrow-button-DdRHDpj_.js";
import "./icons-M5kjgFpC.js";
import "cloudinary-build-url";
import "emoji-regex";
import "date-fns";
import "./env.server-ZY72TWmb.js";
import "zod";
import "./markdown.server-j4UBNgbo.js";
import "hast-util-to-string";
import "rehype-document";
import "rehype-format";
import "rehype-parse";
import "rehype-stringify";
import "remark-parse";
import "remark-rehype";
import "unified";
import "litefs-js";
import "litefs-js/remix";
import "./prisma.server-D3ywbPCT.js";
import "@epic-web/remember";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "node:path";
import "node:url";
import "@prisma/client/runtime/client";
import "./timing.server-qK66_eiK.js";
import "@tanstack/react-hotkeys";
import "spin-delay";
import "@reach/dialog";
import "error-stack-parser";
import "./cloudinary-video-CwoAhjR_.js";
import "lru-cache";
import "mdx-bundler/client/index.js";
import "./theme-D1p3-T7X.js";
import "@conform-to/zod/v4";
import "@epic-web/client-hints";
import "@epic-web/client-hints/color-scheme";
import "@epic-web/client-hints/time-zone";
import "@epic-web/invariant";
import "./external-links-C48RBC53.js";
import "downshift";
import "./promotification-v5y-pxqh.js";
import "cookie";
import "./spacer-CSktuGpg.js";
import "./header-section-DFZoJrvW.js";
function getErrorForSubject(subject) {
  if (!subject) return `Subject is required`;
  if (subject.length <= 5) return `Subject is too short`;
  if (subject.length > 120) return `Subject is too long`;
  return null;
}
function getErrorForBody(body) {
  if (!body) return `Body is required`;
  if (body.length <= 40) return `Body is too short`;
  if (body.length > 1001) return `Body is too long`;
  return null;
}
async function action({
  request
}) {
  const user = await requireUser(request);
  return handleFormSubmission({
    request,
    validators: {
      subject: getErrorForSubject,
      body: getErrorForBody
    },
    handleFormValues: async (fields) => {
      const {
        subject,
        body
      } = fields;
      const sender = `"${user.firstName}" <${user.email}>`;
      const noSpamMessage = "- Sent via the KCD Contact Form";
      await sendEmail({
        from: sender,
        to: `"Abhi Dev" <me@kentcdodds.com>`,
        subject,
        text: `${body}

${noSpamMessage}`
      });
      const actionData = {
        fields,
        status: "success",
        errors: {}
      };
      return data(actionData);
    }
  });
}
const headers = () => ({
  "Cache-Control": "private, max-age=3600",
  Vary: "Cookie"
});
const meta = ({
  matches
}) => {
  const requestInfo = matches.find((m) => m.id === "root")?.data.requestInfo;
  return getSocialMetas({
    title: "Contact Abhi Dev",
    description: "Send Abhi Dev a personal email.",
    url: getUrl(requestInfo),
    image: getGenericSocialImage({
      url: getDisplayUrl(requestInfo),
      featuredImage: "unsplash/photo-1563225409-127c18758bd5",
      words: `Shoot Abhi Dev an email`
    })
  });
};
const contact = UNSAFE_withComponentProps(function ContactRoute() {
  const contactFetcher = useFetcher();
  const {
    user
  } = useRootData();
  const actionData = contactFetcher.data;
  const isDone = contactFetcher.state === "idle" && actionData != null;
  const emailSuccessfullySent = isDone && actionData.status === "success";
  return /* @__PURE__ */ jsxs("div", {
    children: [/* @__PURE__ */ jsx(HeroSection, {
      title: "Send me an email.",
      subtitle: "Like in the old days.",
      image: /* @__PURE__ */ jsx("img", {
        ...getHeroImageProps(images.kentProfile, {
          className: "max-h-[50vh] rounded-bl-3xl rounded-br-[25%] rounded-tl-[25%] rounded-tr-3xl"
        })
      })
    }), /* @__PURE__ */ jsx("main", {
      children: /* @__PURE__ */ jsx(contactFetcher.Form, {
        method: "POST",
        noValidate: true,
        "aria-describedby": "contact-form-error",
        children: /* @__PURE__ */ jsxs(Grid, {
          children: [/* @__PURE__ */ jsxs("div", {
            className: "col-span-full mb-12 lg:col-span-8 lg:col-start-3",
            children: [/* @__PURE__ */ jsx(H2, {
              children: "Email me"
            }), /* @__PURE__ */ jsxs(Paragraph, {
              children: [`
                  I do my best to respond, but unfortunately I can't always
                  respond to every email I receive. If you have a support
                  request about my open source work, please open an issue
                  on the GitHub repo instead. If you have a support need on one of
                  my courses, please email the team (`, /* @__PURE__ */ jsx("a", {
                href: "mailto:team@epicreact.dev",
                children: "team@epicreact.dev"
              }), `, `, /* @__PURE__ */ jsx("a", {
                href: "mailto:help@testingjavascript.com",
                children: "help@testingjavascript.com"
              }), `, or `, /* @__PURE__ */ jsx("a", {
                href: "mailto:support@egghead.io",
                children: "support@egghead.io"
              }), `) instead. I'll just forward your message to them anyway.`]
            }), /* @__PURE__ */ jsx("div", {
              className: "bg-secondary mt-6 rounded-lg p-4",
              children: /* @__PURE__ */ jsxs(Paragraph, {
                children: ["Have a general question? The best place is the", " ", /* @__PURE__ */ jsx(Link, {
                  to: "/calls",
                  className: "underline",
                  children: "Call Abhi Dev podcast"
                }), ". You can record your question or type it if you don't want to record yourself."]
              })
            })]
          }), /* @__PURE__ */ jsx("div", {
            className: "col-span-full lg:col-span-8 lg:col-start-3",
            children: user ? /* @__PURE__ */ jsxs(Fragment, {
              children: [/* @__PURE__ */ jsx(Field, {
                name: "name",
                label: "Name",
                placeholder: "Your name",
                disabled: true,
                defaultValue: user.firstName
              }), /* @__PURE__ */ jsx(Field, {
                type: "email",
                label: "Email",
                placeholder: "person.doe@example.com",
                disabled: true,
                defaultValue: user.email,
                name: "email"
              }), /* @__PURE__ */ jsx(Field, {
                name: "subject",
                label: "Subject",
                placeholder: "No subject",
                defaultValue: actionData?.fields.subject ?? "",
                error: actionData?.errors.subject
              }), /* @__PURE__ */ jsx(Field, {
                name: "body",
                label: "Body",
                type: "textarea",
                placeholder: "A clear and concise message works wonders.",
                rows: 8,
                defaultValue: actionData?.fields.body ?? "",
                error: actionData?.errors.body
              }), emailSuccessfullySent ? `Hooray, email sent! 🎉` : (
                // IDEA: show a loading state here
                /* @__PURE__ */ jsxs(ButtonGroup, {
                  children: [/* @__PURE__ */ jsx(Button, {
                    type: "submit",
                    disabled: contactFetcher.state !== "idle",
                    children: "Send message"
                  }), /* @__PURE__ */ jsx(Button, {
                    variant: "secondary",
                    type: "reset",
                    children: "Reset form"
                  })]
                })
              ), actionData?.errors.generalError ? /* @__PURE__ */ jsx(ErrorPanel, {
                id: "contact-form-error",
                children: actionData.errors.generalError
              }) : null]
            }) : /* @__PURE__ */ jsx("div", {
              className: "col-span-full mb-12 lg:col-span-8 lg:col-start-3",
              children: /* @__PURE__ */ jsxs(Paragraph, {
                children: ["Note: due to spam issues, you have to confirm your email by", " ", /* @__PURE__ */ jsx(Link, {
                  to: "/login",
                  className: "underline",
                  children: "signing up for an account"
                }), " ", "on my website first."]
              })
            })
          })]
        })
      })
    })]
  });
});
export {
  action,
  contact as default,
  headers,
  meta
};
//# sourceMappingURL=contact-a_uGuniR.js.map
