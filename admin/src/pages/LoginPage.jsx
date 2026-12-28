import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, HelpCircle, Loader2, Mail, Phone, X } from "lucide-react";
import { api } from "../api";
import { AuthFormField } from "../components/auth/AuthFormField";
import { PasswordField } from "../components/auth/PasswordField";
import { company } from "../data/company";
import { useToast } from "../hooks/useToast";

export default function LoginPage({ onLogin }) {
  const toast = useToast();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const forgotTriggerRef = useRef(null);
  const modalRef = useRef(null);

  const closeForgotModal = useCallback(() => {
    setShowForgotModal(false);
    window.setTimeout(() => forgotTriggerRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    if (!showForgotModal) return undefined;

    const modal = modalRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = modal ? Array.from(modal.querySelectorAll(focusableSelector)) : [];
    focusables[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeForgotModal();
        return;
      }

      if (event.key !== "Tab" || focusables.length === 0) return;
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
  }, [showForgotModal, closeForgotModal]);

  const validateForm = () => {
    const errors = {};
    const email = formData.email.trim();

    if (!email) {
      errors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      errors.password = "Password is required.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError("");

    if (!validateForm() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const body = await api("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      });
      toast.success(`Welcome back, ${body.data.admin.name}.`, {
        title: "Signed in",
      });
      onLogin(body.data.admin);
    } catch (requestError) {
      if (requestError.status === 429) {
        setGeneralError("Too many sign-in attempts. Please wait a few minutes and try again.");
      } else if (requestError.status === 0) {
        setGeneralError("Unable to reach the server. Check your connection and try again.");
      } else {
        setGeneralError(requestError.message || "Sign in failed. Please check your credentials and try again.");
      }
      if (requestError.details && typeof requestError.details === "object") {
        setFieldErrors((prev) => ({ ...prev, ...requestError.details }));
      }
      // Preserve email, clear password for security
      setFormData((prev) => ({ ...prev, password: "" }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="auth-card">
        <div className="auth-card__header">
          <h1 className="auth-card__title">Welcome back</h1>
          <p className="auth-card__subtitle">
            Sign in with your administrator credentials to manage quotations.
          </p>
        </div>

        {generalError && (
          <div aria-live="assertive" className="auth-alert auth-alert--error" role="alert">
            <AlertCircle aria-hidden="true" className="auth-alert__icon" size={18} />
            <div className="auth-alert__content">
              <p className="auth-alert__title">Sign In Notice</p>
              <p className="auth-alert__message">{generalError}</p>
            </div>
          </div>
        )}

        <form className="auth-form" noValidate onSubmit={handleSubmit}>
          <AuthFormField
            autoComplete="username"
            disabled={isSubmitting}
            error={fieldErrors.email}
            icon={Mail}
            id="login-email"
            label="Email address"
            name="email"
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, email: e.target.value }));
              if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="admin@greenheavenserviceltd.com"
            required
            type="email"
            value={formData.email}
          />

          <PasswordField
            actionRight={
              <button
                className="auth-link-text auth-link-text--sm"
                onClick={() => {
                  setForgotEmail(formData.email);
                  setShowForgotModal(true);
                }}
                ref={forgotTriggerRef}
                type="button"
              >
                Forgot password?
              </button>
            }
            autoComplete="current-password"
            disabled={isSubmitting}
            error={fieldErrors.password}
            id="login-password"
            label="Password"
            name="password"
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, password: e.target.value }));
              if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }}
            placeholder="••••••••••••"
            required
            value={formData.password}
          />

          <button
            className="button button--frost auth-submit-btn"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? (
              <>
                <Loader2 aria-hidden="true" className="auth-spinner" size={17} />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign in</span>
                <ArrowRight aria-hidden="true" size={16} />
              </>
            )}
          </button>
        </form>

        <div className="auth-card__footer">
          <p className="auth-card__footer-text">
            Authorized administrators only. Accounts are provisioned internally.
          </p>
        </div>
      </div>

      {showForgotModal && (
        <div
          aria-labelledby="forgot-password-title"
          aria-modal="true"
          className="auth-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeForgotModal();
            }
          }}
          role="dialog"
        >
          <div className="auth-modal" ref={modalRef}>
            <div className="auth-modal__header">
              <div className="auth-modal__title-row">
                <HelpCircle aria-hidden="true" className="auth-modal__icon" size={20} />
                <h2 className="auth-modal__title" id="forgot-password-title">
                  Password Recovery
                </h2>
              </div>
              <button
                aria-label="Close dialog"
                className="auth-modal__close"
                onClick={closeForgotModal}
                type="button"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>

            <div className="auth-modal__body">
              <p className="auth-modal__message">
                Self-service password reset is not enabled for administrator accounts. Contact your system administrator or email support to request assistance.
              </p>
              <div className="auth-modal__input-group">
                <label className="auth-field-label" htmlFor="recovery-email">
                  Registered Email
                </label>
                <input
                  className="auth-input"
                  id="recovery-email"
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="admin@greenheavenserviceltd.com"
                  type="email"
                  value={forgotEmail}
                />
              </div>

              <div className="auth-modal__support-note">
                <Phone aria-hidden="true" size={14} />
                <span>
                  Urgent assistance: Call hotline{" "}
                  <a href={`tel:${company.hotline}`}>{company.hotline}</a>
                </span>
              </div>

              <div className="auth-modal__actions">
                <button
                  className="button button--glass"
                  onClick={closeForgotModal}
                  type="button"
                >
                  Cancel
                </button>
                <a
                  className="button button--frost"
                  href={`mailto:${company.email}?subject=${encodeURIComponent("Admin password recovery assistance")}&body=${encodeURIComponent(`Please help me recover access to my Green Heaven admin account. Registered email: ${forgotEmail || "not provided"}`)}`}
                >
                  <Mail aria-hidden="true" size={16} />
                  Email support
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
