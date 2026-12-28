import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

export const PasswordField = forwardRef(
  ({ label, id: explicitId, error, hint, actionRight, required, value, onChange, className = "", ...props }, ref) => {
    const generatedId = useId();
    const id = explicitId || generatedId;
    const [showPassword, setShowPassword] = useState(false);
    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;

    return (
      <div className="auth-field-group">
        <div className="auth-field-label-row">
          <label className="auth-field-label" htmlFor={id}>
            {label}
            {required && (
              <span aria-hidden="true" className="auth-field-required">
                *
              </span>
            )}
          </label>
          {actionRight}
        </div>

        <div className={`auth-input-wrapper${error ? " auth-input-wrapper--error" : ""}`}>
          <span aria-hidden="true" className="auth-input-icon">
            <Lock size={17} />
          </span>

          <input
            aria-describedby={error ? errorId : hint ? hintId : undefined}
            aria-invalid={Boolean(error)}
            className={`auth-input auth-input--with-icon auth-input--with-action${className ? ` ${className}` : ""}`}
            id={id}
            onChange={onChange}
            ref={ref}
            required={required}
            type={showPassword ? "text" : "password"}
            value={value}
            {...props}
          />

          <button
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="auth-password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            type="button"
          >
            {showPassword ? <EyeOff aria-hidden="true" size={17} /> : <Eye aria-hidden="true" size={17} />}
          </button>
        </div>

        {error ? (
          <p className="auth-field-error" id={errorId} role="alert">
            {error}
          </p>
        ) : hint ? (
          <p className="auth-field-hint" id={hintId}>
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

PasswordField.displayName = "PasswordField";
