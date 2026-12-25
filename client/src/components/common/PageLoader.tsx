import type { LoadPhase } from "../../hooks/usePageAssetsLoaded";

type PageLoaderProps = {
  phase: LoadPhase;
  label?: string;
  isRouteFallback?: boolean;
};

/**
 * Full-viewport loading overlay with the nearly-round Green Heaven logo spinning
 * inside an orbital arc over a blurred backdrop of the real site underneath.
 */
export function PageLoader({
  phase,
  label = "Loading page…",
  isRouteFallback = false,
}: PageLoaderProps) {
  if (phase === "ready") return null;

  const isRevealing = phase === "revealing";

  return (
    <div
      aria-busy={!isRevealing}
      aria-label={isRevealing ? undefined : "Loading website content"}
      aria-live="polite"
      className={`page-loader${isRevealing ? " page-loader--revealing" : ""}`}
      data-route-loading={isRouteFallback ? "true" : undefined}
      role="status"
    >
      <div className="page-loader__content">
        <div aria-hidden="true" className="page-loader__spinner">
          <svg
            className="page-loader__ring"
            viewBox="0 0 120 120"
            width="120"
            height="120"
          >
            <circle
              className="page-loader__ring-track"
              cx="60"
              cy="60"
              r="52"
            />
            <circle
              className="page-loader__ring-arc"
              cx="60"
              cy="60"
              r="52"
            />
          </svg>
          <span className="page-loader__logo-wrap">
            <img
              alt=""
              className="page-loader__logo"
              decoding="async"
              height="62"
              loading="eager"
              src="/assets/greenheavenservice_logo.svg"
              width="56"
            />
          </span>
        </div>

        <p className="page-loader__brand">Green Heaven Service</p>
        <p className="page-loader__label">{label}</p>
      </div>
    </div>
  );
}
