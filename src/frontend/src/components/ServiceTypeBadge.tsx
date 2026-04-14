import { ServiceCategory, ServiceType } from "../types";

interface ServiceTypeBadgeProps {
  serviceType: ServiceType;
  category?: ServiceCategory;
  className?: string;
}

const categoryLabels: Record<ServiceCategory, string> = {
  [ServiceCategory.hvac]: "HVAC",
  [ServiceCategory.plumbing]: "Plumbing",
  [ServiceCategory.electrical]: "Electrical",
  [ServiceCategory.fireSafety]: "Fire Safety",
  [ServiceCategory.cleaning]: "Cleaning",
  [ServiceCategory.grounds]: "Grounds",
  [ServiceCategory.security]: "Security",
  [ServiceCategory.catering]: "Catering",
};

const categoryIcons: Record<ServiceCategory, string> = {
  [ServiceCategory.hvac]: "❄️",
  [ServiceCategory.plumbing]: "🔧",
  [ServiceCategory.electrical]: "⚡",
  [ServiceCategory.fireSafety]: "🔥",
  [ServiceCategory.cleaning]: "🧹",
  [ServiceCategory.grounds]: "🌿",
  [ServiceCategory.security]: "🔒",
  [ServiceCategory.catering]: "🍽️",
};

export function ServiceTypeBadge({
  serviceType,
  category,
  className = "",
}: ServiceTypeBadgeProps) {
  const isHard = serviceType === ServiceType.hard;
  const label = category
    ? categoryLabels[category]
    : isHard
      ? "HARD SERVICES"
      : "SOFT SERVICES";
  const icon = category ? categoryIcons[category] : isHard ? "🔩" : "✨";

  return (
    <span
      className={`status-badge border ${
        isHard ? "service-badge-hard" : "service-badge-soft"
      } inline-flex items-center gap-1.5 ${className}`}
      data-ocid="service-type-badge"
    >
      <span role="img" aria-hidden="true">
        {icon}
      </span>
      {label}
    </span>
  );
}

export { categoryLabels, categoryIcons };
