import { Priority } from "../types";

interface PriorityBadgeProps {
  priority: Priority;
  className?: string;
  showBar?: boolean;
}

const priorityConfig: Record<
  Priority,
  { label: string; barClass: string; badgeClass: string; textClass: string }
> = {
  [Priority.urgent]: {
    label: "CRITICAL",
    barClass: "bg-destructive",
    badgeClass: "bg-destructive/20 border-destructive/40",
    textClass: "text-destructive",
  },
  [Priority.high]: {
    label: "HIGH",
    barClass: "bg-[oklch(0.65_0.22_40)]",
    badgeClass: "bg-accent/20 border-accent/40",
    textClass: "text-accent-foreground",
  },
  [Priority.medium]: {
    label: "MEDIUM",
    barClass: "bg-[oklch(0.65_0.22_80)]",
    badgeClass: "bg-[oklch(0.65_0.22_80)]/15 border-[oklch(0.65_0.22_80)]/30",
    textClass: "text-[oklch(0.65_0.22_80)]",
  },
  [Priority.low]: {
    label: "LOW",
    barClass: "bg-muted-foreground",
    badgeClass: "bg-muted border-border",
    textClass: "text-muted-foreground",
  },
};

export function PriorityBar({ priority }: { priority: Priority }) {
  const cfg = priorityConfig[priority];
  return (
    <div
      className={`priority-bar rounded-full ${cfg.barClass}`}
      aria-label={`Priority: ${cfg.label}`}
    />
  );
}

export function PriorityBadge({
  priority,
  className = "",
  showBar = false,
}: PriorityBadgeProps) {
  const cfg = priorityConfig[priority];
  return (
    <span
      className={`status-badge border ${cfg.badgeClass} ${cfg.textClass} inline-flex items-center gap-1.5 ${className}`}
      data-ocid="priority-badge"
    >
      {showBar && (
        <span
          className={`inline-block w-1.5 h-1.5 rounded-full ${cfg.barClass}`}
        />
      )}
      {cfg.label}
    </span>
  );
}
