import { useEffect, useState } from "react";

export type LoadPhase = "loading" | "revealing" | "ready";

const INITIAL_MIN_DISPLAY_MS = 280;
const NAV_SHOW_DELAY_MS = 120;
const REVEAL_DURATION_MS = 560;
const MAX_WAIT_MS = 10000;

function isImageBlocking(img: HTMLImageElement, viewportHeight: number): boolean {
  if (img.complete) return false;
  if (img.loading !== "lazy") return true;
  const rect = img.getBoundingClientRect();
  return rect.top < viewportHeight * 1.35 && rect.bottom > -viewportHeight * 0.25;
}

function waitForImage(img: HTMLImageElement): Promise<void> {
  if (img.complete) {
    if (img.naturalWidth > 0 && typeof img.decode === "function") {
      return img.decode().catch(() => undefined);
    }
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const finish = () => {
      img.removeEventListener("load", handleLoad);
      img.removeEventListener("error", finish);
      resolve();
    };

    const handleLoad = () => {
      img.removeEventListener("load", handleLoad);
      img.removeEventListener("error", finish);
      if (typeof img.decode === "function") {
        img.decode().catch(() => undefined).finally(resolve);
      } else {
        resolve();
      }
    };

    img.addEventListener("load", handleLoad, { once: true });
    img.addEventListener("error", finish, { once: true });
  });
}

function waitForAnimationFrames(count = 2): Promise<void> {
  return new Promise((resolve) => {
    let remaining = count;
    const step = () => {
      remaining -= 1;
      if (remaining <= 0) {
        resolve();
      } else {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  });
}

function waitForNoSuspenseFallback(): Promise<void> {
  if (!document.querySelector('[data-route-loading="true"]')) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (!document.querySelector('[data-route-loading="true"]')) {
        observer.disconnect();
        resolve();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
}

function waitForDocumentLoad(): Promise<void> {
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

/**
 * Tracks real document, font, Suspense chunk, and visible image loading state.
 * - Initial load shows the blurred spinner immediately until ready.
 * - Subsequent route transitions only display the spinner if loading exceeds 120ms,
 *   avoiding distracting flashes on fast/cached navigation.
 * - Enforces a safety timeout so a stalled asset never locks the page.
 */
export function usePageAssetsLoaded(routeKey: string): LoadPhase {
  const [phase, setPhase] = useState<LoadPhase>("loading");
  const [isInitial, setIsInitial] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let showDelayTimer = 0;
    let revealTimer = 0;
    let maxWaitTimer = 0;
    let minDisplayTimer = 0;
    let overlayShownAt = isInitial ? performance.now() : 0;
    let settled = false;

    const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealDuration = motionReduced ? 180 : REVEAL_DURATION_MS;

    const triggerReveal = () => {
      if (cancelled || settled) return;
      settled = true;
      window.clearTimeout(showDelayTimer);
      window.clearTimeout(maxWaitTimer);

      // If navigation was fast enough that the spinner never even showed, stay ready
      if (overlayShownAt === 0) {
        setPhase("ready");
        setIsInitial(false);
        return;
      }

      const elapsed = performance.now() - overlayShownAt;
      const minWait = isInitial ? INITIAL_MIN_DISPLAY_MS : 200;
      const remaining = motionReduced ? 0 : Math.max(0, minWait - elapsed);

      minDisplayTimer = window.setTimeout(() => {
        if (cancelled) return;
        setPhase("revealing");
        revealTimer = window.setTimeout(() => {
          if (cancelled) return;
          setPhase("ready");
          setIsInitial(false);
        }, revealDuration);
      }, remaining);
    };

    if (isInitial) {
      setPhase("loading");
      overlayShownAt = performance.now();
    } else {
      showDelayTimer = window.setTimeout(() => {
        if (cancelled || settled) return;
        overlayShownAt = performance.now();
        setPhase("loading");
      }, NAV_SHOW_DELAY_MS);
    }

    // Hard safety cap so a dead/stalled network image never traps the user
    maxWaitTimer = window.setTimeout(triggerReveal, MAX_WAIT_MS);

    const checkReady = async () => {
      if (isInitial) {
        await waitForDocumentLoad();
      }
      if (cancelled || settled) return;

      await waitForAnimationFrames(2);
      if (cancelled || settled) return;

      await waitForNoSuspenseFallback();
      if (cancelled || settled) return;

      // Wait another frame so newly mounted lazy route <img> elements enter the DOM
      await waitForAnimationFrames(2);
      if (cancelled || settled) return;

      const viewportHeight = window.innerHeight || 800;
      const candidateImages = Array.from(
        document.querySelectorAll<HTMLImageElement>("header img, main img, footer img"),
      ).filter((img) => isImageBlocking(img, viewportHeight));

      const tasks: Promise<unknown>[] = candidateImages.map((img) => waitForImage(img));

      if (isInitial && "fonts" in document && document.fonts?.ready) {
        tasks.push(document.fonts.ready.catch(() => undefined));
      }

      await Promise.all(tasks);
      triggerReveal();
    };

    void checkReady();

    return () => {
      cancelled = true;
      window.clearTimeout(showDelayTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(maxWaitTimer);
      window.clearTimeout(minDisplayTimer);
    };
    // Intentionally keyed by routeKey only; isInitial flips only after settlement
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  // Lock page scroll while the loading overlay is covering the screen
  useEffect(() => {
    if (phase !== "loading") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  return phase;
}
