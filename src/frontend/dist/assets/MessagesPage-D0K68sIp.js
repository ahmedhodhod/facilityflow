import { n as useCallerProfile, u as useNavigate, r as reactExports, W as WorkOrderStatus, j as jsxRuntimeExports, L as LoadingState, E as EmptyState } from "./index-DLRoGmhg.js";
import { L as Layout, M as MessageSquare } from "./Layout-BOjPecG-.js";
import { a as PriorityBadge, S as StatusBadge } from "./StatusBadge-CZvV5zOf.js";
import { u as useMessagesByWorkOrder, a as useCreateMessage, S as Send } from "./useMessages-CloN4631.js";
import { u as useWorkOrders } from "./useWorkOrders-CcoKnW9u.js";
import { C as ClipboardList } from "./clipboard-list-Cld_YgDz.js";
import { A as ArrowLeft } from "./arrow-left-BvL3Ie6F.js";
import { R as RefreshCw } from "./refresh-cw-bMKACbmd.js";
function formatTime(ts) {
  const ms = Number(ts) / 1e6;
  const d = new Date(ms);
  const now = /* @__PURE__ */ new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) {
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return d.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function MessageBubble({ msg, isOwn }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex flex-col ${isOwn ? "items-end" : "items-start"} gap-0.5`,
      "data-ocid": "message-bubble",
      children: [
        !isOwn && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "field-label text-[10px] px-1", children: msg.senderName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-snug break-words ${isOwn ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-card border border-border text-foreground rounded-bl-sm"}`,
            children: msg.content
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground px-1", children: formatTime(msg.timestamp) })
      ]
    }
  );
}
function ThreadView({
  workOrder,
  currentUserId,
  onBack
}) {
  const {
    data: messages = [],
    isLoading,
    isFetching
  } = useMessagesByWorkOrder(workOrder.id);
  const createMessage = useCreateMessage();
  const [draft, setDraft] = reactExports.useState("");
  const bottomRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    (_a = bottomRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);
  const handleSend = () => {
    const content = draft.trim();
    if (!content || createMessage.isPending) return;
    createMessage.mutate(
      { workOrderId: workOrder.id, content },
      { onSuccess: () => setDraft("") }
    );
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", "data-ocid": "thread-view", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border sticky top-0 z-30 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onBack,
          className: "flex items-center gap-2 text-muted-foreground mb-2 hover:text-foreground transition-colors duration-200 -ml-1",
          "data-ocid": "thread-back-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold uppercase tracking-wider", children: "Back" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-base leading-tight truncate", children: workOrder.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label text-[10px] truncate mt-0.5", children: workOrder.location })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 shrink-0 mt-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PriorityBadge, { priority: workOrder.priority }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: workOrder.status })
        ] })
      ] }),
      isFetching && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3 h-3 text-muted-foreground animate-spin" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex-1 overflow-y-auto px-4 py-4 space-y-3",
        "data-ocid": "messages-list",
        children: [
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { message: "Loading messages…" }) : messages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-12 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm mb-1", children: "No messages yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Be the first to send a message on this work order." })
          ] }) : messages.map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            MessageBubble,
            {
              msg,
              isOwn: msg.senderId.toString() === currentUserId
            },
            msg.id.toString()
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: bottomRef })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "sticky bottom-0 bg-card border-t border-border px-3 py-3 z-30",
        "data-ocid": "reply-bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                value: draft,
                onChange: (e) => setDraft(e.target.value),
                onKeyDown: handleKeyDown,
                placeholder: "Type a message…",
                rows: 1,
                className: "flex-1 bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring min-h-[48px] max-h-32 leading-snug field-text",
                style: { fieldSizing: "content" },
                "data-ocid": "message-input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                disabled: !draft.trim() || createMessage.isPending,
                onClick: handleSend,
                className: "w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 transition-smooth disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/90 active:scale-95",
                "aria-label": "Send message",
                "data-ocid": "send-btn",
                children: createMessage.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-5 h-5" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mt-1.5 px-1", children: [
            "Press ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "font-mono bg-muted px-1 rounded", children: "Enter" }),
            " to send ·",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "font-mono bg-muted px-1 rounded", children: "Shift+Enter" }),
            " for new line"
          ] })
        ]
      }
    )
  ] });
}
function WorkOrderThreadCard({
  workOrder,
  onSelect
}) {
  const { data: messages } = useMessagesByWorkOrder(workOrder.id);
  const lastMsg = messages == null ? void 0 : messages[messages.length - 1];
  const unread = ((messages == null ? void 0 : messages.length) ?? 0) > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: onSelect,
      className: "w-full text-left card-elevated rounded-xl p-4 flex items-start gap-3 transition-smooth hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]",
      "data-ocid": "message-thread-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${unread ? "bg-primary/20" : "bg-muted"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              MessageSquare,
              {
                className: `w-5 h-5 ${unread ? "text-primary" : "text-muted-foreground"}`
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-tight truncate", children: workOrder.title }),
            lastMsg ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "field-label text-[10px] shrink-0 leading-tight", children: formatTime(lastMsg.timestamp) }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PriorityBadge, { priority: workOrder.priority }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: workOrder.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate leading-snug", children: lastMsg ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground/70", children: [
              lastMsg.senderName,
              ":"
            ] }),
            " ",
            lastMsg.content
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "No messages yet — tap to start" }) })
        ] }),
        unread && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5",
            "aria-label": "Has messages"
          }
        )
      ]
    }
  );
}
function MessagesPage() {
  const { data: workOrders, isLoading } = useWorkOrders();
  const { data: profile } = useCallerProfile();
  const navigate = useNavigate();
  const [activeWorkOrder, setActiveWorkOrder] = reactExports.useState(
    null
  );
  const activeOrders = (workOrders ?? []).filter(
    (wo) => wo.status === WorkOrderStatus.pending || wo.status === WorkOrderStatus.inProgress
  );
  const currentUserId = (profile == null ? void 0 : profile.id.toString()) ?? "";
  if (activeWorkOrder) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { noPadding: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ThreadView,
      {
        workOrder: activeWorkOrder,
        currentUserId,
        onBack: () => setActiveWorkOrder(null)
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Messages",
      subtitle: activeOrders.length > 0 ? `${activeOrders.length} active work order${activeOrders.length !== 1 ? "s" : ""}` : "Active work order threads",
      children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { message: "Loading work orders…" }) : activeOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: ClipboardList,
          title: "No active work orders",
          description: "Messages are tied to work orders. Create a work order to start a thread.",
          action: {
            label: "Go to Work Orders",
            onClick: () => navigate({ to: "/work-orders" })
          }
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "messages-threads", children: activeOrders.map((wo) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        WorkOrderThreadCard,
        {
          workOrder: wo,
          onSelect: () => setActiveWorkOrder(wo)
        },
        wo.id.toString()
      )) })
    }
  );
}
export {
  MessagesPage
};
