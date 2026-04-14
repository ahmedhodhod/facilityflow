import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ClipboardList,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { EmptyState, ErrorState, LoadingState } from "../components/EmptyState";
import { Layout } from "../components/Layout";
import { WorkOrderCard, priorityOrder } from "../components/WorkOrderCard";
import { useCreateWorkOrder, useWorkOrders } from "../hooks/useWorkOrders";
import {
  Priority,
  ServiceCategory,
  ServiceType,
  WorkOrderStatus,
} from "../types";
import type { CreateWorkOrderInput } from "../types";

// ─── Filter types ─────────────────────────────────────────────────────────────

type StatusFilter = WorkOrderStatus | "all";
type PriorityFilter = Priority | "all";
type ServiceTypeFilter = ServiceType | "all";

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: WorkOrderStatus.pending, label: "Pending" },
  { value: WorkOrderStatus.inProgress, label: "In Progress" },
  { value: WorkOrderStatus.completed, label: "Completed" },
  { value: WorkOrderStatus.cancelled, label: "Cancelled" },
];

const PRIORITY_OPTIONS: { value: PriorityFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: Priority.urgent, label: "Critical" },
  { value: Priority.high, label: "High" },
  { value: Priority.medium, label: "Medium" },
  { value: Priority.low, label: "Low" },
];

const SERVICE_TYPE_OPTIONS: { value: ServiceTypeFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: ServiceType.hard, label: "Hard" },
  { value: ServiceType.soft, label: "Soft" },
];

const CATEGORY_OPTIONS: { value: ServiceCategory; label: string }[] = [
  { value: ServiceCategory.hvac, label: "HVAC" },
  { value: ServiceCategory.plumbing, label: "Plumbing" },
  { value: ServiceCategory.electrical, label: "Electrical" },
  { value: ServiceCategory.fireSafety, label: "Fire Safety" },
  { value: ServiceCategory.cleaning, label: "Cleaning" },
  { value: ServiceCategory.grounds, label: "Grounds" },
  { value: ServiceCategory.security, label: "Security" },
  { value: ServiceCategory.catering, label: "Catering" },
];

// ─── Filter chips component ──────────────────────────────────────────────────

interface FilterChipsProps<T extends string> {
  label: string;
  options: { value: T; label: string }[];
  selected: T;
  onChange: (v: T) => void;
  ocid: string;
}

