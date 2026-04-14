import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle,
  Clock,
  ExternalLink,
  Image,
  MapPin,
  MessageSquare,
  PlayCircle,
  Send,
  User,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { ErrorState, LoadingState } from "../components/EmptyState";
import { Layout } from "../components/Layout";
import { PriorityBadge } from "../components/PriorityBadge";
import {
  ServiceTypeBadge,
  categoryIcons,
  categoryLabels,
} from "../components/ServiceTypeBadge";
import { StatusBadge } from "../components/StatusBadge";
import { useCreateMessage, useMessagesByWorkOrder } from "../hooks/useMessages";
import { useUpdateWorkOrder, useWorkOrder } from "../hooks/useWorkOrders";
import { WorkOrderStatus } from "../types";

function formatDate(ts?: bigint): string {
  if (!ts) return "—";
  return new Date(Number(ts) / 1_000_000).toLocaleString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isOverdue(dueDate?: bigint): boolean {
  if (!dueDate) return false;
  return Number(dueDate) / 1_000_000 < Date.now();
}

// ─── Photo thumbnail ──────────────────────────────────────────────────────────

function PhotoThumbnail({ url, index }: { url: string; index: number }) {
  const [errored, setErrored] = useState(false);
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block w-20 h-20 rounded-sm overflow-hidden border border-border bg-muted flex-shrink-0 hover:border-primary/50 transition-smooth"
      aria-label={`View photo ${index + 1}`}
      data-ocid={`photo-thumb-${index}`}
    >
      {errored ? (
        <div className="w-full h-full flex items-center justify-center bg-muted">
          <Image className="w-6 h-6 text-muted-foreground" />
        </div>
      ) : (
        <img
          src={url}
          alt={`Attachment ${index + 1}`}
          className="w-full h-full object-cover"
          onError={() => setErrored(true)}
        />
      )}
      <div className="absolute top-0.5 right-0.5 bg-background/70 rounded-sm p-0.5">
        <ExternalLink className="w-2.5 h-2.5 text-foreground" />
      </div>
    </a>
  );
}

// ─── Detail row ───────────────────────────────────────────────────────────────

function DetailRow({
  icon: Icon,
  label,
  value,
  valueClass = "",
}: {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
  valueClass?: string;
}) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-border last:border-0">
      <div className="w-7 h-7 rounded-sm bg-muted flex items-center justify-center shrink-0 mt-0.5">
        <Icon className="w-3.5 h-3.5 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="field-label mb-0.5">{label}</p>
        <div className={`field-text text-foreground break-words ${valueClass}`}>
          {value}
        </div>
      </div>
    </div>
  );
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display font-bold text-foreground text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
      {children}
    </h2>
  );
}

// ─── Status action config ────────────────────────────────────────────────────

const STATUS_TRANSITIONS: Record<
  WorkOrderStatus,
  {
    next: WorkOrderStatus | null;
    label: string;
    icon: React.ElementType;
    cls: string;
  } | null
> = {
  [WorkOrderStatus.pending]: {
    next: WorkOrderStatus.inProgress,
    label: "Accept & Start",
    icon: PlayCircle,
    cls: "bg-primary text-primary-foreground hover:opacity-90",
  },
  [WorkOrderStatus.inProgress]: {
    next: WorkOrderStatus.completed,
    label: "Mark Complete",
    icon: CheckCircle,
    cls: "bg-green-700 text-primary-foreground hover:opacity-90",
  },
  [WorkOrderStatus.completed]: null,
  [WorkOrderStatus.cancelled]: null,
};

const CAN_CANCEL = new Set([
  WorkOrderStatus.pending,
  WorkOrderStatus.inProgress,
]);

// ─── Page component ────────────────────────────────────────────────────────────

