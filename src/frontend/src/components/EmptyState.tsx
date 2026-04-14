import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
      data-ocid="empty-state"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="font-display font-semibold text-foreground text-lg mb-2">
        {title}
      </h3>
      <p className="field-text text-muted-foreground max-w-xs mb-6">
        {description}
      </p>
      {action && (
        <button
          type="button"
          className="btn-primary-field rounded-sm px-6"
          onClick={action.onClick}
          data-ocid="empty-state-cta"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}

export function LoadingState({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 gap-4">
      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="field-label">{message}</p>
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 px-6 text-center gap-4"
      data-ocid="error-state"
    >
      <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
        <span className="text-3xl">⚠️</span>
      </div>
      <div>
        <h3 className="font-display font-semibold text-foreground text-lg mb-1">
          Something went wrong
        </h3>
        <p className="field-text text-muted-foreground">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          className="btn-primary-field rounded-sm px-6"
          onClick={onRetry}
          data-ocid="error-retry"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
