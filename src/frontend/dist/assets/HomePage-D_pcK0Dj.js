import { c as createLucideIcon, u as useNavigate, r as reactExports, P as Priority, j as jsxRuntimeExports, L as LoadingState, Z as Zap, E as EmptyState, W as WorkOrderStatus } from "./index-DLRoGmhg.js";
import { W as WorkOrderCard } from "./WorkOrderCard-DSicV-8k.js";
import { u as useWorkOrders } from "./useWorkOrders-CcoKnW9u.js";
import { R as RefreshCw } from "./refresh-cw-bMKACbmd.js";
import { C as ClipboardList } from "./clipboard-list-Cld_YgDz.js";
import { C as CircleCheck } from "./circle-check-CWnR_FLT.js";
import "./StatusBadge-CZvV5zOf.js";
import "./ServiceTypeBadge-DuFsJVbj.js";
import "./map-pin-BwWkyvGJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
      key: "lc1i9w"
    }
  ],
  ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
  ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
  ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
  [
    "path",
    {
      d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
      key: "8zsnat"
    }
  ],
  ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
  ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
  ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
  [
    "path",
    {
      d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
      key: "1xygjf"
    }
  ],
  ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
  ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
  ["path", { d: "M12 13.5V8", key: "1io7kd" }]
];
const Boxes = createLucideIcon("boxes", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function tsToMs(ts) {
  return Number(ts) / 1e6;
}
function isToday(ts) {
  const d = new Date(tsToMs(ts));
  const now = /* @__PURE__ */ new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
}
function isOverdue(wo) {
  if (!wo.dueDate) return false;
  const completed = wo.status === WorkOrderStatus.completed || wo.status === WorkOrderStatus.cancelled;
  return !completed && tsToMs(wo.dueDate) < Date.now();
}
function isActive(wo) {
  return wo.status !== WorkOrderStatus.completed && wo.status !== WorkOrderStatus.cancelled;
}
function isHighPriority(wo) {
  return (wo.priority === Priority.urgent || wo.priority === Priority.high) && (wo.status === WorkOrderStatus.pending || wo.status === WorkOrderStatus.inProgress);
}
function formatSyncTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function StatCard({
  icon,
  label,
  value,
  accent = "default",
  ...rest
}) {
  const accentClasses = {
    default: "bg-primary/10 text-primary",
    destructive: "bg-destructive/10 text-destructive",
    warning: "bg-accent/15 text-accent-foreground"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-elevated rounded-sm p-4 flex flex-col gap-3 flex-1 min-w-0",
      ...rest,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-10 h-10 rounded-sm flex items-center justify-center ${accentClasses[accent]}`,
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground leading-none", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label mt-1", children: label })
        ] })
      ]
    }
  );
}
function SectionHeader({ title, count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 mb-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-base tracking-tight", children: title }),
    count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-badge bg-muted text-muted-foreground text-xs", children: count })
  ] });
}
function QuickAction({
  icon,
  label,
  sublabel,
  onClick,
  ...rest
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "card-elevated rounded-sm p-4 flex items-center gap-4 w-full text-left transition-smooth hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[72px]",
      onClick,
      ...rest,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-base leading-snug", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-muted-foreground text-sm truncate", children: sublabel })
        ] })
      ]
    }
  );
}
function HomePage() {
  const navigate = useNavigate();
  const {
    data: allOrders = [],
    isLoading,
    refetch,
    dataUpdatedAt
  } = useWorkOrders();
  const [syncing, setSyncing] = reactExports.useState(false);
  const lastSyncTime = dataUpdatedAt ? formatSyncTime(new Date(dataUpdatedAt)) : null;
  async function handleRefresh() {
    setSyncing(true);
    await refetch();
    setSyncing(false);
  }
  const todayOrders = allOrders.filter(
    (wo) => wo.dueDate && isToday(wo.dueDate)
  );
  const overdueOrders = allOrders.filter(isOverdue);
  const highPriorityOrders = allOrders.filter(isHighPriority);
  const activeCount = allOrders.filter(isActive).length;
  const overdueCount = overdueOrders.length;
  const urgentCount = allOrders.filter(
    (wo) => wo.priority === Priority.urgent && isActive(wo)
  ).length;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[60vh] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { message: "Loading dashboard…" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-24 bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-4 pt-5 pb-4 sticky top-0 z-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-muted-foreground text-sm mt-0.5", children: "Today's field overview" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          lastSyncTime && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "field-label hidden sm:block", children: [
            "Synced ",
            lastSyncTime
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "w-10 h-10 rounded-sm bg-muted flex items-center justify-center transition-smooth hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              onClick: handleRefresh,
              "aria-label": "Refresh dashboard",
              "data-ocid": "refresh-btn",
              disabled: syncing,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                RefreshCw,
                {
                  className: `w-5 h-5 text-muted-foreground ${syncing ? "animate-spin" : ""}`
                }
              )
            }
          )
        ] })
      ] }),
      lastSyncTime && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "field-label mt-2 sm:hidden", children: [
        "Synced ",
        lastSyncTime
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "px-4 pt-5 pb-2",
        "aria-label": "Summary stats",
        "data-ocid": "stats-row",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-5 h-5" }),
              label: "Active",
              value: activeCount,
              "data-ocid": "stat-active"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5" }),
              label: "Overdue",
              value: overdueCount,
              accent: "destructive",
              "data-ocid": "stat-overdue"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5" }),
              label: "Urgent",
              value: urgentCount,
              accent: "warning",
              "data-ocid": "stat-urgent"
            }
          )
        ] })
      }
    ),
    overdueOrders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "mt-5",
        "aria-label": "Overdue tasks",
        "data-ocid": "overdue-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Overdue", count: overdueOrders.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 space-y-3", children: overdueOrders.map((wo) => /* @__PURE__ */ jsxRuntimeExports.jsx(WorkOrderCard, { workOrder: wo }, wo.id.toString())) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "mt-5",
        "aria-label": "Today's work orders",
        "data-ocid": "today-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Due Today", count: todayOrders.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 space-y-3", children: todayOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: CircleCheck,
              title: "All clear for today",
              description: "No work orders are due today. Check the Work Orders list for upcoming tasks.",
              action: {
                label: "View All Work Orders",
                onClick: () => navigate({ to: "/work-orders" })
              }
            }
          ) : todayOrders.map((wo) => /* @__PURE__ */ jsxRuntimeExports.jsx(WorkOrderCard, { workOrder: wo }, wo.id.toString())) })
        ]
      }
    ),
    highPriorityOrders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "mt-5",
        "aria-label": "High priority items",
        "data-ocid": "priority-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "High Priority",
              count: highPriorityOrders.length
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 space-y-3", children: highPriorityOrders.map((wo) => /* @__PURE__ */ jsxRuntimeExports.jsx(WorkOrderCard, { workOrder: wo }, wo.id.toString())) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "mt-6 px-4",
        "aria-label": "Quick actions",
        "data-ocid": "quick-actions",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label mb-3", children: "Quick Access" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickAction,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-6 h-6 text-primary" }),
                label: "Work Orders",
                sublabel: `${activeCount} active task${activeCount !== 1 ? "s" : ""}`,
                onClick: () => navigate({ to: "/work-orders" }),
                "data-ocid": "quick-action-work-orders"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickAction,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Boxes, { className: "w-6 h-6 text-primary" }),
                label: "Assets",
                sublabel: "Browse facility equipment",
                onClick: () => navigate({ to: "/assets" }),
                "data-ocid": "quick-action-assets"
              }
            )
          ] })
        ]
      }
    ),
    allOrders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mt-6 px-4", "data-ocid": "no-orders-state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: ClipboardList,
        title: "No work orders assigned",
        description: "You have no work orders yet. New assignments will appear here once created by your supervisor.",
        action: {
          label: "Go to Work Orders",
          onClick: () => navigate({ to: "/work-orders" })
        }
      }
    ) })
  ] });
}
export {
  HomePage
};
