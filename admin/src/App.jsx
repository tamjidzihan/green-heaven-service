import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { api } from "./api";
import AdminLayout from "./components/AdminLayout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import QuotationsPage from "./pages/QuotationsPage";
import QuotationDetailsPage from "./pages/QuotationDetailsPage";

export default function App() {
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);
  const location = useLocation();

  useEffect(() => {
    let active = true;
    api("/api/v1/auth/me")
      .then((body) => {
        if (active) setAdmin(body.data.admin);
      })
      .catch(() => {
        if (active) setAdmin(null);
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [location.pathname]);

  if (checking) {
    return (
      <div className="app-loading" role="status">
        <img alt="" src="/greenheavenservice_logo.svg" />
        <span>Loading workspace…</span>
      </div>
    );
  }

  if (!admin) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={setAdmin} />} />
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
      </Route>
      <Route path="/login" element={<Navigate replace to="/" />} />
      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes>
  );
}
