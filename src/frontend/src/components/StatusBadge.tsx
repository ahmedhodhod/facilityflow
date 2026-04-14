import { WorkOrderStatus } from "../types";

interface StatusBadgeProps {
  status: WorkOrderStatus;
  className?: string;
}

const statusConfig: Record<
  WorkOrderStatus,
  { label: string; badgeClass: string; textClass: string; dotClass: string }
> = {
  [WorkOrderStatus.pending]: {
    label: "PENDING",
    badgeClass: "bg-muted border-border",
    textClass: "text-muted-foreground",
    dotClass: "bg-muted-foreground",
  },
  [WorkOrderStatus.inProgress]: {
    label: "IN PROGRESS",
    badgeClass: "bg-primary/15 border-primary/30",
    textClass: "text-primary",
    dotClass: "bg-primary",
  },
  [WorkOrderStatus.completed]: {
    label: "COMPLETED",
    badgeClass: "bg-[oklch(0.45_0.16_145)]/15 border-[oklch(0.45_0.16_145)]/30",
    textClass: "text-[oklch(0.55_0.18_145)]",
    dotClass: "bg-[oklch(0.55_0.18_145)]",
  },
  [WorkOrderStatus.cancelled]: {
    label: "CANCELLED",
    badgeClass: "bg-destructive/10 border-destructive/20",
    textClass: "text-destructive",
    dotClass: "bg-destructive",
  },
};

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const cfg = statusConfig[status];
  return (
    <span
      className={`status-badge border ${cfg.badgeClass} ${cfg.textClass} inline-flex items-center gap-1.5 ${className}`}
      data-ocid="status-badge"
    >
      <span
        className={`inline-block w-1.5 h-1.5 rounded-full ${cfg.dotClass} ${
          status === WorkOrderStatus.inProgress ? "animate-pulse" : ""
        }`}
      />
      {cfg.label}
    </span>
  );
}
