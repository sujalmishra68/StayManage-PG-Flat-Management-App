import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/app-shell";

const DashboardPage = lazy(async () => ({
  default: (await import("./pages/dashboard-page")).DashboardPage,
}));
const StatusPage = lazy(async () => ({
  default: (await import("./pages/status-page")).StatusPage,
}));

function PageLoading() {
  return (
    <div className="rounded-2xl border border-border bg-white p-6 text-sm text-muted-foreground" role="status">
      Loading workspace...
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route
          index
          element={
            <Suspense fallback={<PageLoading />}>
              <DashboardPage />
            </Suspense>
          }
        />
        <Route
          path="status"
          element={
            <Suspense fallback={<PageLoading />}>
              <StatusPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<PageLoading />}>
              <DashboardPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
