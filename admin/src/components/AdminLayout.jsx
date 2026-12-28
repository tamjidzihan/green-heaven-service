import { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  ReceiptText,
  X,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { api, resolveApiUrl } from "../api";
import { company } from "../data/company";
import { useToast } from "../hooks/useToast";

function getTopbarMeta(pathname) {
  if (pathname === "/") {
    return { parent: null, current: "Overview" };
  }
  if (pathname === "/quotations") {
    return { parent: null, current: "Quotations" };
  }
  if (pathname.startsWith("/quotations/")) {
    return {
      parent: { label: "Quotations", to: "/quotations" },
      current: "Request details",
    };
  }
  return { parent: null, current: "Page not found" };
}

export default function AdminLayout({ admin, onLogout }) {
  const toast = useToast();
  const location = useLocation();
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
        const res = await fetch(resolveApiUrl("/api/health"), { credentials: "include" });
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
  const topbarMeta = getTopbarMeta(location.pathname);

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
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <div className="admin-sidebar-body">
          <nav aria-label="Admin workspace" className="admin-nav">
            <p className="admin-nav-label">Operations</p>
            <NavLink end onClick={() => setMobileOpen(false)} to="/">
              <LayoutDashboard aria-hidden="true" size={17} /> Overview
            </NavLink>
            <NavLink onClick={() => setMobileOpen(false)} to="/quotations">
              <ReceiptText aria-hidden="true" size={17} /> Quotations
            </NavLink>
          </nav>

          <nav aria-label="Quick links" className="admin-nav admin-nav--secondary">
            <p className="admin-nav-label">Links</p>
            <a href={company.websiteUrl} rel="noopener noreferrer" target="_blank">
              <ExternalLink aria-hidden="true" size={16} /> Public website
            </a>
            <a href={`mailto:${company.email}`}>
              <Mail aria-hidden="true" size={16} /> Support email
            </a>
          </nav>
        </div>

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
            <Menu aria-hidden="true" size={20} />
          </button>

          <nav aria-label="Breadcrumb" className="topbar-breadcrumb">
            {topbarMeta.parent ? (
              <>
                <Link to={topbarMeta.parent.to}>{topbarMeta.parent.label}</Link>
                <span aria-hidden="true" className="topbar-sep">/</span>
                <span aria-current="page" className="topbar-current">
                  {topbarMeta.current}
                </span>
              </>
            ) : (
              <span aria-current="page" className="topbar-current">
                {topbarMeta.current}
              </span>
            )}
          </nav>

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

        <footer className="admin-footer">
          <p className="admin-footer__legal">
            © {new Date().getFullYear()} {company.name} · License {company.tradeLicense}
          </p>
          <div className="admin-footer__links">
            <a href={company.websiteUrl} rel="noopener noreferrer" target="_blank">
              Website
            </a>
            <a href={`tel:${company.hotline}`}>Hotline {company.hotline}</a>
            <a href={`mailto:${company.email}`}>Support</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
