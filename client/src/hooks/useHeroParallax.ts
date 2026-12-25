import { useEffect, type RefObject } from "react";

type HeroParallaxOptions = {
  /** Outer hero container used to measure hero height and scroll progress */
  heroRef: RefObject<HTMLElement>;
  /** Background media track ref (moves downward slower than scroll for depth) */
  bgRef: RefObject<HTMLElement>;
  /** Primary text layer ref (moves upward slightly faster than scroll) */
  textRef: RefObject<HTMLElement>;
  /** Optional secondary foreground layer ref (intermediate parallax speed) */
  secondaryRef?: RefObject<HTMLElement>;
  /** Max downward shift in px for background track (keep <= 60px within CSS bleed) */
  bgDistance?: number;
  /** Subtle scale gain for background track across scroll [0..1] */
  bgScaleGain?: number;
  /** Max upward shift in px for primary text layer */
  textDistance?: number;
  /** Minimum opacity of primary text layer at full hero exit */
  textMinOpacity?: number;
  /** Max upward shift in px for secondary layer */
  secondaryDistance?: number;
  /** Minimum opacity of secondary layer at full hero exit */
  secondaryMinOpacity?: number;
};

/**
 * Drives smooth, GPU-composited scroll parallax for hero background and text
 * layers from a single rAF-throttled passive scroll listener.
 *
 * - Zero React re-renders per scroll frame
 * - Zero inherited CSS custom property recalc storms
 * - Completely disabled when prefers-reduced-motion: reduce is active
 */
export function useHeroParallax({
  heroRef,
  bgRef,
  textRef,
  secondaryRef,
  bgDistance = 52,
  bgScaleGain = 0.04,
  textDistance = 28,
  textMinOpacity = 0.5,
  secondaryDistance = 12,
  secondaryMinOpacity = 0.72,
}: HeroParallaxOptions) {
  useEffect(() => {
    const hero = heroRef.current;
    const bg = bgRef.current;
    const text = textRef.current;
    const secondary = secondaryRef?.current ?? null;
    if (!hero) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let totalRange = 1;

    const clearTransforms = () => {
      if (bg) bg.style.transform = "";
      if (text) {
        text.style.transform = "";
        text.style.opacity = "";
      }
      if (secondary) {
        secondary.style.transform = "";
        secondary.style.opacity = "";
      }
    };

    const measure = () => {
      const rect = hero.getBoundingClientRect();
      const heroTop = rect.top + window.scrollY;
      totalRange = Math.max(rect.height + Math.max(0, heroTop), 1);
    };

    const applyFrame = () => {
      rafId = 0;
      if (motionQuery.matches) {
        clearTransforms();
        return;
      }

      const progress = Math.max(0, Math.min(1, window.scrollY / totalRange));

      if (bg) {
        const bgY = progress * bgDistance;
        const bgScale = 1 + progress * bgScaleGain;
        bg.style.transform = `translate3d(0, ${bgY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)})`;
      }

      if (text) {
        const textY = progress * -textDistance;
        const opacity = 1 - progress * (1 - textMinOpacity);
        text.style.transform = `translate3d(0, ${textY.toFixed(2)}px, 0)`;
        text.style.opacity = opacity.toFixed(3);
      }

      if (secondary) {
        const secY = progress * -secondaryDistance;
        const opacity = 1 - progress * (1 - secondaryMinOpacity);
        secondary.style.transform = `translate3d(0, ${secY.toFixed(2)}px, 0)`;
        secondary.style.opacity = opacity.toFixed(3);
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(applyFrame);
    };

    const handleResize = () => {
      measure();
      scheduleUpdate();
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        clearTransforms();
      } else {
        measure();
        scheduleUpdate();
      }
    };

    if (motionQuery.matches) {
      clearTransforms();
    } else {
      measure();
      applyFrame();
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", handleResize);
    }

    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [
    heroRef,
    bgRef,
    textRef,
    secondaryRef,
    bgDistance,
    bgScaleGain,
    textDistance,
    textMinOpacity,
    secondaryDistance,
    secondaryMinOpacity,
  ]);
}
