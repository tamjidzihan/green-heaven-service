import { useRef, type ReactNode } from "react";
import { useHeroParallax } from "../../hooks/useHeroParallax";
import { ParallaxBackground } from "./ParallaxBackground";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  image?: string;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
  image = "/assets/facility-hero.jpg",
}: PageIntroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useHeroParallax({
    heroRef,
    bgRef,
    textRef,
    bgDistance: 50,
    bgScaleGain: 0.035,
    textDistance: 28,
    textMinOpacity: 0.48,
  });

  return (
    <section className="page-intro" ref={heroRef}>
      <ParallaxBackground src={image} trackRef={bgRef} />
      <div className="site-container page-intro__inner">
        <div className="hero-parallax-layer" ref={textRef}>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-intro__description">{description}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
