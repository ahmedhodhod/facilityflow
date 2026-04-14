import { useQRScanner } from "@caffeineai/qr-code";
import { useNavigate } from "@tanstack/react-router";
import {
  Box,
  Camera,
  CameraOff,
  Plus,
  Search,
  SwitchCamera,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EmptyState, ErrorState, LoadingState } from "../components/EmptyState";
import { Layout } from "../components/Layout";
import {
  ServiceTypeBadge,
  categoryLabels,
} from "../components/ServiceTypeBadge";
import { useAssets, useCreateAsset } from "../hooks/useAssets";
import { ServiceCategory, ServiceType } from "../types";
import type { CreateAssetInput } from "../types";

const ALL_CATEGORIES: ServiceCategory[] = [
  ServiceCategory.hvac,
  ServiceCategory.plumbing,
  ServiceCategory.electrical,
  ServiceCategory.fireSafety,
  ServiceCategory.cleaning,
  ServiceCategory.grounds,
  ServiceCategory.security,
  ServiceCategory.catering,
];

const HARD_CATEGORIES = new Set<ServiceCategory>([
  ServiceCategory.hvac,
  ServiceCategory.plumbing,
  ServiceCategory.electrical,
  ServiceCategory.fireSafety,
]);

/* ─── QR Scanner Modal ─────────────────────────────────────────────────── */
function QRScanModal({
  onResult,
  onClose,
}: {
  onResult: (code: string) => void;
  onClose: () => void;
}) {
  const {
    qrResults,
    isActive,
    isSupported,
    error,
    isLoading,
    canStartScanning,
    startScanning,
    stopScanning,
    switchCamera,
    videoRef,
    canvasRef,
  } = useQRScanner({
    facingMode: "environment",
    scanInterval: 150,
    maxResults: 3,
  });

  const handledRef = useRef(false);
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  useEffect(() => {
    startScanning();
    return () => {
      stopScanning();
    };
  }, [startScanning, stopScanning]);

  useEffect(() => {
    if (qrResults.length > 0 && !handledRef.current) {
      handledRef.current = true;
      onResult(qrResults[0].data);
    }
  }, [qrResults, onResult]);

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card shrink-0">
        <div>
          <h2 className="font-display font-bold text-foreground text-base">
            Scan Asset QR Code
          </h2>
          <p className="field-label mt-0.5">
            Point camera at QR code on the asset tag
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2.5 rounded-sm hover:bg-muted transition-smooth"
          aria-label="Close QR scanner"
          data-ocid="qr-close-btn"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Viewfinder */}
      <div className="flex-1 relative flex items-center justify-center bg-background overflow-hidden">
        {isSupported === false ? (
          <div className="flex flex-col items-center gap-3 text-center px-8">
            <CameraOff className="w-14 h-14 text-muted-foreground" />
            <p className="field-text text-muted-foreground">
              Camera not supported on this device
            </p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-3 text-center px-8">
            <CameraOff className="w-14 h-14 text-destructive" />
            <p className="field-text text-destructive">{error.message}</p>
            <button
              type="button"
              className="btn-primary-field rounded-sm px-6"
              onClick={startScanning}
              disabled={!canStartScanning}
              data-ocid="qr-retry-btn"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              playsInline
              muted
            />
            <canvas ref={canvasRef} className="hidden" />
            {/* Crosshair overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="relative w-56 h-56">
                {/* Corner brackets */}
                <span className="absolute top-0 left-0 w-6 h-6 border-t-[3px] border-l-[3px] border-primary" />
                <span className="absolute top-0 right-0 w-6 h-6 border-t-[3px] border-r-[3px] border-primary" />
                <span className="absolute bottom-0 left-0 w-6 h-6 border-b-[3px] border-l-[3px] border-primary" />
                <span className="absolute bottom-0 right-0 w-6 h-6 border-b-[3px] border-r-[3px] border-primary" />
                {/* Scan line */}
                <div className="absolute left-2 right-2 top-1/2 h-px bg-primary/60" />
              </div>
            </div>
            {isLoading && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-sm px-4 py-1.5 rounded-sm text-xs font-display font-semibold">
                Initialising camera…
              </div>
            )}
          </>
        )}
      </div>

      {/* Controls */}
      <div className="shrink-0 px-4 py-3 bg-card border-t border-border flex gap-3">
        {!isActive ? (
          <button
            type="button"
            className="btn-primary-field flex-1 rounded-sm flex items-center justify-center gap-2 disabled:opacity-50"
            onClick={startScanning}
            disabled={!canStartScanning || isLoading}
            data-ocid="qr-start-btn"
          >
            <Camera className="w-4 h-4" />
            Start Scanning
          </button>
        ) : (
          <button
            type="button"
            className="flex-1 touch-lg rounded-sm font-display font-semibold text-sm bg-muted text-foreground flex items-center justify-center transition-smooth"
            onClick={stopScanning}
            data-ocid="qr-stop-btn"
          >
            Stop
          </button>
        )}
        {isMobile && (
          <button
            type="button"
            className="touch-lg px-4 rounded-sm bg-muted text-muted-foreground flex items-center justify-center transition-smooth hover:text-foreground disabled:opacity-40"
            onClick={switchCamera}
            disabled={isLoading || !isActive}
            aria-label="Switch camera"
            data-ocid="qr-switch-camera-btn"
          >
            <SwitchCamera className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── Create Asset Modal ────────────────────────────────────────────────── */
function CreateAssetModal({
  prefillCode,
  onClose,
}: {
  prefillCode?: string;
  onClose: () => void;
}) {
  const createAsset = useCreateAsset();
  const [form, setForm] = useState<CreateAssetInput>({
    name: "",
    assetCode: prefillCode ?? "",
    location: "",
    category: ServiceCategory.hvac,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.assetCode || !form.location) return;
    createAsset.mutate(form, { onSuccess: onClose });
  };

  const inputCls =
    "w-full bg-input border border-border rounded-sm px-3 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm min-h-[48px]";

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="card-elevated rounded-t-lg sm:rounded-sm w-full max-w-lg max-h-[92vh] overflow-y-auto"
        data-ocid="create-asset-modal"
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-display font-bold text-foreground text-lg">
            {prefillCode ? "Register Scanned Asset" : "New Asset"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-sm hover:bg-muted transition-smooth"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {prefillCode && (
          <div className="mx-4 mt-4 px-3 py-2.5 bg-primary/10 border border-primary/30 rounded-sm flex items-center gap-2">
            <Camera className="w-4 h-4 text-primary shrink-0" />
            <p className="field-text text-primary text-xs">
              QR code scanned — asset code pre-filled
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label htmlFor="asset-name" className="field-label block mb-1.5">
              Asset Name *
            </label>
            <input
              id="asset-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className={inputCls}
              placeholder="e.g. Chiller Unit #3"
              data-ocid="create-asset-name"
            />
          </div>

          <div>
            <label htmlFor="asset-code" className="field-label block mb-1.5">
              Asset Code *
            </label>
            <input
              id="asset-code"
              type="text"
              required
              value={form.assetCode}
              onChange={(e) =>
                setForm((f) => ({ ...f, assetCode: e.target.value }))
              }
              className={`${inputCls} font-mono`}
              placeholder="e.g. HVAC-B3-007"
              data-ocid="create-asset-code"
            />
          </div>

          <div>
            <label
              htmlFor="asset-location"
              className="field-label block mb-1.5"
            >
              Location *
            </label>
            <input
              id="asset-location"
              type="text"
              required
              value={form.location}
              onChange={(e) =>
                setForm((f) => ({ ...f, location: e.target.value }))
              }
              className={inputCls}
              placeholder="e.g. Rooftop, Block B"
              data-ocid="create-asset-location"
            />
          </div>

          <div>
            <label
              htmlFor="asset-category"
              className="field-label block mb-1.5"
            >
              Category
            </label>
            <select
              id="asset-category"
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  category: e.target.value as ServiceCategory,
                }))
              }
              className={inputCls}
              data-ocid="create-asset-category"
            >
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {categoryLabels[cat]}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={createAsset.isPending}
            className="btn-primary-field w-full rounded-sm flex items-center justify-center gap-2 disabled:opacity-50"
            data-ocid="create-asset-submit"
          >
            {createAsset.isPending ? "Saving…" : "Create Asset"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ─── Assets Page ───────────────────────────────────────────────────────── */
export function AssetsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<ServiceCategory | "all">(
    "all",
  );
  const [showCreate, setShowCreate] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [prefillCode, setPrefillCode] = useState<string | undefined>();

  const { data: assets, isLoading, isError, refetch } = useAssets();

  const filtered = (assets ?? []).filter((a) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.location.toLowerCase().includes(q) ||
      a.assetCode.toLowerCase().includes(q);
    const matchCat = categoryFilter === "all" || a.category === categoryFilter;
    return matchSearch && matchCat;
  });

  function handleQRResult(code: string) {
    setShowQR(false);
    const match = (assets ?? []).find((a) => a.assetCode === code);
    if (match) {
      navigate({ to: "/assets/$id", params: { id: match.id.toString() } });
    } else {
      setPrefillCode(code);
      setShowCreate(true);
    }
  }

  const formatDate = (ts?: bigint) =>
    ts
      ? new Date(Number(ts) / 1_000_000).toLocaleDateString([], {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : null;

  return (
    <Layout
      title="Assets"
      subtitle={`${filtered.length} assets`}
      headerRight={
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-2.5 rounded-sm bg-muted hover:bg-muted/80 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setShowQR(true)}
            aria-label="Scan QR code"
            data-ocid="qr-scan-btn"
          >
            <Camera className="w-5 h-5 text-foreground" />
          </button>
          <button
            type="button"
            className="btn-primary-field !py-2 !px-3 rounded-sm flex items-center gap-1.5 text-sm"
            onClick={() => {
              setPrefillCode(undefined);
              setShowCreate(true);
            }}
            aria-label="Add new asset"
            data-ocid="create-asset-btn"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            New
          </button>
        </div>
      }
    >
      {showQR && (
        <QRScanModal
          onResult={handleQRResult}
          onClose={() => setShowQR(false)}
        />
      )}
      {showCreate && (
        <CreateAssetModal
          prefillCode={prefillCode}
          onClose={() => {
            setShowCreate(false);
            setPrefillCode(undefined);
          }}
        />
      )}

      {/* Search */}
      <div className="relative mb-3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <input
          type="search"
          placeholder="Search name, code or location…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-input border border-border rounded-sm pl-9 pr-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          data-ocid="assets-search"
        />
      </div>

      {/* Category filter chips */}
      <div
        className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none"
        data-ocid="assets-filter"
      >
        {(["all", ...ALL_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`shrink-0 px-3 py-1.5 rounded-sm text-xs font-display font-semibold border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              categoryFilter === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
            }`}
            data-ocid={`filter-${cat}`}
          >
            {cat === "all" ? "All" : categoryLabels[cat]}
          </button>
        ))}
      </div>

      {/* Content */}
      {isLoading ? (
        <LoadingState message="Loading assets…" />
      ) : isError ? (
        <ErrorState message="Failed to load assets" onRetry={() => refetch()} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Box}
          title="No assets found"
          description={
            search || categoryFilter !== "all"
              ? "Try adjusting your search or filter."
              : "Add your first asset or scan a QR code to get started."
          }
          action={
            !search && categoryFilter === "all"
              ? {
                  label: "Add Asset",
                  onClick: () => setShowCreate(true),
                }
              : undefined
          }
        />
      ) : (
        <div className="space-y-3" data-ocid="assets-list">
          {filtered.map((asset) => {
            const isHard = HARD_CATEGORIES.has(asset.category);
            const lastService = formatDate(asset.lastServiceDate);

            return (
              <button
                key={asset.id.toString()}
                type="button"
                className="w-full text-left card-elevated rounded-sm overflow-hidden flex items-stretch transition-smooth hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() =>
                  navigate({
                    to: "/assets/$id",
                    params: { id: asset.id.toString() },
                  })
                }
                data-ocid={`asset-row-${asset.id}`}
              >
                {/* Color accent bar */}
                <div
                  className={`w-1 shrink-0 ${isHard ? "bg-destructive/70" : "bg-primary/60"}`}
                />
                <div className="flex-1 p-4 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="font-display font-semibold text-foreground text-sm leading-snug truncate">
                      {asset.name}
                    </h3>
                    <ServiceTypeBadge
                      serviceType={isHard ? ServiceType.hard : ServiceType.soft}
                      category={asset.category}
                    />
                  </div>
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <span className="font-mono text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-sm">
                      {asset.assetCode}
                    </span>
                    <span className="field-text text-muted-foreground text-xs truncate">
                      📍 {asset.location}
                    </span>
                  </div>
                  <p className="field-label text-[10px]">
                    {lastService
                      ? `Last service: ${lastService}`
                      : "Never serviced"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </Layout>
  );
}
