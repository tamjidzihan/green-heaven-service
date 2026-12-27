import {
  Check,
  Droplets,
  Flower2,
  Leaf,
  Scissors,
  ShieldCheck,
  Sparkles,
  Trees,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "../common/ScrollReveal";
import { ServiceProfileHero } from "./ServiceProfileHero";
import { ServiceSectionNav } from "./ServiceSectionNav";
import type { Service } from "../../data/services";

type LandKeepingServiceDetailsProps = {
  service: Service;
};

type LandServiceGroup = {
  icon: LucideIcon;
  title: string;
  items: string[];
};

const LAND_SERVICE_GROUPS: LandServiceGroup[] = [
  {
    icon: Scissors,
    title: "Lawn & Grass Maintenance",
    items: [
      "Grass cutting and trimming",
      "Lawn cleaning",
      "Grass plantation",
      "Lawn development and maintenance",
    ],
  },
  {
    icon: Flower2,
    title: "Landscaping & Gardening",
    items: [
      "Garden design and development",
      "Flower and ornamental plant plantation",
      "Tree plantation",
      "Garden beautification",
    ],
  },
  {
    icon: Trees,
    title: "Tree & Plant Care",
    items: [
      "Tree pruning and trimming",
      "Hedge cutting",
      "Plant maintenance",
      "Fertilizer application",
    ],
  },
  {
    icon: Sparkles,
    title: "Cleaning & Maintenance",
    items: [
      "Garden cleaning",
      "Leaf and waste removal",
      "Footpath cleaning",
      "Open space maintenance",
    ],
  },
  {
    icon: Droplets,
    title: "Irrigation & Water Management",
    items: [
      "Garden watering",
      "Irrigation system maintenance",
      "Drainage maintenance",
      "Water management",
    ],
  },
];

const SHOWCASE_FEATURE = {
  src: "/assets/land-keeping-hero-irrigation.webp",
  width: 1070,
  height: 701,
  title: "Irrigation & lawn water management",
  caption: "Illustrative automated sprinkler irrigation across landscaped grounds.",
  alt: "Illustrative lawn irrigation sprinklers watering green grass and flowering borders",
};

const SHOWCASE_ITEMS = [
  {
    src: "/assets/land-keeping-campus-maintenance.webp",
    width: 900,
    height: 889,
    title: "Commercial & corporate grounds",
    caption: "Illustrative outdoor lawn and hedge upkeep for office buildings.",
    alt: "Illustrative groundskeeping crew maintaining green lawn and hedges outside a corporate office building",
  },
  {
    src: "/assets/land-keeping-lawn-mowing.webp",
    width: 900,
    height: 893,
    title: "Lawn cutting & grass maintenance",
    caption: "Illustrative regular mowing and grass care for outdoor properties.",
    alt: "Illustrative groundskeeper mowing a trimmed green lawn beside palm trees and hedges",
  },
  {
    src: "/assets/land-keeping-garden-design.webp",
    width: 900,
    height: 871,
    title: "Landscaping & garden beautification",
    caption: "Illustrative ornamental flower beds, shrubs, and curved garden walkways.",
    alt: "Illustrative landscaped garden with colorful flower beds, evergreen shrubs, and curved stone paths",
  },
  {
    src: "/assets/land-keeping-pathway-cleaning.webp",
    width: 900,
    height: 882,
    title: "Footpath & open space cleaning",
    caption: "Illustrative garden stepping-stone and outdoor walkway cleaning.",
    alt: "Illustrative maintenance worker washing a stepping-stone pathway surrounded by garden plants",
  },
];

const WHY_CHOOSE = [
  "Professional and dedicated workforce",
  "Quality service and timely delivery",
  "Experienced supervision and management",
  "Affordable and competitive pricing",
  "Environment-friendly maintenance practices",
  "Customer-oriented service",
  "Long-term maintenance contracts",
];

const TARGET_PROPERTIES = [
  "Government organizations",
  "Private institutions",
  "Corporate offices",
  "Commercial buildings",
  "Residential properties",
  "Industrial establishments",
];

const SECTION_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "land-services", label: "Services" },
  { id: "gallery", label: "Landscapes" },
  { id: "why-choose", label: "Why choose us" },
  { id: "properties", label: "Properties served" },
];

