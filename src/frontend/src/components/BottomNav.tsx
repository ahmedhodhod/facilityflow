import { Link, useRouterState } from "@tanstack/react-router";
import {
  ClipboardList,
  Database,
  Home,
  MessageSquare,
  User,
} from "lucide-react";

const navItems = [
  {
    to: "/home",
    icon: Home,
    label: "Home",
    ocid: "nav-home",
  },
  {
    to: "/work-orders",
    icon: ClipboardList,
    label: "Orders",
    ocid: "nav-work-orders",
  },
  {
    to: "/assets",
    icon: Database,
    label: "Assets",
    ocid: "nav-assets",
  },
  {
    to: "/messages",
    icon: MessageSquare,
    label: "Messages",
    ocid: "nav-messages",
  },
  {
    to: "/profile",
    icon: User,
    label: "Profile",
    ocid: "nav-profile",
  },
] as const;

export function BottomNav() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-area-inset-bottom"
      aria-label="Main navigation"
      data-ocid="bottom-nav"
    >
      <div className="flex items-stretch h-[56px] max-w-screen-sm mx-auto">
        {navItems.map(({ to, icon: Icon, label, ocid }) => {
          const isActive =
            currentPath === to || currentPath.startsWith(`${to}/`);
          return (
            <Link
              key={to}
              to={to}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset min-h-[56px] ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={ocid}
              aria-current={isActive ? "page" : undefined}
            >
              <div className="relative">
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 1.75} />
                {isActive && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full" />
                )}
              </div>
              <span className="text-[10px] font-display font-semibold tracking-wide leading-tight">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
