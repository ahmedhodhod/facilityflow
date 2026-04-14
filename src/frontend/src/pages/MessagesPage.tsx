import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ClipboardList,
  MessageSquare,
  RefreshCw,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EmptyState, LoadingState } from "../components/EmptyState";
import { Layout } from "../components/Layout";
import { PriorityBadge } from "../components/PriorityBadge";
import { StatusBadge } from "../components/StatusBadge";
import { useCreateMessage, useMessagesByWorkOrder } from "../hooks/useMessages";
import { useCallerProfile } from "../hooks/useProfile";
import { useWorkOrders } from "../hooks/useWorkOrders";
import { WorkOrderStatus } from "../types";
import type { Message, WorkOrder } from "../types";

// ─── Thread view ────────────────────────────────────────────────────────────

function formatTime(ts: bigint) {
  const ms = Number(ts) / 1_000_000;
  const d = new Date(ms);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) {
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return d.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function MessageBubble({ msg, isOwn }: { msg: Message; isOwn: boolean }) {
  return (
    <div
      className={`flex flex-col ${isOwn ? "items-end" : "items-start"} gap-0.5`}
      data-ocid="message-bubble"
    >
      {!isOwn && (
        <span className="field-label text-[10px] px-1">{msg.senderName}</span>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-snug break-words ${
          isOwn
            ? "bg-primary text-primary-foreground rounded-br-sm"
            : "bg-card border border-border text-foreground rounded-bl-sm"
        }`}
      >
        {msg.content}
      </div>
      <span className="text-[10px] text-muted-foreground px-1">
        {formatTime(msg.timestamp)}
      </span>
    </div>
  );
}

function ThreadView({
  workOrder,
  currentUserId,
  onBack,
}: {
  workOrder: WorkOrder;
  currentUserId: string;
  onBack: () => void;
}) {
  const {
    data: messages = [],
    isLoading,
    isFetching,
  } = useMessagesByWorkOrder(workOrder.id);
  const createMessage = useCreateMessage();
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when new messages arrive
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — scroll only when count changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleSend = () => {
    const content = draft.trim();
    if (!content || createMessage.isPending) return;
    createMessage.mutate(
      { workOrderId: workOrder.id, content },
      { onSuccess: () => setDraft("") },
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full" data-ocid="thread-view">
      {/* Thread header */}
      <div className="bg-card border-b border-border sticky top-0 z-30 px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground mb-2 hover:text-foreground transition-colors duration-200 -ml-1"
          data-ocid="thread-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-xs font-display font-semibold uppercase tracking-wider">
            Back
          </span>
        </button>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h2 className="font-display font-bold text-foreground text-base leading-tight truncate">
              {workOrder.title}
            </h2>
            <p className="field-label text-[10px] truncate mt-0.5">
              {workOrder.location}
            </p>
          </div>
          <div className="flex gap-1.5 shrink-0 mt-0.5">
            <PriorityBadge priority={workOrder.priority} />
            <StatusBadge status={workOrder.status} />
          </div>
        </div>
        {isFetching && !isLoading && (
          <div className="absolute top-2 right-3">
            <RefreshCw className="w-3 h-3 text-muted-foreground animate-spin" />
          </div>
        )}
      </div>

      {/* Messages scroll area */}
      <div
        className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
        data-ocid="messages-list"
      >
        {isLoading ? (
          <LoadingState message="Loading messages…" />
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-3">
              <MessageSquare className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-display font-semibold text-foreground text-sm mb-1">
              No messages yet
            </p>
            <p className="text-xs text-muted-foreground">
              Be the first to send a message on this work order.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <MessageBubble
              key={msg.id.toString()}
              msg={msg}
              isOwn={msg.senderId.toString() === currentUserId}
            />
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Reply bar — sticky at bottom, above BottomNav */}
      <div
        className="sticky bottom-0 bg-card border-t border-border px-3 py-3 z-30"
        data-ocid="reply-bar"
      >
        <div className="flex items-end gap-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message…"
            rows={1}
            className="flex-1 bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring min-h-[48px] max-h-32 leading-snug field-text"
            style={{ fieldSizing: "content" } as React.CSSProperties}
            data-ocid="message-input"
          />
          <button
            type="button"
            disabled={!draft.trim() || createMessage.isPending}
            onClick={handleSend}
            className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 transition-smooth disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/90 active:scale-95"
            aria-label="Send message"
            data-ocid="send-btn"
          >
            {createMessage.isPending ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
        <p className="text-[10px] text-muted-foreground mt-1.5 px-1">
          Press <kbd className="font-mono bg-muted px-1 rounded">Enter</kbd> to
          send ·{" "}
          <kbd className="font-mono bg-muted px-1 rounded">Shift+Enter</kbd> for
          new line
        </p>
      </div>
    </div>
  );
}

// ─── Thread list item ───────────────────────────────────────────────────────

function WorkOrderThreadCard({
  workOrder,
  onSelect,
}: {
  workOrder: WorkOrder;
  onSelect: () => void;
}) {
  const { data: messages } = useMessagesByWorkOrder(workOrder.id);
  const lastMsg = messages?.[messages.length - 1];
  const unread = (messages?.length ?? 0) > 0;

  return (
    <button
      type="button"
      onClick={onSelect}
      className="w-full text-left card-elevated rounded-xl p-4 flex items-start gap-3 transition-smooth hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]"
      data-ocid="message-thread-card"
    >
      {/* Avatar icon */}
      <div
        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${unread ? "bg-primary/20" : "bg-muted"}`}
      >
        <MessageSquare
          className={`w-5 h-5 ${unread ? "text-primary" : "text-muted-foreground"}`}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display font-semibold text-foreground text-sm leading-tight truncate">
            {workOrder.title}
          </h3>
          {lastMsg ? (
            <span className="field-label text-[10px] shrink-0 leading-tight">
              {formatTime(lastMsg.timestamp)}
            </span>
          ) : null}
        </div>

        <div className="flex gap-1.5 mb-2">
          <PriorityBadge priority={workOrder.priority} />
          <StatusBadge status={workOrder.status} />
        </div>

        <p className="text-xs text-muted-foreground truncate leading-snug">
          {lastMsg ? (
            <>
              <span className="font-medium text-foreground/70">
                {lastMsg.senderName}:
              </span>{" "}
              {lastMsg.content}
            </>
          ) : (
            <span className="italic">No messages yet — tap to start</span>
          )}
        </p>
      </div>

      {/* Unread dot */}
      {unread && (
        <div
          className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5"
          aria-label="Has messages"
        />
      )}
    </button>
  );
}

// ─── MessagesPage ───────────────────────────────────────────────────────────

export function MessagesPage() {
  const { data: workOrders, isLoading } = useWorkOrders();
  const { data: profile } = useCallerProfile();
  const navigate = useNavigate();
  const [activeWorkOrder, setActiveWorkOrder] = useState<WorkOrder | null>(
    null,
  );

  const activeOrders = (workOrders ?? []).filter(
    (wo) =>
      wo.status === WorkOrderStatus.pending ||
      wo.status === WorkOrderStatus.inProgress,
  );

  const currentUserId = profile?.id.toString() ?? "";

  // ── Thread open: render inline thread without Layout header ──
  if (activeWorkOrder) {
    return (
      <Layout noPadding>
        <ThreadView
          workOrder={activeWorkOrder}
          currentUserId={currentUserId}
          onBack={() => setActiveWorkOrder(null)}
        />
      </Layout>
    );
  }

  // ── Thread list ──
  return (
    <Layout
      title="Messages"
      subtitle={
        activeOrders.length > 0
          ? `${activeOrders.length} active work order${activeOrders.length !== 1 ? "s" : ""}`
          : "Active work order threads"
      }
    >
      {isLoading ? (
        <LoadingState message="Loading work orders…" />
      ) : activeOrders.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No active work orders"
          description="Messages are tied to work orders. Create a work order to start a thread."
          action={{
            label: "Go to Work Orders",
            onClick: () => navigate({ to: "/work-orders" }),
          }}
        />
      ) : (
        <div className="space-y-3" data-ocid="messages-threads">
          {activeOrders.map((wo) => (
            <WorkOrderThreadCard
              key={wo.id.toString()}
              workOrder={wo}
              onSelect={() => setActiveWorkOrder(wo)}
            />
          ))}
        </div>
      )}
    </Layout>
  );
}
