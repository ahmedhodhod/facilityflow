import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  User,
  Wrench,
} from "lucide-react";
import { EmptyState, ErrorState, LoadingState } from "../components/EmptyState";
import { Layout } from "../components/Layout";
import { ServiceTypeBadge } from "../components/ServiceTypeBadge";
import { useAsset } from "../hooks/useAssets";
import { ServiceCategory, ServiceType } from "../types";

const HARD_CATEGORIES = new Set<ServiceCategory>([
  ServiceCategory.hvac,
  ServiceCategory.plumbing,
  ServiceCategory.electrical,
  ServiceCategory.fireSafety,
]);

function formatDateTime(ts: bigint) {
  const d = new Date(Number(ts) / 1_000_000);
  return d.toLocaleString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString([], {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function AssetDetailPage() {
  const { id } = useParams({ from: "/assets/$id" });
  const navigate = useNavigate();
  const assetId = BigInt(id);
  const { data: asset, isLoading, isError, refetch } = useAsset(assetId);

  if (isLoading) return <LoadingState message="Loading asset…" />;
  if (isError || !asset)
    return (
      <ErrorState message="Could not load asset" onRetry={() => refetch()} />
    );

  const isHard = HARD_CATEGORIES.has(asset.category);
  const serviceType = isHard ? ServiceType.hard : ServiceType.soft;
  const sortedHistory = [...asset.serviceHistory].sort(
    (a, b) => Number(b.date) - Number(a.date),
  );

  return (
    <Layout
      title={asset.name}
      subtitle={asset.assetCode}
      headerRight={
        <button
          type="button"
          onClick={() => navigate({ to: "/assets" })}
          className="p-2.5 rounded-sm hover:bg-muted transition-smooth"
          aria-label="Back to assets"
          data-ocid="back-btn"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      }
    >
      {/* Badge */}
      <div className="mb-4">
        <ServiceTypeBadge serviceType={serviceType} category={asset.category} />
      </div>

      {/* Info card */}
      <div className="card-elevated rounded-sm p-4 mb-4 space-y-3">
        <div className="flex items-center gap-2.5">
          <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
          <span className="field-text">{asset.location}</span>
        </div>

        <div className="border-t border-border pt-3 flex items-start gap-2.5">
          <Clock className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
          <div>
            <span className="field-label block mb-0.5">Last Serviced</span>
            <span className="field-text font-semibold">
              {asset.lastServiceDate
                ? formatDate(asset.lastServiceDate)
                : "Never serviced"}
            </span>
          </div>
        </div>

        <div className="border-t border-border pt-3 flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-muted-foreground shrink-0" />
          <div className="flex items-center gap-1.5">
            <span className="field-label">Service Records:</span>
            <span className="font-display font-bold text-foreground text-sm">
              {asset.serviceHistory.length}
            </span>
          </div>
        </div>
      </div>

      {/* Service history timeline */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Wrench className="w-4 h-4 text-muted-foreground" />
          <h2 className="font-display font-semibold text-foreground text-sm">
            Service History
          </h2>
          <span className="field-label ml-auto">
            {sortedHistory.length} records
          </span>
        </div>

        {sortedHistory.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No service history"
            description="Completed work orders for this asset will appear here."
          />
        ) : (
          <div className="relative" data-ocid="service-history">
            {/* Vertical timeline spine */}
            <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

            <div className="space-y-1">
              {sortedHistory.map((record, i) => (
                <div
                  key={`${record.workOrderId}-${i}`}
                  className="relative flex gap-3 pb-4"
                  data-ocid={`history-record-${i}`}
                >
                  {/* Timeline dot */}
                  <div className="relative z-10 shrink-0 mt-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                        i === 0
                          ? "bg-primary border-primary text-primary-foreground"
                          : "bg-card border-border text-muted-foreground"
                      }`}
                    >
                      <Wrench className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 min-w-0 card-elevated rounded-sm p-3">
                    {/* Date + Work Order ID */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                        <span className="field-label text-[10px] truncate">
                          {formatDateTime(record.date)}
                        </span>
                      </div>
                      {i === 0 && (
                        <span className="shrink-0 status-badge bg-primary/10 text-primary border border-primary/20 text-[10px]">
                          Latest
                        </span>
                      )}
                    </div>

                    {/* Work order link */}
                    <button
                      type="button"
                      className="flex items-center gap-1.5 mb-2 group"
                      onClick={() =>
                        navigate({
                          to: "/work-orders/$id",
                          params: { id: record.workOrderId.toString() },
                        })
                      }
                      data-ocid={`work-order-link-${record.workOrderId}`}
                    >
                      <FileText className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="font-display font-semibold text-primary text-xs underline underline-offset-2 group-hover:text-primary/80 transition-smooth">
                        Work Order #{record.workOrderId.toString()}
                      </span>
                    </button>

                    {/* Technician */}
                    <div className="flex items-center gap-1.5 mb-2">
                      <User className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                      <span className="font-mono text-[10px] text-muted-foreground truncate">
                        {record.technicianId.toString()}
                      </span>
                    </div>

                    {/* Notes */}
                    {record.notes && (
                      <p className="field-text text-foreground/80 text-xs leading-relaxed border-t border-border pt-2 mt-2">
                        {record.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
