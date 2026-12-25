import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  GraduationCap,
  Pause,
  Play,
  SearchCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ContactCta } from "../components/common/ContactCta";
import { ParallaxBackground } from "../components/common/ParallaxBackground";
import { ScrollReveal } from "../components/common/ScrollReveal";
import { SectionHeading } from "../components/common/SectionHeading";
import { Seo } from "../components/common/Seo";
import { ManagingDirectorSection } from "../components/sections/ManagingDirectorSection";
import { ServiceCard } from "@/components/services/ServiceCard";
import { useHeroParallax } from "../hooks/useHeroParallax";
import { company } from "../data/company";
import { services } from "../data/services";

const HERO_SLIDES = [
  { src: "/assets/security-hero.jpg", title: "Security Services" },
  { src: "/assets/cleaning-hero.jpg", title: "Cleaning & Housekeeping" },
  { src: "/assets/facility-hero.jpg", title: "Facility Management" },
  { src: "/assets/landscaping-hero.jpg", title: "Landscaping & Gardening" },
  { src: "/assets/dairy-hero.jpg", title: "Agricultural & Dairy Farm" },
];

const HERO_IMAGE_SOURCES = HERO_SLIDES.map((slide) => slide.src);
const CORE_SERVICES = services.filter((service) => service.category === "primary");
const OTHER_ACTIVITIES = services.filter((service) => service.category === "additional");


const QUALITY_PILLARS = [
  {
    icon: SearchCheck,
    title: "Site assessment first",
    description:
      "Security surveys and cleaning risk assessments map site requirements before personnel are assigned.",
  },
  {
    icon: GraduationCap,
    title: "Prepared personnel",
    description:
      "Security training led by ex-Defence professionals, alongside a stated seven-day cleaning training program.",
  },
  {
    icon: ClipboardCheck,
    title: "Ongoing supervision",
    description:
      "Project coordinators, quality-control sheets, standby cleaning staff, and regular customer follow-up.",
  },
];

export function HomePage() {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [isHeroFocused, setIsHeroFocused] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroBottomRef = useRef<HTMLDivElement>(null);
  const isSlideshowPaused = isUserPaused || isHeroHovered || isHeroFocused;

  useHeroParallax({
    heroRef,
    bgRef: heroBgRef,
    textRef: heroTextRef,
    secondaryRef: heroBottomRef,
    bgDistance: 58,
    bgScaleGain: 0.04,
    textDistance: 36,
    textMinOpacity: 0.42,
    secondaryDistance: 14,
    secondaryMinOpacity: 0.35,
  });

  return (
    <>
      <Seo
        title="Green Heaven Service | Protection You Trust"
        description="Discover security, cleaning and housekeeping, pest control, and other services from Green Heaven Service in Bangladesh."
      />
      <section
        className="home-hero"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsHeroFocused(false);
          }
        }}
        onFocus={() => setIsHeroFocused(true)}
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
        ref={heroRef}
      >
        <ParallaxBackground
          className="home-hero__background"
          images={HERO_IMAGE_SOURCES}
          interval={5000}
          activeIndex={activeHeroIndex}
          onIndexChange={setActiveHeroIndex}
          paused={isSlideshowPaused}
          trackRef={heroBgRef}
        />
        <div aria-hidden="true" className="home-hero__haze" />
        <div aria-hidden="true" className="home-hero__floor" />
        <div aria-hidden="true" className="home-hero__crown" />

        <div className="site-container home-hero__content">
          <div className="hero-parallax-layer" ref={heroTextRef}>
            <div className="home-hero__copy">
              <p className="hero-eyebrow">
                <span aria-hidden="true" /> Serving Bangladesh since {company.established}
              </p>
              <h1>
                <span className="hero-title-line">Protection You Trust.</span>
                <span className="hero-title-line hero-title-line--accent">
                  Service You Can Rely On.
                </span>
              </h1>
              <p className="home-hero__description">
                Security, cleaning and housekeeping, pest control, and supporting services for your workplace and property.
              </p>
              <div className="home-hero__actions">
                <Link className="button button--frost" to="/contact">
                  Request a quote <ArrowUpRight aria-hidden="true" size={17} />
                </Link>
                <Link className="button button--glass" to="/services">
                  Explore services <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </div>
          </div>

          <div className="home-hero__bottom" ref={heroBottomRef}>
            <div
              className="hero-indicators"
              role="group"
              aria-label="Background image slides"
            >
              <button
                type="button"
                className="hero-pause-btn"
                aria-label={isUserPaused ? "Resume background slideshow" : "Pause background slideshow"}
                aria-pressed={isUserPaused}
                onClick={() => setIsUserPaused((prev) => !prev)}
              >
                {isUserPaused ? (
                  <Play aria-hidden="true" size={14} />
                ) : (
                  <Pause aria-hidden="true" size={14} />
                )}
              </button>
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-pressed={index === activeHeroIndex}
                  aria-label={`Slide ${index + 1}: ${slide.title}`}
                  title={slide.title}
                  className={`hero-indicator-dot${
                    index === activeHeroIndex ? " hero-indicator-dot--active" : ""
                  }`}
                  onClick={() => setActiveHeroIndex(index)}
                />
              ))}
            </div>
            <a className="hero-scroll" href="#services">
              <span>Scroll to explore</span>
              <ArrowDown aria-hidden="true" size={15} />
            </a>
          </div>
        </div>
      </section>
      <section className="section section--bone" id="services">
        <div className="site-container">
          <ScrollReveal className="section-heading-row">
            <SectionHeading
              description="Explore security, cleaning, pest control, and Rafi Real Estate. The remaining business concerns are listed with clear notes where their scope needs confirmation."
              eyebrow="Service catalogue"
              title="All services & business divisions."
            />
            <Link className="text-link" to="/services">
              View full directory <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </ScrollReveal>

          <p className="about-portfolio__label">Core services</p>
          <div className="service-grid about-portfolio__core">
            {CORE_SERVICES.map((service, index) => (
              <ServiceCard key={service.slug} service={service} staggerIndex={index} />
            ))}
          </div>

          <p className="about-portfolio__label about-portfolio__label--additional">
            Other listed business concerns
          </p>
          <div className="service-grid about-portfolio__other">
            {OTHER_ACTIVITIES.map((service, index) => (
              <ServiceCard key={service.slug} service={service} staggerIndex={index} />
            ))}
          </div>
        </div>
      </section>

      <ManagingDirectorSection />

      <section className="section section--bone quality-preview">
        <div className="site-container">
          <ScrollReveal className="quality-preview__inner">
            <div>
              <p className="eyebrow">Quality & safety</p>
              <h2>Good service begins with a clear understanding of the site.</h2>
            </div>
            <div className="quality-preview__copy">
              <p>
                Site evaluations, risk assessment, staff training, schedules, and quality checks are among the practices described in the company profile.
              </p>
              <Link className="text-link" to="/quality-safety">
                How we work <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal className="quality-preview__pillars" stagger>
            {QUALITY_PILLARS.map(({ icon: Icon, title, description }) => (
              <article className="quality-pillar gh-reveal-item" key={title}>
                <span aria-hidden="true" className="quality-pillar__icon">
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
