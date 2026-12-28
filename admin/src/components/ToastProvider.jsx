import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { ToastContext } from "../hooks/useToast";

const MAX_TOASTS = 5;
const EXIT_DURATION_MS = 220;

const DEFAULT_DURATIONS = {
  success: 4500,
  info: 4500,
  warning: 6000,
  error: 7000,
};

const DEFAULT_TITLES = {
  success: "Success",
  error: "Something went wrong",
  warning: "Attention",
  info: "Notice",
};

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

let toastSeq = 0;

function ToastItem({ item, onDismiss }) {
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const remainingRef = useRef(item.duration);
  const startedAtRef = useRef(0);
  const Icon = ICONS[item.variant] || Info;
  const hasTimer = Number.isFinite(item.duration) && item.duration > 0;

  useEffect(() => {
    if (!hasTimer || item.exiting || paused) {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
        if (startedAtRef.current) {
          const elapsed = Date.now() - startedAtRef.current;
          remainingRef.current = Math.max(0, remainingRef.current - elapsed);
          startedAtRef.current = 0;
        }
      }
      return undefined;
    }

    startedAtRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      onDismiss(item.id);
    }, remainingRef.current);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
        if (startedAtRef.current) {
          const elapsed = Date.now() - startedAtRef.current;
          remainingRef.current = Math.max(0, remainingRef.current - elapsed);
          startedAtRef.current = 0;
        }
      }
    };
  }, [hasTimer, item.exiting, item.id, onDismiss, paused]);

  const isError = item.variant === "error";

  return (
    <div
      aria-atomic="true"
      aria-live={isError ? "assertive" : "polite"}
      className={`toast toast--${item.variant}${item.exiting ? " toast--exiting" : ""}${paused ? " toast--paused" : ""}`}
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role={isError ? "alert" : "status"}
    >
      <span aria-hidden="true" className="toast__icon">
        <Icon size={19} />
      </span>

      <div className="toast__body">
        {item.title && <p className="toast__title">{item.title}</p>}
        <p className="toast__message">{item.message}</p>
        {item.action && (
          <button
            className="toast__action"
            onClick={() => {
              item.action.onClick?.();
              onDismiss(item.id);
            }}
            type="button"
          >
            {item.action.label}
          </button>
        )}
      </div>

      {item.dismissible !== false && (
        <button
          aria-label="Dismiss notification"
          className="toast__close"
          onClick={() => onDismiss(item.id)}
          type="button"
        >
          <X aria-hidden="true" size={16} />
        </button>
      )}

      {hasTimer && (
        <span
          aria-hidden="true"
          className="toast__progress"
          style={{ animationDuration: `${item.duration}ms` }}
        />
      )}
    </div>
  );
}

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const exitTimersRef = useRef(new Map());

  useEffect(() => {
    const timers = exitTimersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const scheduleRemoval = useCallback((id) => {
    if (exitTimersRef.current.has(id)) return;
    const timerId = window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
      exitTimersRef.current.delete(id);
    }, EXIT_DURATION_MS);
    exitTimersRef.current.set(id, timerId);
  }, []);

  const dismiss = useCallback(
    (id) => {
      setToasts((prev) =>
        prev.map((item) => (item.id === id ? { ...item, exiting: true } : item)),
      );
      scheduleRemoval(id);
    },
    [scheduleRemoval],
  );

  const clear = useCallback(() => {
    setToasts([]);
    exitTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    exitTimersRef.current.clear();
  }, []);

  const push = useCallback(
    (variant, message, options = {}) => {
      toastSeq += 1;
      const id = `toast-${toastSeq}`;
      const duration =
        options.duration !== undefined
          ? options.duration
          : DEFAULT_DURATIONS[variant] ?? 4500;
      const title =
        options.title === null
          ? ""
          : options.title !== undefined
            ? options.title
            : DEFAULT_TITLES[variant] ?? "";

      const entry = {
        id,
        variant,
        title,
        message: String(message || ""),
        duration,
        action: options.action || null,
        dismissible: options.dismissible !== false,
        exiting: false,
      };

      const overflowIds = [];
      setToasts((prev) => {
        const next = [entry, ...prev];
        let activeCount = 0;
        const updated = next.map((item) => {
          if (item.exiting) return item;
          activeCount += 1;
          if (activeCount > MAX_TOASTS) {
            overflowIds.push(item.id);
            return { ...item, exiting: true };
          }
          return item;
        });
        return updated.slice(0, MAX_TOASTS + 2);
      });
      overflowIds.forEach((overflowId) => scheduleRemoval(overflowId));

      return id;
    },
    [scheduleRemoval],
  );

  const api = useMemo(
    () => ({
      success: (message, options) => push("success", message, options),
      error: (message, options) => push("error", message, options),
      warning: (message, options) => push("warning", message, options),
      info: (message, options) => push("info", message, options),
      dismiss,
      clear,
    }),
    [push, dismiss, clear],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        aria-label="Notifications"
        className="toast-viewport"
        role="region"
      >
        {toasts.map((item) => (
          <ToastItem item={item} key={item.id} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
