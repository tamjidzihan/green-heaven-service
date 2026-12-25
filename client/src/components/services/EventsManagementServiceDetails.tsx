import {
  Building2,
  Check,
  Heart,
  Landmark,
  Megaphone,
  Mic2,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "../common/ScrollReveal";
import { ServiceProfileHero } from "./ServiceProfileHero";
import { ServiceSectionNav } from "./ServiceSectionNav";
import type { Service } from "../../data/services";

type EventsManagementServiceDetailsProps = {
  service: Service;
};

type EventCategory = {
  icon: LucideIcon;
  title: string;
  items: string[];
};

const eventCategories: EventCategory[] = [
  {
    icon: Building2,
    title: "Corporate Events",
    items: [
      "Corporate meetings & conferences",
      "Annual General Meetings (AGM)",
      "Business seminars & workshops",
      "Corporate celebrations",
      "Award ceremonies",
      "Product launching programs",
    ],
  },
  {
    icon: Landmark,
    title: "Government Events",
    items: [
      "Government official programs",
      "National Day celebrations",
      "Inauguration ceremonies",
      "Official meetings & conferences",
      "Government seminars & workshops",
      "Institutional cultural programs",
    ],
  },
  {
    icon: Heart,
    title: "Social & Private Events",
    items: [
      "Wedding ceremonies",
      "Birthday celebrations",
      "Anniversary programs",
      "Reception & engagement events",
      "Family get-together programs",
    ],
  },
  {
    icon: Megaphone,
    title: "Exhibition & Promotional Events",
    items: [
      "Trade fairs & exhibitions",
      "Brand promotion",
      "Road shows",
      "Product display & promotion",
      "Promotional campaigns",
    ],
  },
  {
    icon: Mic2,
    title: "Event Infrastructure & Logistics",
    items: [
      "Stage design & decoration",
      "Sound systems & lighting",
      "LED screen & multimedia",
      "Photography & videography",
      "Furniture & seating arrangements",
      "Generator & power backup",
      "Catering & hospitality management",
      "Guest reception & transportation coordination",
    ],
  },
];

const eventShowcase = [
  {
    src: "/assets/events-hero-conference-hall.webp",
    width: 1080,
    height: 697,
    title: "Conferences & seminars",
    caption: "Illustrative corporate hall and classroom seating setup.",
    alt: "Illustrative corporate conference hall with chandeliers, seating rows, podium, and LED screen",
  },
  {
    src: "/assets/events-auditorium-stage.webp",
    width: 1015,
    height: 525,
    title: "Stage, LED & lighting production",
    caption: "Illustrative auditorium stage with multimedia screens and lighting.",
    alt: "Illustrative auditorium stage setup with wide LED screen and golden stage lighting",
  },
  {
    src: "/assets/events-wedding-stage.webp",
    width: 1080,
    height: 709,
    title: "Social & reception staging",
    caption: "Illustrative floral stage and lighting arrangement for receptions.",
    alt: "Illustrative floral wedding and reception stage decorated with warm lights and chandeliers",
  },
  {
    src: "/assets/events-coordination-planning.webp",
    width: 1080,
    height: 613,
    title: "Planning & on-site coordination",
    caption: "Illustrative event layout planning and venue coordination scene.",
    alt: "Illustrative scene of an event planning team reviewing floor plans at a venue table",
  },
];

const coreValues = [
  "Professionalism",
  "Quality & excellence",
  "Integrity & transparency",
  "Creativity & innovation",
  "Commitment to clients",
  "Teamwork & responsibility",
];

const whyChoose = [
  "Professional event planning and management",
  "Customized event solutions",
  "Experienced management approach",
  "Cost-effective service packages",
  "Timely project execution",
  "Quality control and supervision",
  "Dedicated client support",
];

const targetClients = [
  "Government ministries and departments",
  "Government and autonomous organizations",
  "Private limited companies",
  "Multinational and corporate companies",
  "Banks and financial institutions",
  "NGOs and development organizations",
  "Educational institutions",
  "Individual and private clients",
];

const sectionLinks = [
  { id: "overview", label: "Overview" },
  { id: "events-services", label: "Services" },
  { id: "gallery", label: "Event formats" },
  { id: "why-choose", label: "Values & strengths" },
  { id: "clients", label: "Target clients" },
];

export function EventsManagementServiceDetails({
  service,
}: EventsManagementServiceDetailsProps) {
  return (
    <>
      <ServiceProfileHero
        service={service}
        variant="default"
        eyebrow="Event management & corporate services · Nationwide"
        promise="Creative, coordinated, and cost-effective event execution across Bangladesh."
        highlights={[
          "Corporate, government & social event management",
          "Exhibitions, brand promotions & road shows",
          "Stage, AV, lighting, catering & logistics support",
        ]}
        sectionLinks={sectionLinks}
      />

      <ServiceSectionNav links={sectionLinks} />

      <section className="section division-section--bone" id="overview">
        <div className="site-container division-overview-grid">
          <ScrollReveal>
            <p className="eyebrow">Company introduction</p>
            <h2>Comprehensive planning, coordination, and execution.</h2>
            <p className="division-lead">
              Green Heaven is a professional event management and corporate
              service company delivering planning, organizing, coordination, and
              execution services nationwide across Bangladesh.
            </p>
            <p className="division-body">
              Our objective is to provide high-quality, creative, and
              cost-effective event solutions for government organizations,
              ministries, private companies, corporate institutions, NGOs, and
              individual clients—focused on professionalism, innovation,
              teamwork, quality, and client satisfaction.
            </p>
          </ScrollReveal>

          <ScrollReveal className="division-vm-stack">
            <article className="division-info-card">
              <p className="eyebrow">Our vision</p>
              <p>
                To become one of the most trusted and recognized event
                management and corporate service providers in Bangladesh.
              </p>
            </article>
            <article className="division-info-card">
              <p className="eyebrow">Our mission</p>
              <p>
                To provide innovative, reliable, and professional event
                management solutions that exceed client expectations through
                quality services, creativity, and effective management.
              </p>
            </article>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="events-services-heading"
        className="section division-section--soft"
        id="events-services"
      >
        <div className="site-container">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Our services</p>
            <h2 id="events-services-heading">
              Five service areas from concept to on-site logistics.
            </h2>
            <p className="section-heading__description">
              Specific production scope, venue arrangements, equipment, and
              schedules are confirmed for each event enquiry.
            </p>
          </ScrollReveal>

          <ScrollReveal className="division-card-grid division-card-grid--3" stagger>
            {eventCategories.map(({ icon: Icon, title, items }, index) => (
              <article className="division-catalog-card gh-reveal-item" key={title}>
                <div className="division-catalog-card__head">
                  <span className="division-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon aria-hidden="true" size={20} strokeWidth={1.6} />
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
        aria-labelledby="events-gallery-heading"
        className="section division-section--bone"
        id="gallery"
      >
        <div className="site-container">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Event formats</p>
            <h2 id="events-gallery-heading">
              Illustrative setups across corporate and social programs.
            </h2>
            <p className="section-heading__description">
              Images below are illustrative representations of supported event
              formats—not depictions of specific Green Heaven Service events or
              staff.
            </p>
          </ScrollReveal>

          <ScrollReveal className="division-gallery-grid" stagger>
            {eventShowcase.map((item) => (
              <figure className="division-gallery-card gh-reveal-item" key={item.src}>
                <div className="division-gallery-card__media">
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
        aria-labelledby="events-why-heading"
        className="section division-section--dark"
        id="why-choose"
      >
        <div className="site-container division-split-grid">
          <ScrollReveal>
            <div className="division-icon-badge">
              <ShieldCheck aria-hidden="true" size={22} strokeWidth={1.6} />
            </div>
            <p className="eyebrow">Why choose Green Heaven</p>
            <h2 id="events-why-heading">
              Disciplined planning backed by hands-on supervision.
            </h2>
            <ul className="division-dark-list">
              {whyChoose.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="division-icon-badge">
              <Users aria-hidden="true" size={22} strokeWidth={1.6} />
            </div>
            <p className="eyebrow">Core values</p>
            <h2>Principles behind every program.</h2>
            <ul className="division-dark-list">
              {coreValues.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="events-clients-heading"
        className="section division-section--slate"
        id="clients"
      >
        <div className="site-container division-markets-grid">
          <ScrollReveal>
            <p className="eyebrow">Target clients &amp; commitment</p>
            <h2 id="events-clients-heading">
              Designed for organizations, institutions, and private hosts.
            </h2>
            <p className="division-dark-note">
              Every event deserves professional attention and proper execution.
              Green Heaven is committed to maintaining high service standards,
              customer satisfaction, and long-term client relationships across
              Bangladesh.
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <ul className="division-market-pills">
              {targetClients.map((client) => (
                <li key={client}>{client}</li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