function FilterChips<T extends string>({
  label,
  options,
  selected,
  onChange,
  ocid,
}: FilterChipsProps<T>) {
  return (
    <div>
      <p className="field-label mb-1.5">{label}</p>
      <div className="flex gap-1.5 overflow-x-auto pb-0.5" aria-label={label}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`shrink-0 px-3 py-1.5 text-xs font-display font-semibold rounded-sm border transition-smooth ${
              selected === opt.value
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            }`}
            data-ocid={`${ocid}-${opt.value}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Create Work Order Modal ──────────────────────────────────────────────────

interface CreateModalProps {
  open: boolean;
  onClose: () => void;
}

function CreateWorkOrderModal({ open, onClose }: CreateModalProps) {
  const createMutation = useCreateWorkOrder();
  const [form, setForm] = useState<Partial<CreateWorkOrderInput>>({
    title: "",
    description: "",
    serviceType: ServiceType.hard,
    category: ServiceCategory.hvac,
    priority: Priority.medium,
    location: "",
    photoUrls: [],
  });
  const [dueDateStr, setDueDateStr] = useState("");
  const [photoInput, setPhotoInput] = useState("");

  function set<K extends keyof CreateWorkOrderInput>(
    field: K,
    value: CreateWorkOrderInput[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleAddPhoto() {
    const url = photoInput.trim();
    if (url) {
      setForm((prev) => ({
        ...prev,
        photoUrls: [...(prev.photoUrls ?? []), url],
      }));
      setPhotoInput("");
    }
  }

  function handleRemovePhoto(index: number) {
    setForm((prev) => ({
      ...prev,
      photoUrls: (prev.photoUrls ?? []).filter((_, i) => i !== index),
    }));
  }

  function handleClose() {
    onClose();
    setForm({
      title: "",
      description: "",
      serviceType: ServiceType.hard,
      category: ServiceCategory.hvac,
      priority: Priority.medium,
      location: "",
      photoUrls: [],
    });
    setDueDateStr("");
    setPhotoInput("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title || !form.location) return;
    await createMutation.mutateAsync({
      title: form.title,
      description: form.description ?? "",
      serviceType: form.serviceType ?? ServiceType.hard,
      category: form.category ?? ServiceCategory.hvac,
      priority: form.priority ?? Priority.medium,
      location: form.location,
      photoUrls: form.photoUrls ?? [],
      dueDate: dueDateStr
        ? BigInt(new Date(dueDateStr).getTime() * 1_000_000)
        : undefined,
      assetId: undefined,
    });
    handleClose();
  }

  const priorityButtons = [
    {
      v: Priority.urgent,
      label: "Critical",
      cls: "border-destructive/50 text-destructive",
    },
    {
      v: Priority.high,
      label: "High",
      cls: "border-accent/50 text-accent-foreground",
    },
    {
      v: Priority.medium,
      label: "Medium",
      cls: "border-primary/40 text-primary",
    },
    {
      v: Priority.low,
      label: "Low",
      cls: "border-border text-muted-foreground",
    },
  ] as const;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="bg-card border-border max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-lg text-foreground">
            New Work Order
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* Title */}
          <div className="space-y-1.5">
            <Label htmlFor="wo-title" className="field-label">
              Title *
            </Label>
            <Input
              id="wo-title"
              value={form.title ?? ""}
              onChange={(e) => set("title", e.target.value)}
              placeholder="e.g. AC unit not cooling — Floor 3"
              required
              className="touch-lg bg-input border-border text-foreground placeholder:text-muted-foreground"
              data-ocid="create-wo-title"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="wo-desc" className="field-label">
              Description
            </Label>
            <Textarea
              id="wo-desc"
              value={form.description ?? ""}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Detailed description of the issue..."
              rows={3}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
              data-ocid="create-wo-description"
            />
          </div>

          {/* Service Type + Category */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="wo-svctype" className="field-label">
                Service Type
              </Label>
              <select
                id="wo-svctype"
                value={form.serviceType}
                onChange={(e) =>
                  set("serviceType", e.target.value as ServiceType)
                }
                className="w-full touch-lg bg-input border border-border text-foreground rounded-sm px-3 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
                data-ocid="create-wo-service-type"
              >
                <option value={ServiceType.hard}>Hard Services</option>
                <option value={ServiceType.soft}>Soft Services</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="wo-category" className="field-label">
                Category
              </Label>
              <select
                id="wo-category"
                value={form.category}
                onChange={(e) =>
                  set("category", e.target.value as ServiceCategory)
                }
                className="w-full touch-lg bg-input border border-border text-foreground rounded-sm px-3 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
                data-ocid="create-wo-category"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Priority */}
          <div className="space-y-1.5">
            <Label className="field-label">Priority</Label>
            <div
              className="flex gap-2 flex-wrap"
              aria-label="Priority selection"
              data-ocid="create-wo-priority"
            >
              {priorityButtons.map(({ v, label, cls }) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => set("priority", v)}
                  className={`status-badge border px-3 py-2 transition-smooth ${cls} ${
                    form.priority === v
                      ? "ring-2 ring-ring ring-offset-1 ring-offset-card"
                      : "opacity-60"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="space-y-1.5">
            <Label htmlFor="wo-location" className="field-label">
              Location *
            </Label>
            <Input
              id="wo-location"
              value={form.location ?? ""}
              onChange={(e) => set("location", e.target.value)}
              placeholder="e.g. Building A, Floor 3, Room 301"
              required
              className="touch-lg bg-input border-border text-foreground placeholder:text-muted-foreground"
              data-ocid="create-wo-location"
            />
          </div>

          {/* Due Date */}
          <div className="space-y-1.5">
            <Label htmlFor="wo-duedate" className="field-label">
              Due Date
            </Label>
            <Input
              id="wo-duedate"
              type="datetime-local"
              value={dueDateStr}
              onChange={(e) => setDueDateStr(e.target.value)}
              className="touch-lg bg-input border-border text-foreground"
              data-ocid="create-wo-duedate"
            />
          </div>

          {/* Photo URLs */}
          <div className="space-y-1.5">
            <Label htmlFor="wo-photos" className="field-label">
              Photo URLs
            </Label>
            <div className="flex gap-2">
              <Input
                id="wo-photos"
                value={photoInput}
                onChange={(e) => setPhotoInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddPhoto();
                  }
                }}
                placeholder="https://..."
                className="flex-1 touch-lg bg-input border-border text-foreground placeholder:text-muted-foreground"
                data-ocid="create-wo-photo-input"
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleAddPhoto}
                className="touch-lg border-border shrink-0"
                data-ocid="create-wo-photo-add"
              >
                Add
              </Button>
            </div>
            {(form.photoUrls ?? []).length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(form.photoUrls ?? []).map((url, i) => (
                  <Badge
                    key={`photo-${
                      // biome-ignore lint/suspicious/noArrayIndexKey: positional list
                      i
                    }`}
                    variant="secondary"
                    className="text-xs max-w-[160px] flex items-center gap-1"
                  >
                    <span className="truncate">{url}</span>
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(i)}
                      aria-label={`Remove photo ${i + 1}`}
                      className="shrink-0 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1 touch-lg border-border"
              data-ocid="create-wo-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                createMutation.isPending || !form.title || !form.location
              }
              className="flex-1 touch-lg btn-primary-field border-0"
              data-ocid="create-wo-submit"
            >
              {createMutation.isPending ? "Creating…" : "Create Work Order"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export function WorkOrdersPage() {
  const { data: workOrders, isLoading, isError, refetch } = useWorkOrders();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [serviceTypeFilter, setServiceTypeFilter] =
    useState<ServiceTypeFilter>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!workOrders) return [];
    return workOrders
      .filter((wo) => {
        if (statusFilter !== "all" && wo.status !== statusFilter) return false;
        if (priorityFilter !== "all" && wo.priority !== priorityFilter)
          return false;
        if (serviceTypeFilter !== "all" && wo.serviceType !== serviceTypeFilter)
          return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          if (
            !wo.title.toLowerCase().includes(q) &&
            !wo.location.toLowerCase().includes(q)
          )
            return false;
        }
        return true;
      })
      .sort((a, b) => {
        const pd = priorityOrder[a.priority] - priorityOrder[b.priority];
        if (pd !== 0) return pd;
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return Number(a.dueDate) - Number(b.dueDate);
      });
  }, [workOrders, statusFilter, priorityFilter, serviceTypeFilter, search]);

  const activeFilterCount = [
    statusFilter !== "all",
    priorityFilter !== "all",
    serviceTypeFilter !== "all",
  ].filter(Boolean).length;

  function clearFilters() {
    setStatusFilter("all");
    setPriorityFilter("all");
    setServiceTypeFilter("all");
    setSearch("");
  }

  return (
    <Layout
      title="Work Orders"
      subtitle={`${filtered.length} order${filtered.length !== 1 ? "s" : ""}`}
      headerRight={
        <button
          type="button"
          className="btn-primary-field !py-2 !px-3 rounded-sm flex items-center gap-1.5 text-sm"
          onClick={() => setCreateOpen(true)}
          data-ocid="create-work-order-btn"
          aria-label="Create new work order"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          New
        </button>
      }
    >
      {/* Search */}
      <div className="relative mb-3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <input
          type="search"
          placeholder="Search by title or location…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-input border border-border rounded-sm pl-9 pr-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          data-ocid="work-orders-search"
          aria-label="Search work orders"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter toggle */}
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          className={`flex items-center gap-2 text-xs font-display font-semibold px-3 py-2 rounded-sm border transition-smooth ${
            showFilters || activeFilterCount > 0
              ? "bg-primary/10 border-primary/30 text-primary"
              : "bg-card border-border text-muted-foreground"
          }`}
          data-ocid="wo-filter-toggle"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filters
          {activeFilterCount > 0 && (
            <span className="bg-primary text-primary-foreground rounded-full w-4 h-4 text-[10px] flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs text-muted-foreground hover:text-foreground underline"
            data-ocid="filter-clear"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Filter panels */}
      {showFilters && (
        <div
          className="bg-muted/40 border border-border rounded-sm p-3 space-y-3 mb-4"
          data-ocid="wo-filter-panel"
        >
          <FilterChips
            label="Status"
            options={STATUS_OPTIONS}
            selected={statusFilter}
            onChange={setStatusFilter}
            ocid="filter-status"
          />
          <FilterChips
            label="Priority"
            options={PRIORITY_OPTIONS}
            selected={priorityFilter}
            onChange={setPriorityFilter}
            ocid="filter-priority"
          />
          <FilterChips
            label="Service Type"
            options={SERVICE_TYPE_OPTIONS}
            selected={serviceTypeFilter}
            onChange={setServiceTypeFilter}
            ocid="filter-service-type"
          />
        </div>
      )}

      {/* Results */}
      {isLoading ? (
        <LoadingState message="Loading work orders…" />
      ) : isError ? (
        <ErrorState
          message="Failed to load work orders"
          onRetry={() => refetch()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title={
            activeFilterCount > 0 || search
              ? "No matching work orders"
              : "No work orders yet"
          }
          description={
            activeFilterCount > 0 || search
              ? "Try adjusting your search or filters."
              : "Create your first work order to get started."
          }
          action={
            activeFilterCount > 0 || search
              ? { label: "Clear Filters", onClick: clearFilters }
              : {
                  label: "Create Work Order",
                  onClick: () => setCreateOpen(true),
                }
          }
        />
      ) : (
        <div className="space-y-3" data-ocid="work-orders-list">
          {filtered.map((wo) => (
            <WorkOrderCard key={wo.id.toString()} workOrder={wo} />
          ))}
        </div>
      )}

      <CreateWorkOrderModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
    </Layout>
  );
}
