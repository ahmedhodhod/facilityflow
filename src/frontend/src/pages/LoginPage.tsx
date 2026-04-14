import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Shield, Wifi, Wrench, Zap } from "lucide-react";

const features = [
  {
    icon: Wrench,
    label: "Work Orders",
    desc: "Track hard & soft service jobs",
  },
  {
    icon: Zap,
    label: "Real-time Updates",
    desc: "Live status across your team",
  },
  {
    icon: Shield,
    label: "Secure Access",
    desc: "Identity-based authentication",
  },
  {
    icon: Wifi,
    label: "Field Ready",
    desc: "Optimized for gloves & low light",
  },
];

export function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === "logging-in";

  const handleLogin = async () => {
    try {
      await login();
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="login-page"
    >
      {/* Header bar */}
      <div className="bg-card border-b border-border px-6 py-4 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
          <Wrench
            className="w-4 h-4 text-primary-foreground"
            strokeWidth={2.5}
          />
        </div>
        <span className="font-display font-bold text-foreground text-lg tracking-tight">
          FieldOps
        </span>
      </div>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          {/* Logo large */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-20 h-20 bg-primary rounded-sm flex items-center justify-center mb-4 shadow-lg">
              <Wrench
                className="w-10 h-10 text-primary-foreground"
                strokeWidth={2}
              />
            </div>
            <h1 className="font-display font-bold text-foreground text-3xl mb-2 text-center">
              Facility Management
            </h1>
            <p className="field-text text-muted-foreground text-center text-base">
              Hard & soft services, unified. Built for the field.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-2 gap-3 mb-10">
            {features.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="card-elevated rounded-sm p-3 flex flex-col gap-1.5"
              >
                <Icon className="w-5 h-5 text-primary" strokeWidth={2} />
                <span className="font-display font-semibold text-foreground text-sm">
                  {label}
                </span>
                <span className="text-[11px] text-muted-foreground leading-tight">
                  {desc}
                </span>
              </div>
            ))}
          </div>

          {/* Login button */}
          <button
            type="button"
            className="btn-primary-field w-full flex items-center justify-center gap-3 text-lg rounded-sm"
            onClick={handleLogin}
            disabled={isLoggingIn}
            data-ocid="login-btn"
            aria-label="Sign in with Internet Identity"
          >
            {isLoggingIn ? (
              <>
                <span className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                Authenticating…
              </>
            ) : (
              <>
                <Shield className="w-5 h-5" strokeWidth={2} />
                Sign In with Internet Identity
              </>
            )}
          </button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Secure, decentralized identity. No passwords required.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-muted/40 border-t border-border px-6 py-4 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
