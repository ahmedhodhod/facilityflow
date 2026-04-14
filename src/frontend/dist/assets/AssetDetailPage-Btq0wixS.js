import { c as createLucideIcon, f as useParams, u as useNavigate, j as jsxRuntimeExports, L as LoadingState, d as ErrorState, S as ServiceType, g as Wrench, E as EmptyState, e as ServiceCategory } from "./index-DLRoGmhg.js";
import { L as Layout, U as User } from "./Layout-BOjPecG-.js";
import { S as ServiceTypeBadge } from "./ServiceTypeBadge-DuFsJVbj.js";
import { b as useAsset } from "./useAssets-Hd0o0cPH.js";
import { M as MapPin, C as Clock } from "./map-pin-BwWkyvGJ.js";
import { C as CircleCheck } from "./circle-check-CWnR_FLT.js";
import { A as ArrowLeft } from "./arrow-left-BvL3Ie6F.js";
import "./clipboard-list-Cld_YgDz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode);
const HARD_CATEGORIES = /* @__PURE__ */ new Set([
  ServiceCategory.hvac,
  ServiceCategory.plumbing,
  ServiceCategory.electrical,
  ServiceCategory.fireSafety
]);
function formatDateTime(ts) {
  const d = new Date(Number(ts) / 1e6);
  return d.toLocaleString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString([], {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}
function AssetDetailPage() {
  const { id } = useParams({ from: "/assets/$id" });
  const navigate = useNavigate();
  const assetId = BigInt(id);
  const { data: asset, isLoading, isError, refetch } = useAsset(assetId);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { message: "Loading asset…" });
  if (isError || !asset)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorState, { message: "Could not load asset", onRetry: () => refetch() });
  const isHard = HARD_CATEGORIES.has(asset.category);
  const serviceType = isHard ? ServiceType.hard : ServiceType.soft;
  const sortedHistory = [...asset.serviceHistory].sort(
    (a, b) => Number(b.date) - Number(a.date)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: asset.name,
      subtitle: asset.assetCode,
      headerRight: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/assets" }),
          className: "p-2.5 rounded-sm hover:bg-muted transition-smooth",
          "aria-label": "Back to assets",
          "data-ocid": "back-btn",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
        }
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceTypeBadge, { serviceType, category: asset.category }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-sm p-4 mb-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "field-text", children: asset.location })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 flex items-start gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-muted-foreground shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "field-label block mb-0.5", children: "Last Serviced" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "field-text font-semibold", children: asset.lastServiceDate ? formatDate(asset.lastServiceDate) : "Never serviced" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "field-label", children: "Service Records:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-sm", children: asset.serviceHistory.length })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm", children: "Service History" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "field-label ml-auto", children: [
              sortedHistory.length,
              " records"
            ] })
          ] }),
          sortedHistory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: Calendar,
              title: "No service history",
              description: "Completed work orders for this asset will appear here."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-ocid": "service-history", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-[19px] top-0 bottom-0 w-px bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: sortedHistory.map((record, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative flex gap-3 pb-4",
                "data-ocid": `history-record-${i}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 shrink-0 mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-10 h-10 rounded-full flex items-center justify-center border-2 ${i === 0 ? "bg-primary border-primary text-primary-foreground" : "bg-card border-border text-muted-foreground"}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-4 h-4" })
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 card-elevated rounded-sm p-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "field-label text-[10px] truncate", children: formatDateTime(record.date) })
                      ] }),
                      i === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 status-badge bg-primary/10 text-primary border border-primary/20 text-[10px]", children: "Latest" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "flex items-center gap-1.5 mb-2 group",
                        onClick: () => navigate({
                          to: "/work-orders/$id",
                          params: { id: record.workOrderId.toString() }
                        }),
                        "data-ocid": `work-order-link-${record.workOrderId}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3.5 h-3.5 text-primary shrink-0" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-semibold text-primary text-xs underline underline-offset-2 group-hover:text-primary/80 transition-smooth", children: [
                            "Work Order #",
                            record.workOrderId.toString()
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground truncate", children: record.technicianId.toString() })
                    ] }),
                    record.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-foreground/80 text-xs leading-relaxed border-t border-border pt-2 mt-2", children: record.notes })
                  ] })
                ]
              },
              `${record.workOrderId}-${i}`
            )) })
          ] })
        ] })
      ]
    }
  );
}
export {
  AssetDetailPage
};
