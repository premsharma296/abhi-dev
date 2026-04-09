import { UNSAFE_withComponentProps, data } from "react-router";
import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { A as ArrowLink } from "./arrow-button-DdRHDpj_.js";
import { B as ButtonLink } from "./button-Afykt1z-.js";
import { b as H4, P as Paragraph, c as H2 } from "./typography-DDpAXXrz.js";
import { G as Grid } from "./grid-Bsvu4qfo.js";
import { H as HeroSection, g as getHeroImageProps } from "./hero-section-BMV7UOik.js";
import { T as TestimonialCard } from "./testimonial-card-C7C0WPVk.js";
import { S as Spacer } from "./spacer-CSktuGpg.js";
import { i as images, a as getImgProps, c as getGenericSocialImage } from "./images-re7rojUo.js";
import { r as reuseUsefulLoaderHeaders, d as getDisplayUrl, c as getUrl } from "./misc-FrBARr7d.js";
import { e as externalLinks } from "./external-links-C48RBC53.js";
import { g as getSocialMetas } from "./seo-4BdTaTzS.js";
import { g as getTestimonials } from "./testimonials.server-C1q15ty0.js";
import { getServerTimeHeader } from "./timing.server-qK66_eiK.js";
import "clsx";
import "framer-motion";
import "react";
import "./icons-M5kjgFpC.js";
import "./misc-react-C2uRIOc8.js";
import "@sentry/react-router";
import "md5-hash";
import "cloudinary-build-url";
import "emoji-regex";
import "date-fns";
import "@sindresorhus/slugify";
import "yaml";
import "lodash/groupBy.js";
import "lodash/isEqual.js";
import "lodash/omit.js";
import "lodash/orderBy.js";
import "lodash/pick.js";
import "lodash/shuffle.js";
import "lodash/sortBy.js";
import "./cache.server-2JABZFe3.js";
import "node:fs";
import "node:path";
import "node:sqlite";
import "@epic-web/cachified";
import "@epic-web/remember";
import "lru-cache";
import "./env.server-ZY72TWmb.js";
import "zod";
import "litefs-js";
import "litefs-js/remix";
import "./session.server-C6rao1fm.js";
import "./prisma.server-D3ywbPCT.js";
import "@prisma/adapter-better-sqlite3";
import "chalk";
import "p-props";
import "node:url";
import "@prisma/client/runtime/client";
import "./github.server-CiCPbhra.js";
import "path";
import "@octokit/plugin-throttling";
import "@octokit/rest";
import "./markdown.server-j4UBNgbo.js";
import "hast-util-to-string";
import "rehype-document";
import "rehype-format";
import "rehype-parse";
import "rehype-stringify";
import "remark-parse";
import "remark-rehype";
import "unified";
const meta = ({
  data: data2,
  matches
}) => {
  const testimonials2 = data2?.testimonials;
  const requestInfo = matches.find((m) => m.id === "root")?.data.requestInfo;
  const testimonialCount = testimonials2 ? `${testimonials2.length} ` : "";
  const title = `${testimonialCount}testimonials about Abhi Dev`;
  return getSocialMetas({
    title,
    description: `Check out ${testimonialCount}testimonials about Abhi Dev and how the things he's done has helped people in their goals.`,
    url: getUrl(requestInfo),
    image: getGenericSocialImage({
      url: getDisplayUrl(requestInfo),
      featuredImage: images.kentHoldingOutCody.id,
      words: title
    })
  });
};
const headers = reuseUsefulLoaderHeaders;
async function loader({
  request
}) {
  const timings = {};
  return data({
    testimonials: await getTestimonials({
      request,
      timings
    })
  }, {
    headers: {
      "Cache-Control": "private, max-age=3600",
      "Server-Timings": getServerTimeHeader(timings)
    }
  });
}
const testimonials = UNSAFE_withComponentProps(function Testimonials({
  loaderData: data2
}) {
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [/* @__PURE__ */ jsx(HeroSection, {
      title: "Curious to read what people are saying?",
      subtitle: "Checkout KCD testimonials below.",
      image: /* @__PURE__ */ jsx("img", {
        ...getHeroImageProps(images.kentHoldingOutCody, {
          className: "rounded-lg",
          transformations: {
            resize: {
              aspectRatio: "3:4",
              type: "crop"
            },
            gravity: "face"
          }
        })
      }),
      arrowUrl: "#list",
      arrowLabel: "Start reading...",
      action: /* @__PURE__ */ jsx(ButtonLink, {
        variant: "primary",
        to: "https://kcd.im/testimonial",
        className: "mr-auto",
        children: "Submit your own"
      })
    }), data2.testimonials.length === 0 ? /* @__PURE__ */ jsx("div", {
      className: "mx-10vw mb-14",
      children: /* @__PURE__ */ jsxs("div", {
        className: "rounded-lg border border-gray-200 p-8 dark:border-gray-600",
        children: [/* @__PURE__ */ jsx(H4, {
          as: "h2",
          className: "mb-3",
          children: "No testimonials are available right now."
        }), /* @__PURE__ */ jsxs(Paragraph, {
          className: "mb-4",
          children: ["We are likely having trouble with our GitHub integration. Please try again soon, or browse the content directly on", " ", /* @__PURE__ */ jsx("a", {
            href: externalLinks.githubRepo,
            target: "_blank",
            rel: "noreferrer noopener",
            className: "text-primary underline",
            children: "GitHub"
          }), "."]
        }), /* @__PURE__ */ jsx(ButtonLink, {
          variant: "primary",
          to: externalLinks.githubRepo,
          children: "Open GitHub repo"
        })]
      })
    }) : /* @__PURE__ */ jsx("div", {
      className: "mx-10vw mb-14 grid grid-cols-4 gap-6 lg:grid-cols-8 xl:grid-cols-12",
      id: "list",
      children: data2.testimonials.map((testimonial) => /* @__PURE__ */ jsx(TestimonialCard, {
        testimonial
      }, testimonial.testimonial))
    }), /* @__PURE__ */ jsx(Spacer, {
      size: "base"
    }), /* @__PURE__ */ jsxs(Grid, {
      children: [/* @__PURE__ */ jsx("div", {
        className: "col-span-1 md:col-span-2 lg:col-span-3",
        children: /* @__PURE__ */ jsx("img", {
          ...getImgProps(images.microphone, {
            widths: [350, 512, 1024, 1536],
            sizes: ["20vw", "(min-width: 1024px) 30vw", "(min-width:1620px) 530px"]
          })
        })
      }), /* @__PURE__ */ jsxs("div", {
        className: "col-span-7 col-start-3 md:col-span-6 md:col-start-4 lg:col-span-8 lg:col-start-5",
        children: [/* @__PURE__ */ jsx(H2, {
          className: "mb-8",
          children: `More of a listener?`
        }), /* @__PURE__ */ jsx(H2, {
          className: "mb-16",
          variant: "secondary",
          as: "p",
          children: `
              Check out my Call Abhi Dev podcast and join in the conversation with your own call.
            `
        }), /* @__PURE__ */ jsx(ArrowLink, {
          to: "/calls",
          children: `Check out the podcast`
        })]
      })]
    })]
  });
});
export {
  testimonials as default,
  headers,
  loader,
  meta
};
//# sourceMappingURL=testimonials-6dMuKYdf.js.map
