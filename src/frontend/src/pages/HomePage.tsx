import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  ClipboardList,
  RefreshCw,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { EmptyState, LoadingState } from "../components/EmptyState";
import { WorkOrderCard } from "../components/WorkOrderCard";
import { useWorkOrders } from "../hooks/useWorkOrders";
import { Priority, WorkOrderStatus } from "../types";
import type { WorkOrder } from "../types";

// ─── helpers ────────────────────────────────────────────────────────────────

function tsToMs(ts: bigint): number {
  return Number(ts) / 1_000_000;
}

function isToday(ts: bigint): boolean {
  const d = new Date(tsToMs(ts));
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

function isOverdue(wo: WorkOrder): boolean {
  if (!wo.dueDate) return false;
  const completed =
    wo.status === WorkOrderStatus.completed ||
    wo.status === WorkOrderStatus.cancelled;
  return !completed && tsToMs(wo.dueDate) < Date.now();
}

function isActive(wo: WorkOrder): boolean {
  return (
    wo.status !== WorkOrderStatus.completed &&
    wo.status !== WorkOrderStatus.cancelled
  );
}

function isHighPriority(wo: WorkOrder): boolean {
  return (
    (wo.priority === Priority.urgent || wo.priority === Priority.high) &&
    (wo.status === WorkOrderStatus.pending ||
      wo.status === WorkOrderStatus.inProgress)
  );
}

function formatSyncTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ─── stat card ──────────────────────────────────────────────────────────────

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  accent?: "default" | "destructive" | "warning";
  "data-ocid"?: string;
}

function StatCard({
  icon,
  label,
  value,
  accent = "default",
  ...rest
}: StatCardProps) {
  const accentClasses = {
    default: "bg-primary/10 text-primary",
    destructive: "bg-destructive/10 text-destructive",
    warning: "bg-accent/15 text-accent-foreground",
  };
  return (
    <div
      className="card-elevated rounded-sm p-4 flex flex-col gap-3 flex-1 min-w-0"
      {...rest}
    >
      <div
        className={`w-10 h-10 rounded-sm flex items-center justify-center ${accentClasses[accent]}`}
      >
        {icon}
      </div>
      <div>
        <p className="font-display font-bold text-2xl text-foreground leading-none">
          {value}
        </p>
        <p className="field-label mt-1">{label}</p>
      </div>
    </div>
  );
}

// ─── section header ─────────────────────────────────────────────────────────

function SectionHeader({ title, count }: { title: string; count: number }) {
  return (
    <div className="flex items-center gap-2 px-4 mb-2">
      <h2 className="font-display font-bold text-foreground text-base tracking-tight">
        {title}
      </h2>
      {count > 0 && (
        <span className="status-badge bg-muted text-muted-foreground text-xs">
          {count}
        </span>
      )}
    </div>
  );
}

// ─── quick action card ───────────────────────────────────────────────────────

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  onClick: () => void;
  "data-ocid": string;
}

function QuickAction({
  icon,
  label,
  sublabel,
  onClick,
  ...rest
}: QuickActionProps) {
  return (
    <button
      type="button"
      className="card-elevated rounded-sm p-4 flex items-center gap-4 w-full text-left transition-smooth hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[72px]"
      onClick={onClick}
      {...rest}
    >
      <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="font-display font-semibold text-foreground text-base leading-snug">
          {label}
        </p>
        <p className="field-text text-muted-foreground text-sm truncate">
          {sublabel}
        </p>
      </div>
    </button>
  );
}

// ─── main page ───────────────────────────────────────────────────────────────

