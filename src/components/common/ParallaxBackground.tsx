import { useEffect, useMemo, useRef, useState, type RefObject } from "react";

type ParallaxBackgroundProps = {
  src?: string;
  images?: string[];
  interval?: number;
  className?: string;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
  paused?: boolean;
  /** Optional external track ref driven by useHeroParallax (skips duplicate scroll listener) */
  trackRef?: RefObject<HTMLDivElement>;
};

export function ParallaxBackground({
  src,
  images,
  interval = 5000,
  className = "",
  activeIndex: controlledIndex,
  onIndexChange,
  paused = false,
  trackRef: externalTrackRef,
}: ParallaxBackgroundProps) {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const internalTrackRef = useRef<HTMLDivElement>(null);
  const trackRef = externalTrackRef ?? internalTrackRef;
  const imageList = useMemo(
    () => (images && images.length > 0 ? images : src ? [src] : []),
    [images, src],
  );
  const [internalIndex, setInternalIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );

  const isControlled = typeof controlledIndex === "number";
  const currentIndex = isControlled ? controlledIndex : internalIndex;
  const currentIndexRef = useRef(currentIndex);
  const onIndexChangeRef = useRef(onIndexChange);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    onIndexChangeRef.current = onIndexChange;
  }, [onIndexChange]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  // Preload images to prevent blank frames or transition flashes
  useEffect(() => {
    if (imageList.length <= 1) return;
    imageList.forEach((imgSrc) => {
      const img = new Image();
      img.src = imgSrc;
    });
  }, [imageList]);

  // Stable interval (does not reset on each slide tick; respects pause, visibility, and reduced motion)
  useEffect(() => {
    if (imageList.length <= 1 || paused || reducedMotion) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const nextIndex = (currentIndexRef.current + 1) % imageList.length;
      if (isControlled) {
        onIndexChangeRef.current?.(nextIndex);
      } else {
        setInternalIndex(nextIndex);
      }
    }, interval);

    return () => window.clearInterval(timer);
  }, [imageList.length, interval, isControlled, paused, reducedMotion]);

  // Fallback direct GPU transform when not driven by an external useHeroParallax hook
  useEffect(() => {
    if (externalTrackRef) return;
    const background = backgroundRef.current;
    const track = internalTrackRef.current;
    if (!background || !track) return;

    if (reducedMotion) {
      track.style.transform = "";
      return;
    }

    let animationFrame = 0;

    const updatePosition = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const bounds = background.getBoundingClientRect();
        const centerOffset =
          window.innerHeight / 2 - (bounds.top + bounds.height / 2);
        const offset = Math.max(-32, Math.min(32, centerOffset * 0.05));
        track.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, [reducedMotion, externalTrackRef]);

  return (
    <div
      aria-hidden="true"
      className={`hero-parallax ${className}`.trim()}
      ref={backgroundRef}
    >
      <div className="hero-parallax__track" ref={trackRef}>
        {imageList.map((imgSrc, index) => {
          const isActive = index === currentIndex;
          return (
            <img
              key={imgSrc}
              alt=""
              className={`hero-parallax__image ${
                isActive
                  ? "hero-parallax__image--active"
                  : "hero-parallax__image--inactive"
              }`}
              src={imgSrc}
              loading={index === 0 ? "eager" : "lazy"}
            />
          );
        })}
      </div>
    </div>
  );
}
