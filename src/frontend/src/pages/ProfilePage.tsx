import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  ClipboardList,
  Info,
  LogOut,
  Pencil,
  Shield,
  User,
  X,
} from "lucide-react";
import { useState } from "react";

import { LoadingState } from "../components/EmptyState";
import { Layout } from "../components/Layout";
import {
  useCallerProfile,
  useIsAdmin,
  useSaveCallerProfile,
} from "../hooks/useProfile";
import { useWorkOrders } from "../hooks/useWorkOrders";
import { UserRole, WorkOrderStatus } from "../types";

// ─── Constants ───────────────────────────────────────────────────────────────

const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.admin]: "Admin",
  [UserRole.supervisor]: "Supervisor",
  [UserRole.technician]: "Technician",
  [UserRole.requester]: "Requester",
};

const ROLE_COLORS: Record<UserRole, string> = {
  [UserRole.admin]: "bg-destructive/15 text-destructive border-destructive/30",
  [UserRole.supervisor]: "bg-primary/15 text-primary border-primary/30",
  [UserRole.technician]: "bg-secondary/15 text-secondary border-secondary/30",
  [UserRole.requester]: "bg-accent/15 text-accent-foreground border-accent/30",
};

const STATUS_META: Record<
  WorkOrderStatus,
  { label: string; colorClass: string }
> = {
  [WorkOrderStatus.inProgress]: {
    label: "In Progress",
    colorClass: "bg-primary/15 text-primary",
  },
  [WorkOrderStatus.pending]: {
    label: "Pending",
    colorClass: "bg-accent/15 text-accent-foreground",
  },
  [WorkOrderStatus.completed]: {
    label: "Completed",
    colorClass: "bg-secondary/15 text-secondary",
  },
  [WorkOrderStatus.cancelled]: {
    label: "Cancelled",
    colorClass: "bg-muted text-muted-foreground",
  },
};

const ROLE_OPTIONS: UserRole[] = [
  UserRole.technician,
  UserRole.supervisor,
  UserRole.requester,
  UserRole.admin,
];

const STATUS_ORDER: WorkOrderStatus[] = [
  WorkOrderStatus.inProgress,
  WorkOrderStatus.pending,
  WorkOrderStatus.completed,
  WorkOrderStatus.cancelled,
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function truncatePrincipal(p: string): string {
  if (p.length <= 24) return p;
  return `${p.slice(0, 12)}…${p.slice(-8)}`;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface EditFormProps {
  currentName: string;
  currentRole: UserRole;
  isAdminUser: boolean;
  isPending: boolean;
  onSave: (name: string, role: UserRole) => void;
  onCancel: () => void;
}

function EditProfileForm({
  currentName,
  currentRole,
  isAdminUser,
  isPending,
  onSave,
  onCancel,
}: EditFormProps) {
  const [name, setName] = useState(currentName);
  const [role, setRole] = useState<UserRole>(currentRole);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) onSave(name.trim(), role);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card-elevated rounded-sm overflow-hidden"
      data-ocid="profile-edit-form"
    >
      {/* Form header */}
      <div className="px-4 py-3 flex items-center gap-2 border-b border-border bg-muted/30">
        <Pencil className="w-4 h-4 text-primary" />
        <span className="font-display font-semibold text-foreground text-sm">
          Edit Profile
        </span>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel editing"
          className="ml-auto p-1 rounded-sm hover:bg-muted transition-smooth text-muted-foreground"
          data-ocid="edit-cancel-btn"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="edit-name" className="field-label">
            Display Name
          </Label>
          <Input
            id="edit-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            minLength={2}
            required
            placeholder="Your full name"
            className="touch-lg bg-input border-border text-foreground placeholder:text-muted-foreground"
            data-ocid="edit-name-input"
          />
        </div>

        {isAdminUser && (
          <div className="space-y-1.5">
            <Label htmlFor="edit-role" className="field-label">
              Role
            </Label>
            <select
              id="edit-role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full bg-input border border-border rounded-sm px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-ring touch-lg"
              data-ocid="edit-role-select"
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {ROLE_LABELS[r]}
                </option>
              ))}
            </select>
          </div>
        )}

        <Button
          type="submit"
          disabled={isPending || !name.trim()}
          className="w-full btn-primary-field rounded-sm"
          data-ocid="edit-save-btn"
        >
          {isPending ? "Saving…" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}

interface WorkOrderStatsProps {
  assignedIds: bigint[];
  allOrders: { id: bigint; status: WorkOrderStatus }[];
}

