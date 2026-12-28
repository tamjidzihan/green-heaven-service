import { useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ArrowLeft, Building2, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { company } from "../../data/company";
import { AuthDotWave } from "./AuthDotWave";

export default function AuthLayout() {
  const location = useLocation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });
  const asideRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!asideRef.current) return;
    const rect = asideRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setMousePos({ x, y, active: true });
    });
  }, []);

  const handleMouseEnter = useCallback((e) => {
    if (!asideRef.current) return;
    const rect = asideRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setMousePos((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <div className="auth-shell">
      <div aria-hidden="true" className="auth-full-bg">
        <img alt="" className="auth-full-bg__image" src="/security-hero.jpg" />
        <div className="auth-full-bg__dark-filter" />
        <div className="auth-full-bg__gradient" />
      </div>

      <header className="auth-header">
        <div className="auth-header__inner">
          <div className="brand auth-header__brand">
            <span aria-hidden="true" className="brand__mark">
              <img alt="" src="/greenheavenservice_logo.svg" />
            </span>
            <span className="brand__name">
              Green Heaven <span>Administration</span>
            </span>
          </div>

          <a
            aria-label="Return to website"
            className="auth-header__back"
            href={company.websiteUrl}
            rel="noopener noreferrer"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            <span>Return to website</span>
          </a>
        </div>
      </header>

      <main className="auth-body">
        <section aria-label="Administrator Sign In" className="auth-form-column">
          <div className="auth-form-column__inner">
            <div className="auth-form-wrapper" key={location.pathname}>
              <Outlet />
            </div>

            <footer className="auth-form-footer">
              <p>
                © {new Date().getFullYear()} {company.name}. Authorized access only.
              </p>
              <div className="auth-form-footer__links">
                <a href={`mailto:${company.email}`}>Support</a>
              </div>
            </footer>
          </div>
        </section>

        <aside
          aria-label="Brand Presentation"
          className="auth-brand-column"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          ref={asideRef}
        >
          <div
            aria-hidden="true"
            className="auth-brand-spotlight"
            style={{
              opacity: mousePos.active ? 1 : 0,
              transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`,
            }}
          />

          <div aria-hidden="true" className="auth-brand-glow-frost" />
          <div aria-hidden="true" className="auth-brand-glow-forest" />

          <AuthDotWave
            mouseActive={mousePos.active}
            mouseX={mousePos.x}
            mouseY={mousePos.y}
          />

          <div className="auth-brand-content">
            <p className="auth-brand-eyebrow">
              <span aria-hidden="true" className="auth-brand-eyebrow__dot" />
              <span>Established {company.established}</span>
            </p>

            <h2 className="auth-brand-heading">Security. Service. Trust.</h2>

            <p className="auth-brand-statement">
              Internal administration portal for reviewing quotation requests, coordinating responses, managing internal notes, and downloading submitted attachments securely.
            </p>

            <div className="auth-glass-card">
              <div className="auth-glass-card__header">
                <div className="auth-glass-card__icon">
                  <ShieldCheck aria-hidden="true" size={22} />
                </div>
                <div>
                  <h3 className="auth-glass-card__title">Quotation Management</h3>
                  <p className="auth-glass-card__subtitle">{company.slogan}</p>
                </div>
              </div>

              <div className="auth-glass-card__divider" />

              <ul className="auth-glass-card__list">
                <li>
                  <CheckCircle2 aria-hidden="true" size={15} />
                  <span>Protected administrator access via HTTP-only session cookies</span>
                </li>
                <li>
                  <Sparkles aria-hidden="true" size={15} />
                  <span>Track quotation statuses, activity logs, and follow-up notes</span>
                </li>
                <li>
                  <Building2 aria-hidden="true" size={15} />
                  <span>Licensed corporate service provider (Trade License: {company.tradeLicense})</span>
                </li>
              </ul>
            </div>

            <div className="auth-brand-slogan-bar">
              <span className="auth-brand-slogan-bar__quote">“{company.slogan}”</span>
              <span className="auth-brand-slogan-bar__label">— {company.name} Philosophy</span>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
