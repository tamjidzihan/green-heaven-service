import { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { api } from "../api";

export default function LoginPage({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      const body = await api("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      onLogin(body.data.admin);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-brand-panel" aria-label="Green Heaven Service">
        <div className="login-brand">
          <img alt="Green Heaven Service" src="/greenheavenservice_logo.svg" />
          <div>
            <strong>Green Heaven</strong>
            <span>Service</span>
          </div>
        </div>
        <div className="login-brand-copy">
          <p>Administration</p>
          <h1>Secure quotation management.</h1>
          <span>Review enquiries, coordinate responses, and keep every customer conversation organized.</span>
        </div>
      </section>
      <section className="login-form-panel">
        <form className="login-form" onSubmit={submit}>
          <div className="login-form-icon"><LockKeyhole size={21} /></div>
          <p className="eyebrow">Authorized access</p>
          <h2>Sign in to your account</h2>
          <p className="login-form-description">Use the administrator credentials assigned to you.</p>
          {error && <div className="form-alert" role="alert">{error}</div>}
          <label htmlFor="email">
            Email address
            <input autoComplete="username" id="email" name="email" required type="email" />
          </label>
          <label htmlFor="password">
            Password
            <span className="password-control">
              <input
                autoComplete="current-password"
                id="password"
                name="password"
                required
                type={showPassword ? "text" : "password"}
              />
              <button
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((value) => !value)}
                type="button"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </span>
          </label>
          <button className="primary-button" disabled={loading} type="submit">
            {loading ? "Signing in…" : "Sign in"} <ArrowRight size={17} />
          </button>
        </form>
      </section>
    </main>
  );
}
