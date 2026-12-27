import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";

export type StickyCardItem = {
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
};

type StickyCardStackProps = {
  items: StickyCardItem[];
  ariaLabel: string;
  className?: string;
};

const MAX_VISIBLE_DEPTH = 4;

/**
 * Native React + CSS 3D stacked card deck inspired by Framer's Sticky Card pattern.
 *
 * - Pure GPU-composited transitions (`transform`, `opacity`) — zero extra dependencies.
 * - On desktop (> 820px) with motion enabled, a sticky scroll runway steps cleanly
 *   through cards as the user scrolls, updating state only when activeIndex changes.
 * - Clicking Prev/Next/dots locks scroll-spy during smooth scrolling so cards never
 *   blink back to the previous index mid-scroll.
 * - Under `prefers-reduced-motion: reduce`, renders a calm static image grid.
 */
export function StickyCardStack({
  items,
  ariaLabel,
  className = "",
}: StickyCardStackProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const lockTimerRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef(false);
  const targetScrollYRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktopSticky, setIsDesktopSticky] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );

  const count = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  const releaseProgrammaticLock = useCallback(() => {
    window.clearTimeout(lockTimerRef.current);
    isProgrammaticScrollRef.current = false;
    targetScrollYRef.current = null;
  }, []);

  // Track reduced-motion & desktop breakpoint reactively
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 821px)");

    const sync = () => {
      setReducedMotion(motionQuery.matches);
      setIsDesktopSticky(desktopQuery.matches && !motionQuery.matches && count > 1);
    };

    sync();
    motionQuery.addEventListener("change", sync);
    desktopQuery.addEventListener("change", sync);
    return () => {
      motionQuery.removeEventListener("change", sync);
      desktopQuery.removeEventListener("change", sync);
    };
  }, [count]);

  // Scroll-linked active card index (updates React state only when index changes)
  useEffect(() => {
    if (!isDesktopSticky) return;
    const runway = runwayRef.current;
    if (!runway) return;

    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;

      // Ignore scroll-spy ticks while smooth-scrolling to a clicked target
      if (isProgrammaticScrollRef.current) {
        const targetY = targetScrollYRef.current;
        if (targetY !== null && Math.abs(window.scrollY - targetY) < 4) {
          releaseProgrammaticLock();
        } else {
          return;
        }
      }

      const rect = runway.getBoundingClientRect();
      const stickyTop = 132;
      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.72);
      const passed = stickyTop - rect.top;
      const progress = Math.max(0, Math.min(0.999, passed / scrollable));
      const nextIndex = Math.min(count - 1, Math.floor(progress * count));

      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const schedule = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateFromScroll);
    };

    const handleUserScrollIntent = () => {
      if (isProgrammaticScrollRef.current) {
        releaseProgrammaticLock();
      }
    };

    const handleScrollEnd = () => {
      if (isProgrammaticScrollRef.current) {
        releaseProgrammaticLock();
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", handleUserScrollIntent, { passive: true });
    window.addEventListener("touchmove", handleUserScrollIntent, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      releaseProgrammaticLock();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", handleUserScrollIntent);
      window.removeEventListener("touchmove", handleUserScrollIntent);
      window.removeEventListener("scrollend", handleScrollEnd);
    };
  }, [isDesktopSticky, count, releaseProgrammaticLock]);

  const goToIndex = useCallback(
    (rawIndex: number) => {
      const target = Math.max(0, Math.min(count - 1, rawIndex));
      setActiveIndex(target);

      if (isDesktopSticky && runwayRef.current) {
        const rect = runwayRef.current.getBoundingClientRect();
        const runwayTop = rect.top + window.scrollY;
        const stickyTop = 132;
        const scrollable = Math.max(1, rect.height - window.innerHeight * 0.72);

        // Aim cleanly inside the target card's scroll slice (avoid boundary flicker)
        const stepRatio =
          count <= 1
            ? 0
            : target === 0
              ? 0.05 / count
              : target === count - 1
                ? (count - 0.15) / count
                : (target + 0.5) / count;

        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const scrollY = Math.max(
          0,
          Math.min(maxScroll, runwayTop - stickyTop + scrollable * stepRatio),
        );

        window.clearTimeout(lockTimerRef.current);
        isProgrammaticScrollRef.current = true;
        targetScrollYRef.current = scrollY;
        lockTimerRef.current = window.setTimeout(releaseProgrammaticLock, 850);

        window.scrollTo({ top: scrollY, behavior: "smooth" });
      }
    },
    [count, isDesktopSticky, releaseProgrammaticLock],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      goToIndex(activeIndex + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      goToIndex(activeIndex - 1);
    }
  };

  if (count === 0) return null;

  // Under reduced motion, render all cards statically with zero 3D transforms
  if (reducedMotion) {
    return (
      <div
        aria-label={ariaLabel}
        className={`division-gallery-grid ${className}`.trim()}
        role="region"
      >
        {items.map((item) => (
          <figure className="division-gallery-card" key={item.src}>
            <div className="division-gallery-card__media division-gallery-card__media--square">
              <img
                alt={item.alt}
                decoding="async"
                height={item.height}
                loading="lazy"
                src={item.src}
                width={item.width}
              />
            </div>
            <figcaption>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  const runwayStyle = isDesktopSticky
    ? ({ "--stack-count": count } as CSSProperties)
    : undefined;

  return (
    <div
      aria-label={ariaLabel}
      className={`sticky-stack${isDesktopSticky ? " sticky-stack--scroll" : ""} ${className}`.trim()}
      onKeyDown={handleKeyDown}
      ref={runwayRef}
      role="region"
      style={runwayStyle}
      tabIndex={0}
    >
      <div className="sticky-stack__sticky">
        <div className="sticky-stack__layout">
          <div className="sticky-stack__info">
            <span className="sticky-stack__counter">
              <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
              <span aria-hidden="true"> / </span>
              <span>{String(count).padStart(2, "0")}</span>
            </span>

            <div aria-live="polite" className="sticky-stack__caption">
              <h3>{activeItem.title}</h3>
              <p>{activeItem.caption}</p>
            </div>

            <div className="sticky-stack__controls">
              <button
                aria-label="Previous image"
                className="sticky-stack__arrow"
                disabled={activeIndex === 0}
                onClick={() => goToIndex(activeIndex - 1)}
                type="button"
              >
                <ArrowLeft aria-hidden="true" size={18} />
              </button>
              <button
                aria-label="Next image"
                className="sticky-stack__arrow"
                disabled={activeIndex === count - 1}
                onClick={() => goToIndex(activeIndex + 1)}
                type="button"
              >
                <ArrowRight aria-hidden="true" size={18} />
              </button>
            </div>

            <div
              aria-label="Select image"
              className="sticky-stack__dots"
              role="group"
            >
              {items.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    aria-label={`Show ${item.title}`}
                    aria-pressed={isActive}
                    className={`sticky-stack__dot${isActive ? " is-active" : ""}`}
                    key={item.src}
                    onClick={() => goToIndex(index)}
                    type="button"
                  />
                );
              })}
            </div>

            <p className="sticky-stack__hint">
              {isDesktopSticky
                ? "Scroll down or use the buttons to step through the stack."
                : "Use the arrows or dots to step through the stack."}
            </p>
          </div>

          <div className="sticky-stack__stage">
            {items.map((item, index) => {
              const offset = index - activeIndex;
              const isPast = offset < 0;
              const clampedDepth = Math.min(MAX_VISIBLE_DEPTH, Math.max(0, offset));
              const isHiddenBehind = offset > MAX_VISIBLE_DEPTH;

              let cardStyle: CSSProperties;

              if (isPast) {
                // Per-card perspective() without parent preserve-3d prevents 3D Z-plane
                // slicing/intersection between cards during scroll-up transitions.
                // Negative rotateX tilts the bottom edge away (-Z) so it shrinks cleanly
                // inside the card frame instead of magnifying wider/lower.
                cardStyle = {
                  transform: "perspective(1200px) translate3d(0, -18px, 0) rotateX(-8deg) scale(0.96)",
                  opacity: 0,
                  zIndex: count + 1,
                  pointerEvents: "none",
                };
              } else {
                const yPercent = -clampedDepth * 10.5;
                const scale = 1 - clampedDepth * 0.055;
                const opacity = isHiddenBehind
                  ? 0
                  : offset === 0
                    ? 1
                    : Math.max(0.42, 1 - clampedDepth * 0.16);
                cardStyle = {
                  transform: `perspective(1200px) translate3d(0, ${yPercent}%, 0) rotateX(0deg) scale(${scale.toFixed(3)})`,
                  opacity,
                  zIndex: count - offset,
                  pointerEvents: offset === 0 ? "auto" : "none",
                };
              }

              return (
                <figure
                  aria-hidden={offset !== 0}
                  className={`sticky-stack__card${offset === 0 ? " is-active" : ""}`}
                  key={item.src}
                  style={cardStyle}
                >
                  <img
                    alt={item.alt}
                    decoding="async"
                    height={item.height}
                    loading="lazy"
                    src={item.src}
                    width={item.width}
                  />
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
