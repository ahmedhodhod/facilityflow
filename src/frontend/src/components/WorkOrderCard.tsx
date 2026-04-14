import { useNavigate } from "@tanstack/react-router";
import { ChevronRight, Clock, MapPin } from "lucide-react";
import type { WorkOrder } from "../types";
import { Priority } from "../types";
import { PriorityBadge, PriorityBar } from "./PriorityBadge";
import { ServiceTypeBadge } from "./ServiceTypeBadge";
import { StatusBadge } from "./StatusBadge";

interface WorkOrderCardProps {
  workOrder: WorkOrder;
}

function formatDueDate(dueDate?: bigint): string | null {
  if (!dueDate) return null;
  const ms = Number(dueDate) / 1_000_000;
  const date = new Date(ms);
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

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
    minute: "2-digit",
  });
}

const priorityOrder: Record<Priority, number> = {
  [Priority.urgent]: 0,
  [Priority.high]: 1,
  [Priority.medium]: 2,
  [Priority.low]: 3,
};

export { priorityOrder };

export function WorkOrderCard({ workOrder }: WorkOrderCardProps) {
  const navigate = useNavigate();
  const dueStr = formatDueDate(workOrder.dueDate);
  const isOverdue =
    workOrder.dueDate && Number(workOrder.dueDate) / 1_000_000 < Date.now();

  return (
    <button
      type="button"
      className="w-full text-left card-elevated rounded-sm overflow-hidden flex transition-smooth hover:shadow-lg hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      onClick={() => navigate({ to: `/work-orders/${workOrder.id}` })}
      data-ocid="work-order-card"
      aria-label={`Work order: ${workOrder.title}`}
    >
      <PriorityBar priority={workOrder.priority} />
      <div className="flex-1 p-4 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="min-w-0 flex-1">
            <PriorityBadge priority={workOrder.priority} className="mb-1.5" />
            <h3 className="font-display font-semibold text-foreground text-base leading-tight truncate">
              {workOrder.title}
            </h3>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          <ServiceTypeBadge
            serviceType={workOrder.serviceType}
            category={workOrder.category}
          />
          <StatusBadge status={workOrder.status} />
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 field-text">
            <MapPin className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <span className="truncate text-muted-foreground">
              {workOrder.location}
            </span>
          </div>
          {dueStr && (
            <div
              className={`flex items-center gap-1.5 field-text font-medium ${
                isOverdue ? "text-destructive" : "text-accent-foreground"
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{dueStr}</span>
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
