import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, o as useInternetIdentity, k as useQueryClient, n as useCallerProfile, p as useIsAdmin, q as useSaveCallerProfile, L as LoadingState, s as Shield, U as UserRole, W as WorkOrderStatus } from "./index-DLRoGmhg.js";
import { c as cn, B as Button } from "./button-CFmoxR24.js";
import { P as Primitive, L as Label, I as Input } from "./label-CI-w6yNk.js";
import { L as Layout, U as User } from "./Layout-BOjPecG-.js";
import { u as useWorkOrders } from "./useWorkOrders-CcoKnW9u.js";
import { X } from "./x-BJBGjmzJ.js";
import { C as ClipboardList } from "./clipboard-list-Cld_YgDz.js";
import { C as CircleCheck } from "./circle-check-CWnR_FLT.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
const ROLE_LABELS = {
  [UserRole.admin]: "Admin",
  [UserRole.supervisor]: "Supervisor",
  [UserRole.technician]: "Technician",
  [UserRole.requester]: "Requester"
};
const ROLE_COLORS = {
  [UserRole.admin]: "bg-destructive/15 text-destructive border-destructive/30",
  [UserRole.supervisor]: "bg-primary/15 text-primary border-primary/30",
  [UserRole.technician]: "bg-secondary/15 text-secondary border-secondary/30",
  [UserRole.requester]: "bg-accent/15 text-accent-foreground border-accent/30"
};
const STATUS_META = {
  [WorkOrderStatus.inProgress]: {
    label: "In Progress",
    colorClass: "bg-primary/15 text-primary"
  },
  [WorkOrderStatus.pending]: {
    label: "Pending",
    colorClass: "bg-accent/15 text-accent-foreground"
  },
  [WorkOrderStatus.completed]: {
    label: "Completed",
    colorClass: "bg-secondary/15 text-secondary"
  },
  [WorkOrderStatus.cancelled]: {
    label: "Cancelled",
    colorClass: "bg-muted text-muted-foreground"
  }
};
const ROLE_OPTIONS = [
  UserRole.technician,
  UserRole.supervisor,
  UserRole.requester,
  UserRole.admin
];
const STATUS_ORDER = [
  WorkOrderStatus.inProgress,
  WorkOrderStatus.pending,
  WorkOrderStatus.completed,
  WorkOrderStatus.cancelled
];
function truncatePrincipal(p) {
  if (p.length <= 24) return p;
  return `${p.slice(0, 12)}…${p.slice(-8)}`;
}
function EditProfileForm({
  currentName,
  currentRole,
  isAdminUser,
  isPending,
  onSave,
  onCancel
}) {
  const [name, setName] = reactExports.useState(currentName);
  const [role, setRole] = reactExports.useState(currentRole);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) onSave(name.trim(), role);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "card-elevated rounded-sm overflow-hidden",
      "data-ocid": "profile-edit-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 flex items-center gap-2 border-b border-border bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm", children: "Edit Profile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onCancel,
              "aria-label": "Cancel editing",
              className: "ml-auto p-1 rounded-sm hover:bg-muted transition-smooth text-muted-foreground",
              "data-ocid": "edit-cancel-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-name", className: "field-label", children: "Display Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "edit-name",
                value: name,
                onChange: (e) => setName(e.target.value),
                minLength: 2,
                required: true,
                placeholder: "Your full name",
                className: "touch-lg bg-input border-border text-foreground placeholder:text-muted-foreground",
                "data-ocid": "edit-name-input"
              }
            )
          ] }),
          isAdminUser && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-role", className: "field-label", children: "Role" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "edit-role",
                value: role,
                onChange: (e) => setRole(e.target.value),
                className: "w-full bg-input border border-border rounded-sm px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-ring touch-lg",
                "data-ocid": "edit-role-select",
                children: ROLE_OPTIONS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: r, children: ROLE_LABELS[r] }, r))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              disabled: isPending || !name.trim(),
              className: "w-full btn-primary-field rounded-sm",
              "data-ocid": "edit-save-btn",
              children: isPending ? "Saving…" : "Save Changes"
            }
          )
        ] })
      ]
    }
  );
}
function WorkOrderStats({ assignedIds, allOrders }) {
  const assignedSet = new Set(assignedIds.map(String));
  const myOrders = allOrders.filter((wo) => assignedSet.has(String(wo.id)));
  const counts = myOrders.reduce(
    (acc, wo) => {
      acc[wo.status] = (acc[wo.status] ?? 0) + 1;
      return acc;
    },
    {}
  );
  const hasAny = STATUS_ORDER.some((s) => (counts[s] ?? 0) > 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "card-elevated rounded-sm overflow-hidden",
      "data-ocid": "profile-workorders",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 flex items-center gap-2 border-b border-border bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm", children: "My Work Orders" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "ml-auto font-mono text-xs font-semibold bg-primary/15 text-primary px-2 py-0.5 rounded-sm",
              "data-ocid": "workorder-count",
              children: myOrders.length
            }
          )
        ] }),
        !hasAny ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-muted-foreground", children: "No work orders assigned yet" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: STATUS_ORDER.map((status) => {
          const count = counts[status] ?? 0;
          if (count === 0) return null;
          const meta = STATUS_META[status];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "px-4 py-3 flex items-center gap-3",
              "data-ocid": `wo-status-${status}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `status-badge ${meta.colorClass}`, children: meta.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold text-foreground ml-auto", children: count })
              ]
            },
            status
          );
        }) })
      ]
    }
  );
}
function ProfilePage() {
  const { identity, clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: profile, isLoading: profileLoading } = useCallerProfile();
  const { data: allOrders = [] } = useWorkOrders();
  const { data: isAdmin = false } = useIsAdmin();
  const saveProfile = useSaveCallerProfile();
  const [editing, setEditing] = reactExports.useState(false);
  const principalStr = (identity == null ? void 0 : identity.getPrincipal().toText()) ?? "";
  const handleSave = (name, role) => {
    if (!identity || !profile) return;
    saveProfile.mutate(
      {
        id: identity.getPrincipal(),
        name,
        role,
        assignedWorkOrderIds: profile.assignedWorkOrderIds
      },
      { onSuccess: () => setEditing(false) }
    );
  };
  const handleLogout = () => {
    clear();
    queryClient.clear();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Profile", subtitle: "Account & Settings", children: profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { message: "Loading profile…" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pb-6", children: [
    profile ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-elevated rounded-sm overflow-hidden",
        "data-ocid": "profile-identity-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-5 pb-3 flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary text-2xl select-none", children: profile.name.charAt(0).toUpperCase() }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 pt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display font-bold text-foreground text-lg truncate",
                  "data-ocid": "profile-name",
                  children: profile.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `status-badge mt-1.5 border ${ROLE_COLORS[profile.role]}`,
                  "data-ocid": "profile-role-badge",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3 inline mr-1 align-middle" }),
                    ROLE_LABELS[profile.role]
                  ]
                }
              )
            ] }),
            !editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setEditing(true),
                "aria-label": "Edit profile",
                className: "p-2 rounded-sm hover:bg-muted transition-smooth text-muted-foreground mt-1",
                "data-ocid": "profile-edit-toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mx-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-muted-foreground shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label mb-0.5", children: "Principal ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-mono text-xs text-muted-foreground break-all select-all leading-relaxed",
                  title: principalStr,
                  "data-ocid": "profile-principal",
                  children: truncatePrincipal(principalStr)
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "field-text text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: profile.assignedWorkOrderIds.length }),
              " ",
              "work order",
              profile.assignedWorkOrderIds.length !== 1 ? "s" : "",
              " ",
              "assigned"
            ] })
          ] })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "card-elevated rounded-sm p-6 text-center",
        "data-ocid": "profile-missing",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-muted-foreground", children: "Profile not found. Contact your administrator." })
      }
    ),
    editing && profile && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditProfileForm,
      {
        currentName: profile.name,
        currentRole: profile.role,
        isAdminUser: isAdmin,
        isPending: saveProfile.isPending,
        onSave: handleSave,
        onCancel: () => setEditing(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      WorkOrderStats,
      {
        assignedIds: (profile == null ? void 0 : profile.assignedWorkOrderIds) ?? [],
        allOrders
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        variant: "destructive",
        className: "w-full touch-lg rounded-sm font-display font-semibold",
        onClick: handleLogout,
        "data-ocid": "profile-logout-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4 mr-2" }),
          "Sign Out"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-elevated rounded-sm px-4 py-3 flex items-center gap-3",
        "data-ocid": "app-version-info",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text font-semibold text-foreground", children: "FieldOps" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label", children: "Version 1.0.0 · Internet Computer" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground/70 pt-1", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ".",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : ""
          )}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "underline hover:text-primary transition-colors duration-200",
          children: "Built with caffeine.ai"
        }
      )
    ] })
  ] }) });
}
export {
  ProfilePage
};
