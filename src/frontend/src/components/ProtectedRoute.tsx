import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import type { ReactNode } from "react";
import { useCallerProfile } from "../hooks/useProfile";
import { useSaveCallerProfile } from "../hooks/useProfile";
import { LoginPage } from "../pages/LoginPage";
import { UserRole } from "../types";
import { LoadingState } from "./EmptyState";

interface ProtectedRouteProps {
  children: ReactNode;
}

function ProfileSetupModal({ onSave }: { onSave: (name: string) => void }) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (
      form.elements.namedItem("name") as HTMLInputElement
    ).value.trim();
    if (name) onSave(name);
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="card-elevated rounded-sm w-full max-w-sm p-6">
        <h2 className="font-display font-bold text-foreground text-xl mb-2">
          Set Up Your Profile
        </h2>
        <p className="field-text text-muted-foreground mb-6">
          Enter your name to get started with FieldOps.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="field-label block mb-2">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              minLength={2}
              placeholder="e.g. John Smith"
              className="w-full bg-input border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring touch-lg"
              data-ocid="profile-name-input"
            />
          </div>
          <button
            type="submit"
            className="btn-primary-field w-full rounded-sm justify-center flex"
            data-ocid="profile-save-btn"
          >
            Get Started
          </button>
        </form>
      </div>
    </div>
  );
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { identity, loginStatus } = useInternetIdentity();
  const isLoginSuccess = loginStatus === "success";
  const {
    data: userProfile,
    isLoading: profileLoading,
    isFetched,
  } = useCallerProfile();
  const saveProfile = useSaveCallerProfile();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  if (profileLoading || !isFetched) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingState message="Verifying identity..." />
      </div>
    );
  }

  const showProfileSetup =
    isLoginSuccess && !profileLoading && isFetched && userProfile === null;

  const handleSaveProfile = (name: string) => {
    if (!identity) return;
    saveProfile.mutate({
      id: identity.getPrincipal(),
      name,
      role: UserRole.technician,
      assignedWorkOrderIds: [],
    });
  };

  return (
    <>
      {showProfileSetup && <ProfileSetupModal onSave={handleSaveProfile} />}
      {children}
    </>
  );
}