function WorkOrderStats({ assignedIds, allOrders }: WorkOrderStatsProps) {
  const assignedSet = new Set(assignedIds.map(String));
  const myOrders = allOrders.filter((wo) => assignedSet.has(String(wo.id)));

  const counts = myOrders.reduce(
    (acc, wo) => {
      acc[wo.status] = (acc[wo.status] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const hasAny = STATUS_ORDER.some((s) => (counts[s] ?? 0) > 0);

  return (
    <section
      className="card-elevated rounded-sm overflow-hidden"
      data-ocid="profile-workorders"
    >
      {/* Section header */}
      <div className="px-4 py-3 flex items-center gap-2 border-b border-border bg-muted/30">
        <ClipboardList className="w-4 h-4 text-primary" />
        <span className="font-display font-semibold text-foreground text-sm">
          My Work Orders
        </span>
        <span
          className="ml-auto font-mono text-xs font-semibold bg-primary/15 text-primary px-2 py-0.5 rounded-sm"
          data-ocid="workorder-count"
        >
          {myOrders.length}
        </span>
      </div>

      {!hasAny ? (
        <div className="px-4 py-8 text-center">
          <CheckCircle2 className="w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-40" />
          <p className="field-text text-muted-foreground">
            No work orders assigned yet
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {STATUS_ORDER.map((status) => {
            const count = counts[status] ?? 0;
            if (count === 0) return null;
            const meta = STATUS_META[status];
            return (
              <div
                key={status}
                className="px-4 py-3 flex items-center gap-3"
                data-ocid={`wo-status-${status}`}
              >
                <span className={`status-badge ${meta.colorClass}`}>
                  {meta.label}
                </span>
                <span className="font-mono text-sm font-semibold text-foreground ml-auto">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function ProfilePage() {
  const { identity, clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: profile, isLoading: profileLoading } = useCallerProfile();
  const { data: allOrders = [] } = useWorkOrders();
  const { data: isAdmin = false } = useIsAdmin();
  const saveProfile = useSaveCallerProfile();
  const [editing, setEditing] = useState(false);

  const principalStr = identity?.getPrincipal().toText() ?? "";

  const handleSave = (name: string, role: UserRole) => {
    if (!identity || !profile) return;
    saveProfile.mutate(
      {
        id: identity.getPrincipal(),
        name,
        role,
        assignedWorkOrderIds: profile.assignedWorkOrderIds,
      },
      { onSuccess: () => setEditing(false) },
    );
  };

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  return (
    <Layout title="Profile" subtitle="Account & Settings">
      {profileLoading ? (
        <div className="pt-2">
          <LoadingState message="Loading profile…" />
        </div>
      ) : (
        <div className="space-y-4 pb-6">
          {/* Identity card */}
          {profile ? (
            <div
              className="card-elevated rounded-sm overflow-hidden"
              data-ocid="profile-identity-card"
            >
              {/* Top row: avatar + name + edit */}
              <div className="px-4 pt-5 pb-3 flex items-start gap-3">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center shrink-0">
                  <span className="font-display font-bold text-primary text-2xl select-none">
                    {profile.name.charAt(0).toUpperCase()}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 pt-0.5">
                  <p
                    className="font-display font-bold text-foreground text-lg truncate"
                    data-ocid="profile-name"
                  >
                    {profile.name}
                  </p>
                  <span
                    className={`status-badge mt-1.5 border ${ROLE_COLORS[profile.role]}`}
                    data-ocid="profile-role-badge"
                  >
                    <Shield className="w-3 h-3 inline mr-1 align-middle" />
                    {ROLE_LABELS[profile.role]}
                  </span>
                </div>

                {/* Edit toggle */}
                {!editing && (
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    aria-label="Edit profile"
                    className="p-2 rounded-sm hover:bg-muted transition-smooth text-muted-foreground mt-1"
                    data-ocid="profile-edit-toggle"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                )}
              </div>

              <Separator className="mx-4" />

              {/* Principal ID */}
              <div className="px-4 py-3 flex items-start gap-2">
                <User className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="field-label mb-0.5">Principal ID</p>
                  <p
                    className="font-mono text-xs text-muted-foreground break-all select-all leading-relaxed"
                    title={principalStr}
                    data-ocid="profile-principal"
                  >
                    {truncatePrincipal(principalStr)}
                  </p>
                </div>
              </div>

              {/* Assigned summary */}
              <div className="px-4 pb-4 flex items-center gap-2">
                <Info className="w-4 h-4 text-muted-foreground shrink-0" />
                <p className="field-text text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {profile.assignedWorkOrderIds.length}
                  </span>{" "}
                  work order
                  {profile.assignedWorkOrderIds.length !== 1 ? "s" : ""}{" "}
                  assigned
                </p>
              </div>
            </div>
          ) : (
            <div
              className="card-elevated rounded-sm p-6 text-center"
              data-ocid="profile-missing"
            >
              <p className="field-text text-muted-foreground">
                Profile not found. Contact your administrator.
              </p>
            </div>
          )}

          {/* Inline edit form */}
          {editing && profile && (
            <EditProfileForm
              currentName={profile.name}
              currentRole={profile.role}
              isAdminUser={isAdmin}
              isPending={saveProfile.isPending}
              onSave={handleSave}
              onCancel={() => setEditing(false)}
            />
          )}

          {/* Work order status breakdown */}
          <WorkOrderStats
            assignedIds={profile?.assignedWorkOrderIds ?? []}
            allOrders={allOrders}
          />

          {/* Logout */}
          <Button
            type="button"
            variant="destructive"
            className="w-full touch-lg rounded-sm font-display font-semibold"
            onClick={handleLogout}
            data-ocid="profile-logout-btn"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>

          {/* App version */}
          <div
            className="card-elevated rounded-sm px-4 py-3 flex items-center gap-3"
            data-ocid="app-version-info"
          >
            <Info className="w-4 h-4 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="field-text font-semibold text-foreground">
                FieldOps
              </p>
              <p className="field-label">Version 1.0.0 · Internet Computer</p>
            </div>
          </div>

          {/* Branding */}
          <p className="text-center text-xs text-muted-foreground/70 pt-1">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary transition-colors duration-200"
            >
              Built with caffeine.ai
            </a>
          </p>
        </div>
      )}
    </Layout>
  );
}
