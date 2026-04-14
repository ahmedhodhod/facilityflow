import { c as createLucideIcon, t as useRouterState, j as jsxRuntimeExports, v as Link } from "./index-DLRoGmhg.js";
import { C as ClipboardList } from "./clipboard-list-Cld_YgDz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const navItems = [
  {
    to: "/home",
    icon: House,
    label: "Home",
    ocid: "nav-home"
  },
  {
    to: "/work-orders",
    icon: ClipboardList,
    label: "Orders",
    ocid: "nav-work-orders"
  },
  {
    to: "/assets",
    icon: Database,
    label: "Assets",
    ocid: "nav-assets"
  },
  {
    to: "/messages",
    icon: MessageSquare,
    label: "Messages",
    ocid: "nav-messages"
  },
  {
    to: "/profile",
    icon: User,
    label: "Profile",
    ocid: "nav-profile"
  }
];
function BottomNav() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "nav",
    {
      className: "fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-area-inset-bottom",
      "aria-label": "Main navigation",
      "data-ocid": "bottom-nav",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-stretch h-[56px] max-w-screen-sm mx-auto", children: navItems.map(({ to, icon: Icon, label, ocid }) => {
        const isActive = currentPath === to || currentPath.startsWith(`${to}/`);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to,
            className: `flex-1 flex flex-col items-center justify-center gap-0.5 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset min-h-[56px] ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"}`,
            "data-ocid": ocid,
            "aria-current": isActive ? "page" : void 0,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5", strokeWidth: isActive ? 2.5 : 1.75 }),
                isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-display font-semibold tracking-wide leading-tight", children: label })
            ]
          },
          to
        );
      }) })
    }
  );
}
function Layout({
  children,
  title,
  subtitle,
  headerRight,
  hideNav = false,
  noPadding = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col", children: [
    (title || subtitle || headerRight) && /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-card border-b border-border sticky top-0 z-40 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 h-14 max-w-screen-sm mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        title && /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-base leading-tight truncate", children: title }),
        subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label leading-tight truncate", children: subtitle })
      ] }),
      headerRight && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 flex items-center gap-2", children: headerRight })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "main",
      {
        className: `flex-1 max-w-screen-sm mx-auto w-full ${!hideNav ? "pb-[72px]" : ""} ${noPadding ? "" : "px-4 py-4"}`,
        children
      }
    ),
    !hideNav && /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "text-center py-3 text-xs text-muted-foreground bg-muted/40 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ". Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : ""
          )}`,
          className: "underline hover:text-foreground transition-colors",
          target: "_blank",
          rel: "noopener noreferrer",
          children: "caffeine.ai"
        }
      )
    ] }) })
  ] });
}
export {
  Layout as L,
  MessageSquare as M,
  User as U
};
