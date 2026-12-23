import {
  Building2,
  Check,
  ClipboardCheck,
  HardHat,
  Landmark,
  Layers,
  Leaf,
  Package,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "../common/ScrollReveal";
import { ServiceProfileHero } from "./ServiceProfileHero";
import { ServiceSectionNav } from "./ServiceSectionNav";
import type { Service } from "../../data/services";

type ContractorServiceDetailsProps = {
  service: Service;
};

type ActivityGroup = {
  icon: LucideIcon;
  title: string;
  items: string[];
};

const activityGroups: ActivityGroup[] = [
  {
    icon: Building2,
    title: "Civil Construction",
    items: [
      "Residential building construction",
      "Commercial building construction",
      "Industrial building construction",
      "Office and institutional buildings",
      "Boundary wall construction",
      "Building renovation and maintenance",
    ],
  },
  {
    icon: Layers,
    title: "Infrastructure Development",
    items: [
      "Road construction and maintenance",
      "Drainage and sewerage works",
      "Culvert construction",
      "Earthwork and excavation",
      "Site development",
      "Embankment construction",
    ],
  },
  {
    icon: Landmark,
    title: "Government Contracting",
    items: [
      "Government construction projects",
      "Public infrastructure works",
      "LGED-related works",
      "PWD-related works",
      "RHD-related works",
      "City Corporation projects",
      "Municipal development projects",
    ],
  },
  {
    icon: HardHat,
    title: "Private Contracting",
    items: [
      "Private building construction",
      "Industrial and factory construction",
      "Commercial infrastructure",
      "Real estate construction support",
      "Property renovation",
      "Maintenance and repair works",
    ],
  },
  {
    icon: Package,
    title: "General Contracting & Supply",
    items: [
      "Construction material supply",
      "Cement, sand, stone, and brick supply",
      "Steel and reinforcement supply",
      "Electrical and plumbing works",
      "Labor and construction services",
      "General maintenance services",
    ],
  },
];

const projectSteps = [
  "Project planning",
  "Technical assessment",
  "Resource mobilization",
  "Material procurement",
  "Construction execution",
  "Quality control",
  "Site supervision",
  "Project completion & handover",
];

const qualityAssurance = [
  "Use of approved construction materials",
  "Compliance with project specifications",
  "Regular site supervision",
  "Quality inspection and monitoring",
  "Proper workmanship",
  "Adherence to applicable engineering standards",
];

const hseCommitments = [
  "Safe working conditions",
  "Appropriate protective equipment",
  "Responsible waste management",
  "Environmental protection",
  "Compliance with applicable safety regulations",
];

const coreValues = [
  {
    title: "Integrity",
    text: "Honesty and transparency in all business activities.",
  },
  {
    title: "Quality",
    text: "Commitment to quality construction and workmanship.",
  },
  {
    title: "Professionalism",
    text: "Maintaining professional standards across every engagement.",
  },
  {
    title: "Safety",
    text: "Ensuring safe working conditions on site.",
  },
  {
    title: "Accountability",
    text: "Taking responsibility for every commitment.",
  },
  {
    title: "Client Satisfaction",
    text: "Understanding and fulfilling client requirements.",
  },
];

const missionItems = [
  "Deliver quality construction projects.",
  "Ensure timely project completion.",
  "Maintain transparency and accountability.",
  "Develop long-term client relationships.",
  "Promote safety and environmental responsibility.",
];

const sectionLinks = [
  { id: "overview", label: "Overview" },
  { id: "activities", label: "Activities" },
  { id: "process", label: "Project process" },
  { id: "quality-hse", label: "Quality & HSE" },
  { id: "values", label: "Core values" },
];

export function ContractorServiceDetails({
  service,
}: ContractorServiceDetailsProps) {
  return (
    <>
      <ServiceProfileHero
        service={service}
        variant="default"
        eyebrow="Green Heaven · Construction & general contracting"
        promise="Building trust, delivering quality, and creating excellence across civil and infrastructure works."
        highlights={[
          "Civil, infrastructure & general contracting",
          "Government, semi-government & private sector focus",
          "8-step supervised project delivery process",
        ]}
        sectionLinks={sectionLinks}
      />

      <ServiceSectionNav links={sectionLinks} />

      <section className="section division-section--bone" id="overview">
        <div className="site-container">
          <ScrollReveal className="division-overview-grid">
            <div>
              <p className="eyebrow">Corporate profile</p>
              <h2>Dependable construction &amp; contracting in Bangladesh.</h2>
              <p className="division-lead">
                Green Heaven Construction &amp; General Contracting is a newly
                established company in Bangladesh dedicated to providing
                reliable, professional, and quality-driven construction services
                to government, semi-government, autonomous, and private sector
                organizations.
              </p>
              <p className="division-body">
                The division intends to participate in eligible government and
                private sector tenders in accordance with applicable procurement
                regulations, technical capabilities, and available resources.
              </p>
            </div>
            <div className="division-vm-stack">
              <article className="division-info-card">
                <p className="eyebrow">Our vision</p>
                <p>
                  To become one of the most trusted and recognized construction
                  and contracting companies in Bangladesh by delivering
                  excellence, quality, and sustainable infrastructure.
                </p>
              </article>
              <article className="division-info-card">
                <p className="eyebrow">Our mission</p>
                <ul className="division-check-list">
                  {missionItems.map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="contractor-activities-heading"
        className="section division-section--soft"
        id="activities"
      >
        <div className="site-container">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Business activities</p>
            <h2 id="contractor-activities-heading">
              Five core areas of construction, engineering &amp; supply.
            </h2>
            <p className="section-heading__description">
              Listed capabilities reflect the corporate profile. Confirm project
              eligibility, tender scope, and current availability directly with
              the company.
            </p>
          </ScrollReveal>

          <ScrollReveal className="division-card-grid division-card-grid--3" stagger>
            {activityGroups.map(({ icon: Icon, title, items }, index) => (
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
        aria-labelledby="contractor-process-heading"
        className="section division-section--dark"
        id="process"
      >
        <div className="site-container">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Project management</p>
            <h2 className="division-heading--light" id="contractor-process-heading">
              A systematic eight-step project delivery approach.
            </h2>
          </ScrollReveal>

          <ScrollReveal className="division-step-grid" stagger>
            {projectSteps.map((step, index) => (
              <article className="division-step-card gh-reveal-item" key={step}>
                <span className="division-step-card__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step}</h3>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="contractor-qa-heading"
        className="section division-section--bone"
        id="quality-hse"
      >
        <div className="site-container division-split-grid">
          <ScrollReveal className="division-info-card division-info-card--spacious">
            <div className="division-icon-badge division-icon-badge--light">
              <ClipboardCheck aria-hidden="true" size={22} strokeWidth={1.6} />
            </div>
            <p className="eyebrow">Quality assurance</p>
            <h2 id="contractor-qa-heading">Maintaining workmanship standards.</h2>
            <ul className="division-check-list">
              {qualityAssurance.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal className="division-info-card division-info-card--spacious" delay={80}>
            <div className="division-icon-badge division-icon-badge--light">
              <Leaf aria-hidden="true" size={22} strokeWidth={1.6} />
            </div>
            <p className="eyebrow">Health, safety &amp; environment</p>
            <h2>Committed to safe, responsible sites.</h2>
            <ul className="division-check-list">
              {hseCommitments.map((item) => (
                <li key={item}>
                  <ShieldCheck aria-hidden="true" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="contractor-values-heading"
        className="section division-section--slate"
        id="values"
      >
        <div className="site-container">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Core values</p>
            <h2 className="division-heading--light" id="contractor-values-heading">
              Six principles guiding every commitment.
            </h2>
          </ScrollReveal>

          <ScrollReveal className="division-card-grid division-card-grid--3" stagger>
            {coreValues.map((value) => (
              <article className="division-dark-card gh-reveal-item" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
