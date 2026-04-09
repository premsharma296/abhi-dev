import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { a as getImgProps, i as images } from "./images-re7rojUo.js";
import { A as ArrowLink } from "./arrow-button-DdRHDpj_.js";
import { G as Grid } from "./grid-Bsvu4qfo.js";
import { c as H2, P as Paragraph, H as H3 } from "./typography-DDpAXXrz.js";
import { D as DiscordLogo, w as ArrowIcon } from "./icons-M5kjgFpC.js";
import { useSearchParams, Link } from "react-router";
import { F as FullScreenYouTubeEmbed } from "./fullscreen-yt-embed-W7rSb4jy.js";
import LiteYouTubeEmbed from "react-lite-youtube-embed";
import { Tabs, TabList, TabPanels, Tab as Tab$1, TabPanel } from "@reach/tabs";
import { differenceInYears } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { A as teamTextColorClasses } from "./misc-FrBARr7d.js";
function AboutSection() {
  return /* @__PURE__ */ jsxs(Grid, { children: [
    /* @__PURE__ */ jsx("div", { className: "col-span-full table lg:col-span-6", children: /* @__PURE__ */ jsx("div", { className: "table-cell text-center align-middle", children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
      "img",
      {
        loading: "lazy",
        ...getImgProps(images.kentSnowSports, {
          className: "rounded-lg object-cover w-full h-full",
          widths: [300, 650, 1300, 1800, 2600],
          sizes: [
            "(max-width: 1023px) 80vw",
            "(min-width:1024px) and (max-width:1620px) 40vw",
            "630px"
          ],
          transformations: {
            resize: {
              type: "fill",
              aspectRatio: "3:4"
            }
          }
        })
      }
    ) }) }) }),
    /* @__PURE__ */ jsxs("div", { className: "col-span-full flex flex-col justify-center lg:col-span-4 lg:col-start-8 lg:mt-0", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          ...getImgProps(images.snowboard, {
            className: "mt-20 w-full h-full object-contain self-start lg:mt-0",
            widths: [300, 600, 850, 1600, 2550],
            sizes: ["(min-width:1024px) and (max-width:1620px) 25vw", "410px"]
          })
        }
      ),
      /* @__PURE__ */ jsx(H2, { className: "mt-12", children: `Big extreme sports enthusiast.` }),
      /* @__PURE__ */ jsx(H2, { className: "mt-2", variant: "secondary", as: "p", children: `With a big heart for helping people.` }),
      /* @__PURE__ */ jsx(Paragraph, { className: "mt-8", children: `
            I'm a JavaScript engineer and teacher and I'm active in the open
            source community. And I'm also a husband, father, and an extreme
            sports and sustainability enthusiast.
          ` }),
      /* @__PURE__ */ jsx(
        ArrowLink,
        {
          to: "/about",
          direction: "right",
          className: "mt-14",
          prefetch: "intent",
          children: "Learn more about me"
        }
      )
    ] })
  ] });
}
function DiscordSection() {
  return /* @__PURE__ */ jsxs(Grid, { children: [
    /* @__PURE__ */ jsxs("div", { className: "col-span-full mt-12 flex flex-col justify-center lg:col-span-5 lg:mt-0", children: [
      /* @__PURE__ */ jsx("div", { className: "text-black dark:text-white", children: /* @__PURE__ */ jsx(DiscordLogo, {}) }),
      /* @__PURE__ */ jsx(H2, { className: "mt-12", children: "Meet like minded people who face similar challenges." }),
      /* @__PURE__ */ jsx(H2, { variant: "secondary", className: "mt-8", as: "p", children: "Join the discord and get better at building software together." }),
      /* @__PURE__ */ jsx(
        ArrowLink,
        {
          to: "/discord",
          direction: "right",
          className: "mt-20",
          prefetch: "intent",
          children: "Learn more about the Epic Web Community on Discord"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "relative hidden lg:col-span-6 lg:col-start-7 lg:block", children: [
      /* @__PURE__ */ jsx("div", { className: "h-full w-full", children: /* @__PURE__ */ jsx(
        "img",
        {
          ...getImgProps(images.kentCodingWithKody, {
            className: "h-full w-full rounded-lg object-cover",
            // this image is hidden at max-width of 1023px
            // so we set that to 0px and have a width for 1px
            // to save data on the request
            widths: [1, 650, 1300, 2600],
            sizes: [
              "(max-width: 1023px) 0px",
              "(min-width:1024px) and (max-width:1620px) 40vw",
              "630px"
            ],
            transformations: {
              resize: {
                type: "fill",
                aspectRatio: "3:4"
              }
            }
          })
        }
      ) }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "absolute -top-6 -left-12 flex flex-col space-y-1",
          style: { color: "#006ece" },
          children: [
            /* @__PURE__ */ jsx("div", { className: "self-start rounded-full bg-blue-100 px-12 py-6 text-lg", children: `Want to learn react together?` }),
            /* @__PURE__ */ jsxs("div", { className: "self-start rounded-full bg-blue-100 px-12 py-6 text-lg", children: [
              `Let me know `,
              "✌️"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "absolute -right-12 -bottom-6 flex flex-col space-y-1 text-right",
          style: { color: "#008300" },
          children: [
            /* @__PURE__ */ jsx("div", { className: "self-end rounded-full bg-green-100 px-12 py-6 text-lg", children: `For sure! Let's do it!` }),
            /* @__PURE__ */ jsxs("div", { className: "self-end rounded-full bg-green-100 px-12 py-6 text-lg", children: [
              `Let me show you what I'm working on...`,
              "🧑‍💻"
            ] })
          ]
        }
      )
    ] })
  ] });
}
function IntroductionSection() {
  const [searchParams] = useSearchParams();
  return /* @__PURE__ */ jsxs(Grid, { children: [
    /* @__PURE__ */ jsxs("div", { className: "col-span-full lg:col-span-4", children: [
      /* @__PURE__ */ jsx(
        FullScreenYouTubeEmbed,
        {
          autoplay: searchParams.has("autoplay"),
          img: /* @__PURE__ */ jsx(
            "img",
            {
              ...getImgProps(images.getToKnowKentVideoThumbnail, {
                className: "rounded-lg object-cover w-full",
                widths: [256, 550, 700, 900, 1300, 1800],
                sizes: [
                  "(max-width: 320px) 256px",
                  "(min-width: 321px) and (max-width: 1023px) 80vw",
                  "(min-width: 1024px) 410px",
                  "850px"
                ]
              })
            }
          ),
          ytLiteEmbed: /* @__PURE__ */ jsx(
            LiteYouTubeEmbed,
            {
              id: "a7VxBwLGcDE",
              announce: "Watch",
              title: "Get to know Abhi Dev",
              poster: "default",
              params: new URLSearchParams({
                color: "white",
                playsinline: "0",
                rel: "0"
              }).toString()
            }
          )
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "text-secondary text-xl", children: `Introduction video (2:13)` }),
      /* @__PURE__ */ jsx(
        Link,
        {
          prefetch: "intent",
          className: "underlined",
          to: "/about?autoplay",
          children: `or, watch the full video here (8:05)`
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "col-span-full mt-12 lg:col-span-6 lg:col-start-6 lg:mt-0", children: [
      /* @__PURE__ */ jsx(H2, { id: "intro", children: `Hi, I'm Abhi Dev. I help people make the world better through quality software.` }),
      /* @__PURE__ */ jsx(H3, { variant: "secondary", as: "p", className: "mt-12", children: `
            I'm also a big extreme sports enthusiast. When I'm not hanging out
            with my family or at the computer you can find me cruising around on
            my onewheel or hitting the slopes on my snowboard when it's cold.
          ` }),
      /* @__PURE__ */ jsx(
        ArrowLink,
        {
          to: "/about",
          direction: "right",
          className: "mt-20",
          prefetch: "intent",
          children: "Learn more about me"
        }
      )
    ] })
  ] });
}
function Tab({ children }) {
  return /* @__PURE__ */ jsxs(Tab$1, { className: "group hover:text-primary data-selected:text-primary inline-flex w-full items-center border-none p-0 text-left text-gray-600 opacity-60 transition hover:opacity-90 focus:bg-transparent data-selected:opacity-100 dark:text-slate-500", children: [
    /* @__PURE__ */ jsx("span", { children }),
    /* @__PURE__ */ jsx("span", { className: "ml-6 hidden -translate-x-5 items-center self-center leading-none opacity-0 transition group-data-selected:translate-x-0 group-data-selected:opacity-100 lg:inline-flex", children: /* @__PURE__ */ jsx(ArrowIcon, { size: 76, direction: "right", className: "block" }) })
  ] });
}
function ContentPanel({
  children,
  active,
  imageBuilder
}) {
  return /* @__PURE__ */ jsx(TabPanel, { className: "col-start-1 row-start-1 block", children: /* @__PURE__ */ jsx(AnimatePresence, { children: active ? /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      motion.img,
      {
        initial: { x: -40, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: 40, opacity: 0 },
        transition: { damping: 0, duration: 0.25 },
        ...getImgProps(imageBuilder, {
          className: "mb-6 h-44 lg:mb-14",
          widths: [180, 360, 540],
          sizes: ["11rem"]
        })
      }
    ),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.25 },
        children
      }
    )
  ] }) : null }) });
}
function ProblemSolutionSection({
  blogPostCount,
  totalBlogReaders,
  totalBlogReads,
  currentBlogLeaderTeam
}) {
  const [activeTabIndex, setActiveTabIndex] = React.useState(0);
  return /* @__PURE__ */ jsxs(Tabs, { as: Grid, featured: true, onChange: (index) => setActiveTabIndex(index), children: [
    /* @__PURE__ */ jsx("div", { className: "col-span-full lg:col-span-5", children: /* @__PURE__ */ jsx(H2, { className: "mb-4 lg:mb-0", children: "Having a hard time keeping up with JavaScript?" }) }),
    /* @__PURE__ */ jsx("div", { className: "col-span-full lg:col-span-5 lg:col-start-7", children: /* @__PURE__ */ jsx(H2, { variant: "secondary", as: "p", children: `
            Well, you're in the right place. My website is your one stop shop
            for everything you need to build JavaScript apps.
          ` }) }),
    /* @__PURE__ */ jsx("hr", { className: "col-span-full mt-16 mb-10 border-gray-200 lg:mt-24 lg:mb-20 dark:border-gray-600" }),
    /* @__PURE__ */ jsx("div", { className: "order-1 col-span-full col-start-1 lg:order-3 lg:col-span-5 lg:mt-52 lg:pt-2", children: /* @__PURE__ */ jsxs(TabList, { className: "text-primary inline-flex flex-row space-x-8 bg-transparent text-xl leading-snug lg:flex-col lg:space-x-0 lg:text-7xl", children: [
      /* @__PURE__ */ jsx(Tab, { children: "blog" }),
      /* @__PURE__ */ jsx(Tab, { children: "courses" }),
      /* @__PURE__ */ jsx(Tab, { children: "podcasts" })
    ] }) }),
    /* @__PURE__ */ jsxs(TabPanels, { className: "order-4 col-span-full mt-16 grid lg:col-span-5 lg:col-start-7 lg:mt-0", children: [
      /* @__PURE__ */ jsxs(ContentPanel, { active: activeTabIndex === 0, imageBuilder: images.skis, children: [
        /* @__PURE__ */ jsx(H3, { children: "Educational blog" }),
        /* @__PURE__ */ jsxs(Paragraph, { className: "mt-8", children: [
          `My `,
          /* @__PURE__ */ jsx("strong", { children: blogPostCount }),
          ` blog posts (and counting) have been `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/teams#read-rankings", children: "read" }),
          ` ${totalBlogReads} times by ${totalBlogReaders} people. There you'll find blogs about `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/blog?q=javascript", children: "JavaScript" }),
          `, `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/blog?q=typescript", children: "TypeScript" }),
          `, `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/blog?q=react", children: "React" }),
          `, `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/blog?q=testing", children: "Testing" }),
          `, `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/blog?q=career", children: "your career" }),
          `, `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/blog", children: "and more" }),
          "."
        ] }),
        currentBlogLeaderTeam ? /* @__PURE__ */ jsxs(
          Paragraph,
          {
            prose: false,
            textColorClassName: teamTextColorClasses[currentBlogLeaderTeam],
            children: [
              `The `,
              /* @__PURE__ */ jsx(
                Link,
                {
                  to: "/teams",
                  className: `${teamTextColorClasses[currentBlogLeaderTeam]} underlined`,
                  children: /* @__PURE__ */ jsx("strong", { children: currentBlogLeaderTeam.toLowerCase() })
                }
              ),
              ` team is winning.`
            ]
          }
        ) : null,
        /* @__PURE__ */ jsx(ArrowLink, { to: "/blog", className: "mt-14", children: "Start reading the blog" })
      ] }),
      /* @__PURE__ */ jsxs(
        ContentPanel,
        {
          active: activeTabIndex === 1,
          imageBuilder: images.onewheel,
          children: [
            /* @__PURE__ */ jsx(H3, { children: "Courses" }),
            /* @__PURE__ */ jsxs(Paragraph, { className: "mt-8", children: [
              `
              I've been teaching people just like you how to build better
              software for over ${differenceInYears(
                Date.now(),
                new Date(2014, 0, 0)
              )}
              years. Tens of thousands of people have increased their confidence
              in shipping software with
            `,
              /* @__PURE__ */ jsx(
                "a",
                {
                  href: "https://testingjavascript.com",
                  className: "!text-yellow-500",
                  children: "TestingJavaScript.com"
                }
              ),
              `
              and even more have improved the performance and maintainability
              of their React applications from what they've learned from
            `,
              /* @__PURE__ */ jsx("a", { href: "https://epicreact.dev", className: "!text-blue-500", children: "EpicReact.dev" }),
              `. My latest efforts are pushing things to the whole stack with `,
              /* @__PURE__ */ jsx("a", { href: "https://www.epicstack.dev", className: "!text-red-500", children: "EpicWeb.dev" }),
              "."
            ] }),
            /* @__PURE__ */ jsx(ArrowLink, { to: "/courses", className: "mt-14", children: "Explore the courses" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(ContentPanel, { active: activeTabIndex === 2, imageBuilder: images.kayak, children: [
        /* @__PURE__ */ jsx(H3, { children: "Podcast" }),
        /* @__PURE__ */ jsxs(Paragraph, { className: "mt-8", children: [
          `
              I really enjoy chatting with people about software development and
              life as a software developer. So I have several podcasts for you
              to enjoy like
            `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/chats", children: "Chats with Abhi Dev" }),
          `, `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/calls", children: "Call Abhi Dev" }),
          `, and `,
          /* @__PURE__ */ jsx("a", { href: "https://epicreact.dev/podcast", children: "the EpicReact.dev podcast" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs(Paragraph, { children: [
          `
              I've also had the pleasure to be a guest on many other podcasts
              where I've been able to share my thoughts on webdev. You can find
              those on my
            `,
          /* @__PURE__ */ jsx(Link, { prefetch: "intent", to: "/appearances", children: "appearances" }),
          ` page.`
        ] }),
        /* @__PURE__ */ jsx(ArrowLink, { to: "/chats", className: "mt-14", children: "Start listening to chats with Kent" })
      ] })
    ] })
  ] });
}
export {
  AboutSection as A,
  DiscordSection as D,
  IntroductionSection as I,
  ProblemSolutionSection as P
};
//# sourceMappingURL=problem-solution-section-pmW6rhro.js.map
