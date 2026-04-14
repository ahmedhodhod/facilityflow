import { c as createLucideIcon, f as useParams, u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as LoadingState, d as ErrorState, W as WorkOrderStatus } from "./index-DLRoGmhg.js";
import { B as Button } from "./button-CFmoxR24.js";
import { T as Textarea } from "./textarea-iv1DwrD7.js";
import { L as Layout, U as User, M as MessageSquare } from "./Layout-BOjPecG-.js";
import { a as PriorityBadge, S as StatusBadge } from "./StatusBadge-CZvV5zOf.js";
import { c as categoryIcons, a as categoryLabels, S as ServiceTypeBadge } from "./ServiceTypeBadge-DuFsJVbj.js";
import { u as useMessagesByWorkOrder, a as useCreateMessage, S as Send } from "./useMessages-CloN4631.js";
import { b as useWorkOrder, c as useUpdateWorkOrder } from "./useWorkOrders-CcoKnW9u.js";
import { M as MapPin, C as Clock } from "./map-pin-BwWkyvGJ.js";
import { A as ArrowLeft } from "./arrow-left-BvL3Ie6F.js";
import "./clipboard-list-Cld_YgDz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polygon", { points: "10 8 16 12 10 16 10 8", key: "1cimsy" }]
];
const CirclePlay = createLucideIcon("circle-play", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode);
function formatDate(ts) {
  if (!ts) return "—";
  return new Date(Number(ts) / 1e6).toLocaleString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function isOverdue(dueDate) {
  if (!dueDate) return false;
  return Number(dueDate) / 1e6 < Date.now();
}
function PhotoThumbnail({ url, index }) {
  const [errored, setErrored] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href: url,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "relative block w-20 h-20 rounded-sm overflow-hidden border border-border bg-muted flex-shrink-0 hover:border-primary/50 transition-smooth",
      "aria-label": `View photo ${index + 1}`,
      "data-ocid": `photo-thumb-${index}`,
      children: [
        errored ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-6 h-6 text-muted-foreground" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: url,
            alt: `Attachment ${index + 1}`,
            className: "w-full h-full object-cover",
            onError: () => setErrored(true)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0.5 right-0.5 bg-background/70 rounded-sm p-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-2.5 h-2.5 text-foreground" }) })
      ]
    }
  );
}
function DetailRow({
  icon: Icon,
  label,
  value,
  valueClass = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 py-2.5 border-b border-border last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-sm bg-muted flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-muted-foreground" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label mb-0.5", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `field-text text-foreground break-words ${valueClass}`, children: value })
    ] })
  ] });
}
function SectionHeader({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-sm uppercase tracking-widest mb-3 flex items-center gap-2", children });
}
const STATUS_TRANSITIONS = {
  [WorkOrderStatus.pending]: {
    next: WorkOrderStatus.inProgress,
    label: "Accept & Start",
    icon: CirclePlay,
    cls: "bg-primary text-primary-foreground hover:opacity-90"
  },
  [WorkOrderStatus.inProgress]: {
    next: WorkOrderStatus.completed,
    label: "Mark Complete",
    icon: CircleCheckBig,
    cls: "bg-green-700 text-primary-foreground hover:opacity-90"
  },
  [WorkOrderStatus.completed]: null,
  [WorkOrderStatus.cancelled]: null
};
const CAN_CANCEL = /* @__PURE__ */ new Set([
  WorkOrderStatus.pending,
  WorkOrderStatus.inProgress
]);
function WorkOrderDetailPage() {
  const { id } = useParams({ from: "/work-orders/$id" });
  const navigate = useNavigate();
  const workOrderId = BigInt(id);
  const {
    data: workOrder,
    isLoading,
    isError,
    refetch
  } = useWorkOrder(workOrderId);
  const { data: messages } = useMessagesByWorkOrder(workOrderId);
  const updateWorkOrder = useUpdateWorkOrder();
  const createMessage = useCreateMessage();
  const [messageText, setMessageText] = reactExports.useState("");
  const [completionNotes, setCompletionNotes] = reactExports.useState("");
  const [showNotesField, setShowNotesField] = reactExports.useState(false);
  function handleStatusUpdate(status) {
    if (!workOrder) return;
    updateWorkOrder.mutate({
      id: workOrder.id,
      status,
      ...status === WorkOrderStatus.completed && completionNotes ? { completionNotes } : {}
    });
    setShowNotesField(false);
    setCompletionNotes("");
  }
  function handleSendMessage(e) {
    e.preventDefault();
    const text = messageText.trim();
    if (!text) return;
    createMessage.mutate({ workOrderId, content: text });
    setMessageText("");
  }
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Layout,
      {
        title: "Work Order",
        headerRight: /* @__PURE__ */ jsxRuntimeExports.jsx(BackButton, { navigate }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { message: "Loading work order…" })
      }
    );
  if (isError || !workOrder)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Layout,
      {
        title: "Work Order",
        headerRight: /* @__PURE__ */ jsxRuntimeExports.jsx(BackButton, { navigate }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          ErrorState,
          {
            message: "Could not load work order",
            onRetry: () => refetch()
          }
        )
      }
    );
  const transition = STATUS_TRANSITIONS[workOrder.status];
  const canCancel = CAN_CANCEL.has(workOrder.status);
  const dueDateOverdue = isOverdue(workOrder.dueDate);
  const categoryIcon = categoryIcons[workOrder.category];
  const categoryLabel = categoryLabels[workOrder.category];
  const isComplete = workOrder.status === WorkOrderStatus.completed;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: workOrder.title,
      headerRight: /* @__PURE__ */ jsxRuntimeExports.jsx(BackButton, { navigate }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mb-5", "data-ocid": "wo-badges", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PriorityBadge, { priority: workOrder.priority, showBar: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: workOrder.status }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ServiceTypeBadge,
            {
              serviceType: workOrder.serviceType,
              category: workOrder.category
            }
          )
        ] }),
        (transition || canCancel) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 space-y-3", "data-ocid": "status-actions", children: [
          transition && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            workOrder.status === WorkOrderStatus.inProgress && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: showNotesField ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: completionNotes,
                onChange: (e) => setCompletionNotes(e.target.value),
                placeholder: "Add completion notes (optional)…",
                rows: 3,
                className: "bg-input border-border text-foreground placeholder:text-muted-foreground resize-none",
                "data-ocid": "completion-notes-input",
                autoFocus: true
              }
            ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowNotesField(true),
                className: "text-xs text-primary underline",
                "data-ocid": "add-notes-toggle",
                children: "+ Add completion notes"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => handleStatusUpdate(transition.next),
                disabled: updateWorkOrder.isPending,
                className: `w-full touch-lg rounded-sm font-display font-semibold text-sm flex items-center justify-center gap-2 transition-smooth disabled:opacity-60 ${transition.cls}`,
                "data-ocid": `action-${transition.next}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(transition.icon, { className: "w-4 h-4" }),
                  updateWorkOrder.isPending ? "Updating…" : transition.label
                ]
              }
            )
          ] }),
          canCancel && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => handleStatusUpdate(WorkOrderStatus.cancelled),
              disabled: updateWorkOrder.isPending,
              className: "w-full touch-lg rounded-sm font-display font-semibold text-sm flex items-center justify-center gap-2 border border-destructive/40 bg-destructive/10 text-destructive transition-smooth disabled:opacity-60 hover:bg-destructive/20",
              "data-ocid": "action-cancel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4" }),
                "Cancel Work Order"
              ]
            }
          )
        ] }),
        isComplete && workOrder.completionNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "card-elevated rounded-sm p-4 mb-5 border-l-4 border-green-700",
            "data-ocid": "completion-notes-display",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label mb-1.5", children: "Completion Notes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text leading-relaxed", children: workOrder.completionNotes })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-sm p-4 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label mb-2", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-foreground leading-relaxed", children: workOrder.description || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic", children: "No description provided." }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-sm mb-5", "data-ocid": "wo-details", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { icon: MapPin, label: "Location", value: workOrder.location }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailRow,
            {
              icon: Clock,
              label: "Due Date",
              value: formatDate(workOrder.dueDate),
              valueClass: dueDateOverdue ? "text-destructive font-semibold" : ""
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailRow,
            {
              icon: () => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "img", "aria-hidden": "true", className: "text-base", children: categoryIcon }),
              label: "Category",
              value: categoryLabel
            }
          ),
          workOrder.assetId !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailRow,
            {
              icon: ExternalLink,
              label: "Linked Asset",
              value: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: `/assets/${workOrder.assetId}`,
                  className: "text-primary underline",
                  "data-ocid": "wo-asset-link",
                  children: [
                    "Asset #",
                    workOrder.assetId.toString()
                  ]
                }
              )
            }
          ),
          workOrder.assignedTechnicianId && /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailRow,
            {
              icon: User,
              label: "Assigned Technician",
              value: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: workOrder.assignedTechnicianId.toString() })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailRow,
            {
              icon: CircleAlert,
              label: "Created",
              value: formatDate(workOrder.createdAt)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailRow,
            {
              icon: CircleAlert,
              label: "Last Updated",
              value: formatDate(workOrder.updatedAt)
            }
          )
        ] }),
        workOrder.photoUrls.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5", "data-ocid": "wo-photos", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-4 h-4 text-muted-foreground" }),
            "Photos (",
            workOrder.photoUrls.length,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-1", children: workOrder.photoUrls.map((url, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            PhotoThumbnail,
            {
              url,
              index: i
            },
            `${url}-${// biome-ignore lint/suspicious/noArrayIndexKey: positional list
            i}`
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "messages-section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-4 h-4 text-muted-foreground" }),
            "Messages (",
            (messages == null ? void 0 : messages.length) ?? 0,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 mb-4", "data-ocid": "messages-list", children: (messages ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-muted-foreground text-center py-4", children: "No messages yet. Start the conversation." }) : (messages ?? []).map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "card-elevated rounded-sm p-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-xs text-foreground", children: msg.senderName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "field-label text-[10px]", children: new Date(
                    Number(msg.timestamp) / 1e6
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                  }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text", children: msg.content })
              ]
            },
            msg.id.toString()
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSendMessage,
              className: "flex gap-2",
              "data-ocid": "message-form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    placeholder: "Add a message…",
                    value: messageText,
                    onChange: (e) => setMessageText(e.target.value),
                    className: "flex-1 bg-input border border-border rounded-sm px-3 py-2.5 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm",
                    "data-ocid": "message-input",
                    "aria-label": "Message text"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    disabled: !messageText.trim() || createMessage.isPending,
                    className: "btn-primary-field !py-2.5 !px-4 rounded-sm border-0",
                    "data-ocid": "message-send-btn",
                    "aria-label": "Send message",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" })
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
function BackButton({
  navigate
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: () => navigate({ to: "/work-orders" }),
      className: "p-2 rounded-sm hover:bg-muted transition-smooth",
      "aria-label": "Back to work orders",
      "data-ocid": "back-btn",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
    }
  );
}
export {
  WorkOrderDetailPage
};
