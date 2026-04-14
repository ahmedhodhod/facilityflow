import { e as ServiceCategory, S as ServiceType, j as jsxRuntimeExports } from "./index-DLRoGmhg.js";
const categoryLabels = {
  [ServiceCategory.hvac]: "HVAC",
  [ServiceCategory.plumbing]: "Plumbing",
  [ServiceCategory.electrical]: "Electrical",
  [ServiceCategory.fireSafety]: "Fire Safety",
  [ServiceCategory.cleaning]: "Cleaning",
  [ServiceCategory.grounds]: "Grounds",
  [ServiceCategory.security]: "Security",
  [ServiceCategory.catering]: "Catering"
};
const categoryIcons = {
  [ServiceCategory.hvac]: "❄️",
  [ServiceCategory.plumbing]: "🔧",
  [ServiceCategory.electrical]: "⚡",
  [ServiceCategory.fireSafety]: "🔥",
  [ServiceCategory.cleaning]: "🧹",
  [ServiceCategory.grounds]: "🌿",
  [ServiceCategory.security]: "🔒",
  [ServiceCategory.catering]: "🍽️"
};
function ServiceTypeBadge({
  serviceType,
  category,
  className = ""
}) {
  const isHard = serviceType === ServiceType.hard;
  const label = category ? categoryLabels[category] : isHard ? "HARD SERVICES" : "SOFT SERVICES";
  const icon = category ? categoryIcons[category] : isHard ? "🔩" : "✨";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `status-badge border ${isHard ? "service-badge-hard" : "service-badge-soft"} inline-flex items-center gap-1.5 ${className}`,
      "data-ocid": "service-type-badge",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "img", "aria-hidden": "true", children: icon }),
        label
      ]
    }
  );
}
export {
  ServiceTypeBadge as S,
  categoryLabels as a,
  categoryIcons as c
};
