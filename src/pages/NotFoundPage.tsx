import { useRef } from "react";
import { Link } from "react-router-dom";
import { ParallaxBackground } from "../components/common/ParallaxBackground";
import { Seo } from "../components/common/Seo";
import { useHeroParallax } from "../hooks/useHeroParallax";

export function NotFoundPage() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useHeroParallax({
    heroRef,
    bgRef,
    textRef,
    bgDistance: 46,
    bgScaleGain: 0.035,
    textDistance: 24,
    textMinOpacity: 0.52,
  });

  return (
    <>
      <Seo
        title="Page not found | Green Heaven Service"
        description="The requested page could not be found on the Green Heaven Service website."
      />
      <section className="not-found" ref={heroRef}>
        <ParallaxBackground src="/assets/facility-hero.jpg" trackRef={bgRef} />
        <div className="site-container not-found__content">
          <div className="hero-parallax-layer" ref={textRef}>
            <p className="eyebrow">404 · Page not found</p>
            <h1>This page isn’t here.</h1>
            <p>The address may be incorrect, or the page may have moved.</p>
            <Link className="button button--frost" to="/">
              Return to home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