export function HomePage() {
  const navigate = useNavigate();
  const {
    data: allOrders = [],
    isLoading,
    refetch,
    dataUpdatedAt,
  } = useWorkOrders();
  const [syncing, setSyncing] = useState(false);

  const lastSyncTime = dataUpdatedAt
    ? formatSyncTime(new Date(dataUpdatedAt))
    : null;

  async function handleRefresh() {
    setSyncing(true);
    await refetch();
    setSyncing(false);
  }

  // ── derived lists ─────────────────────────────────────────────────────────
  const todayOrders = allOrders.filter(
    (wo) => wo.dueDate && isToday(wo.dueDate),
  );
  const overdueOrders = allOrders.filter(isOverdue);
  const highPriorityOrders = allOrders.filter(isHighPriority);
  const activeCount = allOrders.filter(isActive).length;
  const overdueCount = overdueOrders.length;
  const urgentCount = allOrders.filter(
    (wo) => wo.priority === Priority.urgent && isActive(wo),
  ).length;

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingState message="Loading dashboard…" />
      </div>
    );
  }

  return (
    <div className="pb-24 bg-background">
      {/* ── header ───────────────────────────────────────────────────────── */}
      <div className="bg-card border-b border-border px-4 pt-5 pb-4 sticky top-0 z-20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-xl text-foreground">
              Dashboard
            </h1>
            <p className="field-text text-muted-foreground text-sm mt-0.5">
              Today's field overview
            </p>
          </div>
          <div className="flex items-center gap-3">
            {lastSyncTime && (
              <span className="field-label hidden sm:block">
                Synced {lastSyncTime}
              </span>
            )}
            <button
              type="button"
              className="w-10 h-10 rounded-sm bg-muted flex items-center justify-center transition-smooth hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={handleRefresh}
              aria-label="Refresh dashboard"
              data-ocid="refresh-btn"
              disabled={syncing}
            >
              <RefreshCw
                className={`w-5 h-5 text-muted-foreground ${syncing ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        {lastSyncTime && (
          <p className="field-label mt-2 sm:hidden">Synced {lastSyncTime}</p>
        )}
      </div>

      {/* ── summary stats ─────────────────────────────────────────────────── */}
      <section
        className="px-4 pt-5 pb-2"
        aria-label="Summary stats"
        data-ocid="stats-row"
      >
        <div className="flex gap-3">
          <StatCard
            icon={<ClipboardList className="w-5 h-5" />}
            label="Active"
            value={activeCount}
            data-ocid="stat-active"
          />
          <StatCard
            icon={<AlertTriangle className="w-5 h-5" />}
            label="Overdue"
            value={overdueCount}
            accent="destructive"
            data-ocid="stat-overdue"
          />
          <StatCard
            icon={<Zap className="w-5 h-5" />}
            label="Urgent"
            value={urgentCount}
            accent="warning"
            data-ocid="stat-urgent"
          />
        </div>
      </section>

      {/* ── overdue tasks ──────────────────────────────────────────────────── */}
      {overdueOrders.length > 0 && (
        <section
          className="mt-5"
          aria-label="Overdue tasks"
          data-ocid="overdue-section"
        >
          <SectionHeader title="Overdue" count={overdueOrders.length} />
          <div className="px-4 space-y-3">
            {overdueOrders.map((wo) => (
              <WorkOrderCard key={wo.id.toString()} workOrder={wo} />
            ))}
          </div>
        </section>
      )}

      {/* ── today's work orders ────────────────────────────────────────────── */}
      <section
        className="mt-5"
        aria-label="Today's work orders"
        data-ocid="today-section"
      >
        <SectionHeader title="Due Today" count={todayOrders.length} />
        <div className="px-4 space-y-3">
          {todayOrders.length === 0 ? (
            <EmptyState
              icon={CheckCircle2}
              title="All clear for today"
              description="No work orders are due today. Check the Work Orders list for upcoming tasks."
              action={{
                label: "View All Work Orders",
                onClick: () => navigate({ to: "/work-orders" }),
              }}
            />
          ) : (
            todayOrders.map((wo) => (
              <WorkOrderCard key={wo.id.toString()} workOrder={wo} />
            ))
          )}
        </div>
      </section>

      {/* ── high priority ──────────────────────────────────────────────────── */}
      {highPriorityOrders.length > 0 && (
        <section
          className="mt-5"
          aria-label="High priority items"
          data-ocid="priority-section"
        >
          <SectionHeader
            title="High Priority"
            count={highPriorityOrders.length}
          />
          <div className="px-4 space-y-3">
            {highPriorityOrders.map((wo) => (
              <WorkOrderCard key={wo.id.toString()} workOrder={wo} />
            ))}
          </div>
        </section>
      )}

      {/* ── quick actions ──────────────────────────────────────────────────── */}
      <section
        className="mt-6 px-4"
        aria-label="Quick actions"
        data-ocid="quick-actions"
      >
        <p className="field-label mb-3">Quick Access</p>
        <div className="flex flex-col gap-3">
          <QuickAction
            icon={<ClipboardList className="w-6 h-6 text-primary" />}
            label="Work Orders"
            sublabel={`${activeCount} active task${activeCount !== 1 ? "s" : ""}`}
            onClick={() => navigate({ to: "/work-orders" })}
            data-ocid="quick-action-work-orders"
          />
          <QuickAction
            icon={<Boxes className="w-6 h-6 text-primary" />}
            label="Assets"
            sublabel="Browse facility equipment"
            onClick={() => navigate({ to: "/assets" })}
            data-ocid="quick-action-assets"
          />
        </div>
      </section>

      {/* ── no work orders at all ──────────────────────────────────────────── */}
      {allOrders.length === 0 && (
        <section className="mt-6 px-4" data-ocid="no-orders-state">
          <EmptyState
            icon={ClipboardList}
            title="No work orders assigned"
            description="You have no work orders yet. New assignments will appear here once created by your supervisor."
            action={{
              label: "Go to Work Orders",
              onClick: () => navigate({ to: "/work-orders" }),
            }}
          />
        </section>
      )}
    </div>
  );
}
