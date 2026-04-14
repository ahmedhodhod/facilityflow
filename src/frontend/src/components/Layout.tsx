import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  headerRight?: ReactNode;
  hideNav?: boolean;
  noPadding?: boolean;
}

export function Layout({
  children,
  title,
  subtitle,
  headerRight,
  hideNav = false,
  noPadding = false,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      {(title || subtitle || headerRight) && (
        <header className="bg-card border-b border-border sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-3 px-4 h-14 max-w-screen-sm mx-auto">
            <div className="flex-1 min-w-0">
              {title && (
                <h1 className="font-display font-bold text-foreground text-base leading-tight truncate">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="field-label leading-tight truncate">{subtitle}</p>
              )}
            </div>
            {headerRight && (
              <div className="shrink-0 flex items-center gap-2">
                {headerRight}
              </div>
            )}
          </div>
        </header>
      )}

      {/* Main content */}
      <main
        className={`flex-1 max-w-screen-sm mx-auto w-full ${
          !hideNav ? "pb-[72px]" : ""
        } ${noPadding ? "" : "px-4 py-4"}`}
      >
        {children}
      </main>

      {/* Bottom Navigation */}
      {!hideNav && <BottomNav />}

      {/* Footer branding */}
      <footer className="text-center py-3 text-xs text-muted-foreground bg-muted/40 border-t border-border">
        <p>
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            className="underline hover:text-foreground transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
