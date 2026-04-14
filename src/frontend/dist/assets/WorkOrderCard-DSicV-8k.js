import { c as createLucideIcon, u as useNavigate, j as jsxRuntimeExports, P as Priority } from "./index-DLRoGmhg.js";
import { P as PriorityBar, a as PriorityBadge, S as StatusBadge } from "./StatusBadge-CZvV5zOf.js";
import { S as ServiceTypeBadge } from "./ServiceTypeBadge-DuFsJVbj.js";
import { M as MapPin, C as Clock } from "./map-pin-BwWkyvGJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
function formatDueDate(dueDate) {
  if (!dueDate) return null;
  const ms = Number(dueDate) / 1e6;
  const date = new Date(ms);
  const now = /* @__PURE__ */ new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffHrs = Math.floor(diffMs / (1e3 * 60 * 60));
  const diffMins = Math.floor(diffMs % (1e3 * 60 * 60) / (1e3 * 60));
  if (diffMs < 0) {
    return `OVERDUE ${Math.abs(diffHrs)}h ago`;
  }
  if (diffHrs < 2) {
    return `TODAY by ${date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} (${diffHrs}h ${diffMins}m remaining)`;
  }
  if (diffHrs < 24) {
    return `TODAY by ${date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  }
  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
const priorityOrder = {
  [Priority.urgent]: 0,
  [Priority.high]: 1,
  [Priority.medium]: 2,
  [Priority.low]: 3
};
function WorkOrderCard({ workOrder }) {
  const navigate = useNavigate();
  const dueStr = formatDueDate(workOrder.dueDate);
  const isOverdue = workOrder.dueDate && Number(workOrder.dueDate) / 1e6 < Date.now();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "w-full text-left card-elevated rounded-sm overflow-hidden flex transition-smooth hover:shadow-lg hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      onClick: () => navigate({ to: `/work-orders/${workOrder.id}` }),
      "data-ocid": "work-order-card",
      "aria-label": `Work order: ${workOrder.title}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PriorityBar, { priority: workOrder.priority }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-4 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PriorityBadge, { priority: workOrder.priority, className: "mb-1.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-tight truncate", children: workOrder.title })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground shrink-0 mt-1" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ServiceTypeBadge,
              {
                serviceType: workOrder.serviceType,
                category: workOrder.category
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: workOrder.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 field-text", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-muted-foreground", children: workOrder.location })
            ] }),
            dueStr && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-1.5 field-text font-medium ${isOverdue ? "text-destructive" : "text-accent-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: dueStr })
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  WorkOrderCard as W,
  priorityOrder as p
};
