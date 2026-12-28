import { useState } from "react";
import { LayoutDashboard, LogOut, Menu, ReceiptText, X } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { api } from "../api";

export default function AdminLayout({ admin, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  async function logout() {
    await api("/api/v1/auth/logout", { method: "POST" }).catch(() => {});
    onLogout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar${mobileOpen ? " admin-sidebar--open" : ""}`}>
        <div className="admin-brand">
          <img alt="" src="/greenheavenservice_logo.svg" />
          <div>
            <strong>Green Heaven</strong>
            <span>Administration</span>
          </div>
          <button
            aria-label="Close navigation"
            className="icon-button sidebar-close"
            onClick={() => setMobileOpen(false)}
            type="button"
          >
            <X size={20} />
          </button>
        </div>
        <nav aria-label="Admin navigation" className="admin-nav">
          <NavLink end onClick={() => setMobileOpen(false)} to="/">
            <LayoutDashboard size={18} /> Overview
          </NavLink>
          <NavLink onClick={() => setMobileOpen(false)} to="/quotations">
            <ReceiptText size={18} /> Quotations
          </NavLink>
        </nav>
        <button className="sidebar-user" onClick={logout} type="button">
          <span className="avatar">{admin.name?.charAt(0)?.toUpperCase() || "A"}</span>
          <span>
            <strong>{admin.name}</strong>
            <small>{admin.email}</small>
          </span>
          <LogOut aria-hidden="true" size={17} />
        </button>
      </aside>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
          type="button"
        />
      )}
      <div className="admin-main">
        <header className="admin-topbar">
          <button
            aria-label="Open navigation"
            className="icon-button mobile-menu"
            onClick={() => setMobileOpen(true)}
            type="button"
          >
            <Menu size={21} />
          </button>
          <div>
            <span>Green Heaven Service</span>
            <strong>Quotation Management</strong>
          </div>
          <span className="topbar-status"><i /> System online</span>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
