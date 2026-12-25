import { useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../../data/company";
import type { Service } from "../../data/services";
import { useHeroParallax } from "../../hooks/useHeroParallax";
import { ParallaxBackground } from "../common/ParallaxBackground";
import { Breadcrumbs } from "../navigation/Breadcrumbs";

type HeroSectionLink = {
  id: string;
  label: string;
};

type ServiceProfileHeroProps = {
  service: Service;
  variant: "security" | "cleaning" | "pest" | "default";
  eyebrow: string;
  promise: string;
  highlights?: string[];
  sectionLinks?: HeroSectionLink[];
};

export function ServiceProfileHero({
  service,
  variant,
  eyebrow,
  promise,
  highlights = [],
  sectionLinks = [],
}: ServiceProfileHeroProps) {
  const ServiceIcon = service.icon;
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useHeroParallax({
    heroRef,
    bgRef,
    textRef,
    secondaryRef: panelRef,
    bgDistance: 56,
    bgScaleGain: 0.04,
    textDistance: 32,
    textMinOpacity: 0.45,
    secondaryDistance: 16,
    secondaryMinOpacity: 0.65,
  });

  return (
    <section
      className={`service-profile-hero service-profile-hero--${variant}`}
      ref={heroRef}
    >
      <ParallaxBackground src={service.heroImage} trackRef={bgRef} />
      <div className="site-container service-profile-hero__container">
        <Breadcrumbs current={service.title} />
        <div className="service-profile-hero__content">
          <div className="hero-parallax-layer" ref={textRef}>
            <div className="service-profile-hero__copy">
              <p className="eyebrow">{eyebrow}</p>
              <h1>{service.title}</h1>
              <p className="service-profile-hero__intro">{service.intro}</p>
              <div className="service-profile-hero__actions">
                <Link className="button button--frost" to="/contact">
                  Discuss your requirements <ArrowRight aria-hidden="true" size={16} />
                </Link>
                <a className="button button--glass" href={`tel:${company.hotline}`}>
                  <Phone aria-hidden="true" size={15} />
                  Hotline {company.hotline}
                </a>
              </div>
            </div>
          </div>

          <div className="hero-parallax-layer" ref={panelRef}>
            <aside aria-label="Service overview" className="service-profile-hero__panel">
              <div className="service-profile-hero__panel-head">
                <span aria-hidden="true" className="service-profile-hero__panel-icon">
                  <ServiceIcon size={22} strokeWidth={1.6} />
                </span>
                <span className="service-profile-hero__panel-label">
                  {service.category === "primary" ? "Core service" : "Listed activity"}
                </span>
              </div>
              <p className="service-profile-hero__panel-promise">{promise}</p>

              {highlights.length > 0 && (
                <ul className="service-profile-hero__panel-list">
                  {highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {sectionLinks.length > 0 && (
                <div className="service-profile-hero__panel-nav">
                  <span>Jump to</span>
                  <div>
                    {sectionLinks.map((link) => (
                      <a href={`#${link.id}`} key={link.id}>
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
