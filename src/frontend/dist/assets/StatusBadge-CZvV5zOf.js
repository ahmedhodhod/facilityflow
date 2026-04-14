import { j as jsxRuntimeExports, P as Priority, W as WorkOrderStatus } from "./index-DLRoGmhg.js";
const priorityConfig = {
  [Priority.urgent]: {
    label: "CRITICAL",
    barClass: "bg-destructive",
    badgeClass: "bg-destructive/20 border-destructive/40",
    textClass: "text-destructive"
  },
  [Priority.high]: {
    label: "HIGH",
    barClass: "bg-[oklch(0.65_0.22_40)]",
    badgeClass: "bg-accent/20 border-accent/40",
    textClass: "text-accent-foreground"
  },
  [Priority.medium]: {
    label: "MEDIUM",
    barClass: "bg-[oklch(0.65_0.22_80)]",
    badgeClass: "bg-[oklch(0.65_0.22_80)]/15 border-[oklch(0.65_0.22_80)]/30",
    textClass: "text-[oklch(0.65_0.22_80)]"
  },
  [Priority.low]: {
    label: "LOW",
    barClass: "bg-muted-foreground",
    badgeClass: "bg-muted border-border",
    textClass: "text-muted-foreground"
  }
};
function PriorityBar({ priority }) {
  const cfg = priorityConfig[priority];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `priority-bar rounded-full ${cfg.barClass}`,
      "aria-label": `Priority: ${cfg.label}`
    }
  );
}
function PriorityBadge({
  priority,
  className = "",
  showBar = false
}) {
  const cfg = priorityConfig[priority];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `status-badge border ${cfg.badgeClass} ${cfg.textClass} inline-flex items-center gap-1.5 ${className}`,
      "data-ocid": "priority-badge",
      children: [
        showBar && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `inline-block w-1.5 h-1.5 rounded-full ${cfg.barClass}`
          }
        ),
        cfg.label
      ]
    }
  );
}
const statusConfig = {
  [WorkOrderStatus.pending]: {
    label: "PENDING",
    badgeClass: "bg-muted border-border",
    textClass: "text-muted-foreground",
    dotClass: "bg-muted-foreground"
  },
  [WorkOrderStatus.inProgress]: {
    label: "IN PROGRESS",
    badgeClass: "bg-primary/15 border-primary/30",
    textClass: "text-primary",
    dotClass: "bg-primary"
  },
  [WorkOrderStatus.completed]: {
    label: "COMPLETED",
    badgeClass: "bg-[oklch(0.45_0.16_145)]/15 border-[oklch(0.45_0.16_145)]/30",
    textClass: "text-[oklch(0.55_0.18_145)]",
    dotClass: "bg-[oklch(0.55_0.18_145)]"
  },
  [WorkOrderStatus.cancelled]: {
    label: "CANCELLED",
    badgeClass: "bg-destructive/10 border-destructive/20",
    textClass: "text-destructive",
    dotClass: "bg-destructive"
  }
};
function StatusBadge({ status, className = "" }) {
  const cfg = statusConfig[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `status-badge border ${cfg.badgeClass} ${cfg.textClass} inline-flex items-center gap-1.5 ${className}`,
      "data-ocid": "status-badge",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `inline-block w-1.5 h-1.5 rounded-full ${cfg.dotClass} ${status === WorkOrderStatus.inProgress ? "animate-pulse" : ""}`
          }
        ),
        cfg.label
      ]
    }
  );
}
export {
  PriorityBar as P,
  StatusBadge as S,
  PriorityBadge as a
};