export function LandKeepingServiceDetails({
  service,
}: LandKeepingServiceDetailsProps) {
  return (
    <>
      <ServiceProfileHero
        service={service}
        variant="default"
        eyebrow="Landscaping, gardening & grounds · Nationwide"
        promise="Clean, green, healthy, and environmentally friendly outdoor spaces across Bangladesh."
        highlights={[
          "Lawn care, landscaping & tree maintenance",
          "Garden cleaning, footpaths & open spaces",
          "Irrigation, watering & drainage upkeep",
        ]}
        sectionLinks={SECTION_LINKS}
      />

      <ServiceSectionNav links={SECTION_LINKS} />

      <section className="section division-section--bone" id="overview">
        <div className="site-container division-overview-grid">
          <ScrollReveal>
            <p className="eyebrow">Company introduction</p>
            <h2>Outdoor property care built for lasting green environments.</h2>
            <p className="division-lead">
              Green Heaven Land Keeping provides landscaping, gardening, lawn
              maintenance, and outdoor property management services across
              Bangladesh.
            </p>
            <p className="division-body">
              Our objective is to create clean, green, beautiful, healthy, and
              environmentally friendly surroundings for government organizations,
              private institutions, corporate offices, commercial buildings,
              residential properties, and industrial establishments—guided by
              quality, reliability, professional management, and customer
              satisfaction.
            </p>
          </ScrollReveal>

          <ScrollReveal className="division-vm-stack">
            <article className="division-info-card">
              <h3 className="division-card-subhead">Our vision</h3>
              <p>
                To become one of the most trusted and leading landscaping and
                land maintenance service providers in Bangladesh.
              </p>
            </article>
            <article className="division-info-card">
              <h3 className="division-card-subhead">Our mission</h3>
              <ul className="division-check-list">
                <li>
                  <Check aria-hidden="true" size={16} />
                  <span>Maintain clean and beautiful green environments.</span>
                </li>
                <li>
                  <Check aria-hidden="true" size={16} />
                  <span>Provide professional gardening and landscaping services.</span>
                </li>
                <li>
                  <Check aria-hidden="true" size={16} />
                  <span>Ensure customer satisfaction through quality services.</span>
                </li>
                <li>
                  <Check aria-hidden="true" size={16} />
                  <span>Promote environmental sustainability.</span>
                </li>
                <li>
                  <Check aria-hidden="true" size={16} />
                  <span>Deliver reliable and cost-effective maintenance solutions.</span>
                </li>
              </ul>
            </article>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="land-services-heading"
        className="section division-section--soft"
        id="land-services"
      >
        <div className="site-container">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Maintenance capabilities</p>
            <h2 id="land-services-heading">
              Five service areas covering grounds from lawn to irrigation.
            </h2>
            <p className="section-heading__description">
              Specific maintenance schedules, staffing, tools, and long-term
              contract terms are confirmed around each property’s requirements.
            </p>
          </ScrollReveal>

          <ScrollReveal className="division-card-grid division-card-grid--3" stagger>
            {LAND_SERVICE_GROUPS.map(({ icon: Icon, title, items }) => (
              <article className="division-catalog-card gh-reveal-item" key={title}>
                <div className="division-catalog-card__head">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.6} />
                  <span className="division-count-meta">
                    {items.length} services
                  </span>
                </div>
                <h3>{title}</h3>
                <ul className="division-bullet-list">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="land-gallery-heading"
        className="section division-section--bone"
        id="gallery"
      >
        <div className="site-container">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Outdoor care in practice</p>
            <h2 id="land-gallery-heading">
              Illustrative views of landscaping and grounds upkeep.
            </h2>
            <p className="section-heading__description">
              Images below illustrate typical landscaping, mowing, pathway
              cleaning, and irrigation services—not depictions of specific Green
              Heaven Service client sites or staff.
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <figure className="division-gallery-card division-gallery-card--feature">
              <div className="division-gallery-card__media division-gallery-card__media--wide">
                <img
                  alt={SHOWCASE_FEATURE.alt}
                  decoding="async"
                  height={SHOWCASE_FEATURE.height}
                  loading="lazy"
                  src={SHOWCASE_FEATURE.src}
                  width={SHOWCASE_FEATURE.width}
                />
              </div>
              <figcaption>
                <h3>{SHOWCASE_FEATURE.title}</h3>
                <p>{SHOWCASE_FEATURE.caption}</p>
              </figcaption>
            </figure>
          </ScrollReveal>

          <ScrollReveal className="division-gallery-grid division-gallery-grid--spaced" stagger>
            {SHOWCASE_ITEMS.map((item) => (
              <figure className="division-gallery-card gh-reveal-item" key={item.src}>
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
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="land-why-heading"
        className="section division-section--dark"
        id="why-choose"
      >
        <div className="site-container division-split-grid">
          <ScrollReveal>
            <div className="division-icon-badge">
              <ShieldCheck aria-hidden="true" size={22} strokeWidth={1.6} />
            </div>
            <p className="eyebrow">Why choose Green Heaven</p>
            <h2 id="land-why-heading">
              Dedicated teams focused on sustainable upkeep.
            </h2>
            <ul className="division-dark-list">
              {WHY_CHOOSE.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="division-icon-badge">
              <Leaf aria-hidden="true" size={22} strokeWidth={1.6} />
            </div>
            <p className="eyebrow">Our commitment</p>
            <h2>Greener workplaces and healthier communities.</h2>
            <p className="division-dark-note">
              Green Heaven Land Keeping is committed to maintaining a clean,
              healthy, attractive, and sustainable environment. We believe that
              a green environment creates a better workplace, healthier
              communities, and a more beautiful Bangladesh.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="land-properties-heading"
        className="section division-section--slate"
        id="properties"
      >
        <div className="site-container division-markets-grid">
          <ScrollReveal>
            <p className="eyebrow">Properties served · Nationwide</p>
            <h2 id="land-properties-heading">
              Outdoor maintenance across public, commercial, and private sites.
            </h2>
            <p className="division-dark-note">
              Service area covers all of Bangladesh. Contact our Dhaka office to
              discuss site visits, maintenance schedules, or long-term
              contracts.
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <ul className="division-market-pills">
              {TARGET_PROPERTIES.map((property) => (
                <li key={property}>{property}</li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