export function WorkOrderDetailPage() {
  const { id } = useParams({ from: "/work-orders/$id" });
  const navigate = useNavigate();
  const workOrderId = BigInt(id);

  const {
    data: workOrder,
    isLoading,
    isError,
    refetch,
  } = useWorkOrder(workOrderId);
  const { data: messages } = useMessagesByWorkOrder(workOrderId);
  const updateWorkOrder = useUpdateWorkOrder();
  const createMessage = useCreateMessage();

  const [messageText, setMessageText] = useState("");
  const [completionNotes, setCompletionNotes] = useState("");
  const [showNotesField, setShowNotesField] = useState(false);

  function handleStatusUpdate(status: WorkOrderStatus) {
    if (!workOrder) return;
    updateWorkOrder.mutate({
      id: workOrder.id,
      status,
      ...(status === WorkOrderStatus.completed && completionNotes
        ? { completionNotes }
        : {}),
    });
    setShowNotesField(false);
    setCompletionNotes("");
  }

  function handleSendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = messageText.trim();
    if (!text) return;
    createMessage.mutate({ workOrderId, content: text });
    setMessageText("");
  }

  if (isLoading)
    return (
      <Layout
        title="Work Order"
        headerRight={<BackButton navigate={navigate} />}
      >
        <LoadingState message="Loading work order…" />
      </Layout>
    );

  if (isError || !workOrder)
    return (
      <Layout
        title="Work Order"
        headerRight={<BackButton navigate={navigate} />}
      >
        <ErrorState
          message="Could not load work order"
          onRetry={() => refetch()}
        />
      </Layout>
    );

  const transition = STATUS_TRANSITIONS[workOrder.status];
  const canCancel = CAN_CANCEL.has(workOrder.status);
  const dueDateOverdue = isOverdue(workOrder.dueDate);
  const categoryIcon = categoryIcons[workOrder.category];
  const categoryLabel = categoryLabels[workOrder.category];
  const isComplete = workOrder.status === WorkOrderStatus.completed;

  return (
    <Layout
      title={workOrder.title}
      headerRight={<BackButton navigate={navigate} />}
    >
      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-5" data-ocid="wo-badges">
        <PriorityBadge priority={workOrder.priority} showBar />
        <StatusBadge status={workOrder.status} />
        <ServiceTypeBadge
          serviceType={workOrder.serviceType}
          category={workOrder.category}
        />
      </div>

      {/* Status actions */}
      {(transition || canCancel) && (
        <div className="mb-5 space-y-3" data-ocid="status-actions">
          {transition && (
            <>
              {/* Completion notes toggle for in-progress → complete */}
              {workOrder.status === WorkOrderStatus.inProgress && (
                <div>
                  {showNotesField ? (
                    <div className="space-y-2">
                      <Textarea
                        value={completionNotes}
                        onChange={(e) => setCompletionNotes(e.target.value)}
                        placeholder="Add completion notes (optional)…"
                        rows={3}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
                        data-ocid="completion-notes-input"
                        autoFocus
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowNotesField(true)}
                      className="text-xs text-primary underline"
                      data-ocid="add-notes-toggle"
                    >
                      + Add completion notes
                    </button>
                  )}
                </div>
              )}
              <button
                type="button"
                onClick={() => handleStatusUpdate(transition.next!)}
                disabled={updateWorkOrder.isPending}
                className={`w-full touch-lg rounded-sm font-display font-semibold text-sm flex items-center justify-center gap-2 transition-smooth disabled:opacity-60 ${transition.cls}`}
                data-ocid={`action-${transition.next}`}
              >
                <transition.icon className="w-4 h-4" />
                {updateWorkOrder.isPending ? "Updating…" : transition.label}
              </button>
            </>
          )}
          {canCancel && (
            <button
              type="button"
              onClick={() => handleStatusUpdate(WorkOrderStatus.cancelled)}
              disabled={updateWorkOrder.isPending}
              className="w-full touch-lg rounded-sm font-display font-semibold text-sm flex items-center justify-center gap-2 border border-destructive/40 bg-destructive/10 text-destructive transition-smooth disabled:opacity-60 hover:bg-destructive/20"
              data-ocid="action-cancel"
            >
              <XCircle className="w-4 h-4" />
              Cancel Work Order
            </button>
          )}
        </div>
      )}

      {/* Completion notes (read-only when complete) */}
      {isComplete && workOrder.completionNotes && (
        <div
          className="card-elevated rounded-sm p-4 mb-5 border-l-4 border-green-700"
          data-ocid="completion-notes-display"
        >
          <p className="field-label mb-1.5">Completion Notes</p>
          <p className="field-text leading-relaxed">
            {workOrder.completionNotes}
          </p>
        </div>
      )}

      {/* Description */}
      <div className="card-elevated rounded-sm p-4 mb-5">
        <p className="field-label mb-2">Description</p>
        <p className="field-text text-foreground leading-relaxed">
          {workOrder.description || (
            <span className="text-muted-foreground italic">
              No description provided.
            </span>
          )}
        </p>
      </div>

      {/* Details */}
      <div className="card-elevated rounded-sm mb-5" data-ocid="wo-details">
        <DetailRow icon={MapPin} label="Location" value={workOrder.location} />
        <DetailRow
          icon={Clock}
          label="Due Date"
          value={formatDate(workOrder.dueDate)}
          valueClass={dueDateOverdue ? "text-destructive font-semibold" : ""}
        />
        <DetailRow
          icon={() => (
            <span role="img" aria-hidden="true" className="text-base">
              {categoryIcon}
            </span>
          )}
          label="Category"
          value={categoryLabel}
        />
        {workOrder.assetId !== undefined && (
          <DetailRow
            icon={ExternalLink}
            label="Linked Asset"
            value={
              <a
                href={`/assets/${workOrder.assetId}`}
                className="text-primary underline"
                data-ocid="wo-asset-link"
              >
                Asset #{workOrder.assetId.toString()}
              </a>
            }
          />
        )}
        {workOrder.assignedTechnicianId && (
          <DetailRow
            icon={User}
            label="Assigned Technician"
            value={
              <span className="font-mono text-xs text-muted-foreground">
                {workOrder.assignedTechnicianId.toString()}
              </span>
            }
          />
        )}
        <DetailRow
          icon={AlertCircle}
          label="Created"
          value={formatDate(workOrder.createdAt)}
        />
        <DetailRow
          icon={AlertCircle}
          label="Last Updated"
          value={formatDate(workOrder.updatedAt)}
        />
      </div>

      {/* Photos */}
      {workOrder.photoUrls.length > 0 && (
        <div className="mb-5" data-ocid="wo-photos">
          <SectionHeader>
            <Image className="w-4 h-4 text-muted-foreground" />
            Photos ({workOrder.photoUrls.length})
          </SectionHeader>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {workOrder.photoUrls.map((url, i) => (
              <PhotoThumbnail
                key={`${url}-${
                  // biome-ignore lint/suspicious/noArrayIndexKey: positional list
                  i
                }`}
                url={url}
                index={i}
              />
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div data-ocid="messages-section">
        <SectionHeader>
          <MessageSquare className="w-4 h-4 text-muted-foreground" />
          Messages ({messages?.length ?? 0})
        </SectionHeader>

        <div className="space-y-2 mb-4" data-ocid="messages-list">
          {(messages ?? []).length === 0 ? (
            <p className="field-text text-muted-foreground text-center py-4">
              No messages yet. Start the conversation.
            </p>
          ) : (
            (messages ?? []).map((msg) => (
              <div
                key={msg.id.toString()}
                className="card-elevated rounded-sm p-3"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-display font-semibold text-xs text-foreground">
                    {msg.senderName}
                  </span>
                  <span className="field-label text-[10px]">
                    {new Date(
                      Number(msg.timestamp) / 1_000_000,
                    ).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="field-text">{msg.content}</p>
              </div>
            ))
          )}
        </div>

        <form
          onSubmit={handleSendMessage}
          className="flex gap-2"
          data-ocid="message-form"
        >
          <input
            type="text"
            placeholder="Add a message…"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            className="flex-1 bg-input border border-border rounded-sm px-3 py-2.5 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
            data-ocid="message-input"
            aria-label="Message text"
          />
          <Button
            type="submit"
            disabled={!messageText.trim() || createMessage.isPending}
            className="btn-primary-field !py-2.5 !px-4 rounded-sm border-0"
            data-ocid="message-send-btn"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </Layout>
  );
}

// ─── Back button ──────────────────────────────────────────────────────────────

function BackButton({
  navigate,
}: { navigate: ReturnType<typeof useNavigate> }) {
  return (
    <button
      type="button"
      onClick={() => navigate({ to: "/work-orders" })}
      className="p-2 rounded-sm hover:bg-muted transition-smooth"
      aria-label="Back to work orders"
      data-ocid="back-btn"
    >
      <ArrowLeft className="w-5 h-5" />
    </button>
  );
}
