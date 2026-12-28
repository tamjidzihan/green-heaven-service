import { useCallback, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { api } from "./api";
import AdminLayout from "./components/AdminLayout";
import AuthLayout from "./components/auth/AuthLayout";
import ErrorBoundary from "./components/ErrorBoundary";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import QuotationsPage from "./pages/QuotationsPage";
import QuotationDetailsPage from "./pages/QuotationDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";

function useRouteTitle(admin) {
  const { pathname } = useLocation();

  useEffect(() => {
    const base = "Green Heaven Service Admin";
    if (!admin && pathname === "/login") {
      document.title = `Sign In | ${base}`;
    } else if (pathname === "/") {
      document.title = `Overview | ${base}`;
    } else if (pathname === "/quotations") {
      document.title = `Quotations | ${base}`;
    } else if (pathname.startsWith("/quotations/")) {
      document.title = `Quotation Details | ${base}`;
    } else {
      document.title = `Page Not Found | ${base}`;
    }
  }, [admin, pathname]);
}

function AppRoutes() {
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);
  const [connectionError, setConnectionError] = useState("");

  useRouteTitle(admin);

  const verifySession = useCallback(async () => {
    setChecking(true);
    setConnectionError("");
    try {
      const body = await api("/api/v1/auth/me");
      setAdmin(body.data.admin);
    } catch (error) {
      if (error.status === 401 || error.status === 403) {
        setAdmin(null);
      } else {
        setConnectionError(
          error.message || "Unable to verify your session right now. Please try again.",
        );
      }
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  if (checking) {
    return (
      <div className="app-loading" role="status">
        <img alt="" src="/greenheavenservice_logo.svg" />
        <span>Loading workspace…</span>
      </div>
    );
  }

  if (connectionError && !admin) {
    return (
      <main className="status-screen" role="alert">
        <div className="status-panel">
          <img alt="" src="/greenheavenservice_logo.svg" />
          <h1>Connection unavailable</h1>
          <p>{connectionError}</p>
          <button className="primary-button" onClick={verifySession} type="button">
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (!admin) {
    return (
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage onLogin={setAdmin} />} />
        </Route>
        <Route path="*" element={<Navigate replace to="/login" />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route element={<AdminLayout admin={admin} onLogout={() => setAdmin(null)} />}>
        <Route index element={<DashboardPage />} />
        <Route path="/quotations" element={<QuotationsPage />} />
        <Route path="/quotations/:id" element={<QuotationDetailsPage />} />
        <Route path="/login" element={<Navigate replace to="/" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppRoutes />
    </ErrorBoundary>
  );
}
