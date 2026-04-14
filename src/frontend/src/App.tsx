import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { LoadingState } from "./components/EmptyState";
import { ProtectedRoute } from "./components/ProtectedRoute";

// Lazy-loaded pages
const HomePage = lazy(() =>
  import("./pages/HomePage").then((m) => ({ default: m.HomePage })),
);
const WorkOrdersPage = lazy(() =>
  import("./pages/WorkOrdersPage").then((m) => ({ default: m.WorkOrdersPage })),
);
const WorkOrderDetailPage = lazy(() =>
  import("./pages/WorkOrderDetailPage").then((m) => ({
    default: m.WorkOrderDetailPage,
  })),
);
const AssetsPage = lazy(() =>
  import("./pages/AssetsPage").then((m) => ({ default: m.AssetsPage })),
);
const AssetDetailPage = lazy(() =>
  import("./pages/AssetDetailPage").then((m) => ({
    default: m.AssetDetailPage,
  })),
);
const MessagesPage = lazy(() =>
  import("./pages/MessagesPage").then((m) => ({ default: m.MessagesPage })),
);
const ProfilePage = lazy(() =>
  import("./pages/ProfilePage").then((m) => ({ default: m.ProfilePage })),
);

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <LoadingState />
    </div>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <ProtectedRoute>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </ProtectedRoute>
  ),
});

// Routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Navigate to="/home" />,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/home",
  component: () => <HomePage />,
});

const workOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/work-orders",
  component: () => <WorkOrdersPage />,
});

const workOrderDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/work-orders/$id",
  component: () => <WorkOrderDetailPage />,
});

const assetsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/assets",
  component: () => <AssetsPage />,
});

const assetDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/assets/$id",
  component: () => <AssetDetailPage />,
});

const messagesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/messages",
  component: () => <MessagesPage />,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => <ProfilePage />,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  homeRoute,
  workOrdersRoute,
  workOrderDetailRoute,
  assetsRoute,
  assetDetailRoute,
  messagesRoute,
  profileRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
