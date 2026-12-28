import { useEffect, useRef, useState } from "react";
import { LayoutDashboard, LogOut, Menu, ReceiptText, X } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useToast } from "../hooks/useToast";

export default function AdminLayout({ admin, onLogout }) {
  const toast = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 900px)").matches : false,
  );
  const [apiHealth, setApiHealth] = useState("checking");
  const sidebarRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpenRef = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const handleChange = (event) => {
      setIsMobileViewport(event.matches);
      if (!event.matches) setMobileOpen(false);
    };
    setIsMobileViewport(mq.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();

      const focusableSelector =
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

      const handleKeyDown = (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          setMobileOpen(false);
          return;
        }
        if (event.key !== "Tab" || !sidebarRef.current) return;
        const focusables = Array.from(sidebarRef.current.querySelectorAll(focusableSelector));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
    return undefined;
  }, [mobileOpen]);

  useEffect(() => {
    let active = true;
    const checkHealth = async () => {
      try {
        const res = await fetch("/api/health", { credentials: "include" });
        if (active) setApiHealth(res.ok ? "online" : "offline");
      } catch {
        if (active) setApiHealth("offline");
      }
    };
    checkHealth();
    const timer = window.setInterval(checkHealth, 60000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  async function logout() {
    await api("/api/v1/auth/logout", { method: "POST" }).catch(() => {});
    toast.info("You have been signed out.", { title: "Signed out" });
    onLogout();
    navigate("/login", { replace: true });
  }

  const sidebarHiddenOnMobile = isMobileViewport && !mobileOpen;
  const statusLabel =
    apiHealth === "online"
      ? "API online"
      : apiHealth === "offline"
        ? "API unreachable"
        : "Checking API…";

  return (
    <div className="admin-shell">
      <aside
        aria-hidden={sidebarHiddenOnMobile ? "true" : undefined}
        className={`admin-sidebar${mobileOpen ? " admin-sidebar--open" : ""}`}
        id="admin-sidebar"
        inert={sidebarHiddenOnMobile ? "" : undefined}
        ref={sidebarRef}
      >
        <div className="admin-brand">
          <img alt="" src="/greenheavenservice_logo.svg" />
          <div>
            <strong>Green Heaven</strong>
            <span>Administration</span>
          </div>
          <button
            aria-label="Close navigation menu"
            className="icon-button sidebar-close"
            onClick={() => setMobileOpen(false)}
            ref={closeButtonRef}
            type="button"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        <nav aria-label="Admin navigation" className="admin-nav">
          <NavLink end onClick={() => setMobileOpen(false)} to="/">
            <LayoutDashboard aria-hidden="true" size={18} /> Overview
          </NavLink>
          <NavLink onClick={() => setMobileOpen(false)} to="/quotations">
            <ReceiptText aria-hidden="true" size={18} /> Quotations
          </NavLink>
        </nav>
        <div className="sidebar-account">
          <div className="sidebar-identity">
            <span aria-hidden="true" className="avatar">
              {admin.name?.charAt(0)?.toUpperCase() || "A"}
            </span>
            <span>
              <strong>{admin.name}</strong>
              <small>{admin.email}</small>
            </span>
          </div>
          <button className="logout-button" onClick={logout} type="button">
            <LogOut aria-hidden="true" size={16} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
      {mobileOpen && (
        <button
          aria-label="Dismiss navigation menu"
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
          type="button"
        />
      )}
      <div className="admin-main">
        <header className="admin-topbar">
          <button
            aria-controls="admin-sidebar"
            aria-expanded={mobileOpen}
            aria-label="Open navigation menu"
            className="icon-button mobile-menu"
            onClick={() => setMobileOpen(true)}
            ref={menuButtonRef}
            type="button"
          >
            <Menu aria-hidden="true" size={21} />
          </button>
          <div>
            <span>Green Heaven Service</span>
            <strong>Quotation Management</strong>
          </div>
          <span
            aria-label={statusLabel}
            className={`topbar-status topbar-status--${apiHealth}`}
            role="status"
          >
            <i aria-hidden="true" /> {statusLabel}
          </span>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
