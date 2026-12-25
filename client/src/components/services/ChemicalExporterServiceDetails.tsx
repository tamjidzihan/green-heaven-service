import { useState } from "react";
import {
  Check,
  FlaskConical,
  Globe,
  PackageCheck,
  ShieldCheck,
  Ship,
} from "lucide-react";
import { ScrollReveal } from "../common/ScrollReveal";
import { ServiceProfileHero } from "./ServiceProfileHero";
import { ServiceSectionNav } from "./ServiceSectionNav";
import type { Service } from "../../data/services";

type ChemicalExporterServiceDetailsProps = {
  service: Service;
};

type ProductCategory = {
  id: string;
  title: string;
  items: string[];
};

const productCategories: ProductCategory[] = [
  {
    id: "dyeing",
    title: "Textile Dyeing Chemicals",
    items: [
      "Reactive Dyes",
      "Disperse Dyes",
      "Leveling Agents",
      "Fixing Agents",
      "Dispersing Agents",
      "Soaping Agents",
    ],
  },
  {
    id: "washing",
    title: "Garments Washing Chemicals",
    items: [
      "Cellulase Enzymes",
      "Bio-Polishing Enzymes",
      "Anti-Back Staining Agents",
      "Washing Detergents",
      "Garments Softener",
      "Neutralizing Agents",
    ],
  },
  {
    id: "finishing",
    title: "Textile Finishing Chemicals",
    items: [
      "Silicone Softener",
      "Hydrophilic Softener",
      "Nonionic Softener",
      "Water Repellent Agents",
      "Anti-Pilling Agents",
      "Wrinkle-Free Finishing Agents",
    ],
  },
  {
    id: "pretreatment",
    title: "Textile Pretreatment Chemicals",
    items: [
      "Wetting Agents",
      "Scouring Agents",
      "Bleaching Agents",
      "Sequestering Agents",
      "Peroxide Stabilizers",
    ],
  },
  {
    id: "printing",
    title: "Textile Printing Chemicals",
    items: [
      "Printing Binders",
      "Thickening Agents",
      "Pigment Printing Auxiliaries",
      "Emulsifiers",
      "Fixing Agents",
    ],
  },
  {
    id: "industrial",
    title: "Industrial Chemicals",
    items: [
      "Caustic Soda",
      "Soda Ash",
      "Hydrogen Peroxide",
      "Acetic Acid",
      "Formic Acid",
      "Sodium Hydrosulfite",
    ],
  },
];

const exportActivities = [
  "Export of garments & textile chemicals",
  "International chemical trading",
  "Textile auxiliary chemical supply",
  "Global buyer and supplier coordination",
  "Export documentation support",
  "International business development",
];

const strengths = [
  "Quality products",
  "Competitive export pricing",
  "Reliable supply chain",
  "Professional export management",
  "Customer-focused service",
  "Timely shipment coordination",
  "International business commitment",
];

const complianceItems = [
  "Quality assurance",
  "Product specifications",
  "Safety Data Sheets (SDS/MSDS)",
  "Certificate of Analysis (COA), where applicable",
  "Proper packaging and labeling",
  "Safe chemical handling",
  "Applicable export regulations",
];

const missionItems = [
  "Export quality textile chemicals to international markets.",
  "Maintain competitive pricing and reliable supply.",
  "Ensure customer satisfaction and long-term partnerships.",
  "Develop a strong international supplier and buyer network.",
  "Promote responsible chemical management.",
];

const targetMarkets = [
  "Bangladesh",
  "India",
  "Pakistan",
  "Vietnam",
  "China",
  "Turkey",
  "Indonesia",
  "Sri Lanka",
  "Other International Markets",
];

const sectionLinks = [
  { id: "overview", label: "Overview" },
  { id: "products", label: "Product range" },
  { id: "activities", label: "Export activities" },
  { id: "compliance", label: "Compliance" },
  { id: "markets", label: "Target markets" },
];

export function ChemicalExporterServiceDetails({
  service,
}: ChemicalExporterServiceDetailsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? productCategories
      : productCategories.filter((category) => category.id === selectedCategory);

  return (
    <>
      <ServiceProfileHero
        service={service}
        variant="default"
        eyebrow="Green Heaven Ltd. · Export & trading"
        promise="Quality, reliability, and global business partnership in garments and textile chemicals."
        highlights={[
          "6 product categories (dyeing, washing, finishing & more)",
          "SDS/MSDS, COA & export documentation focus",
          "Global buyer and supplier coordination",
        ]}
        sectionLinks={sectionLinks}
      />

      <ServiceSectionNav links={sectionLinks} />

      <section className="section division-section--bone" id="overview">
        <div className="site-container">
          <ScrollReveal className="division-overview-grid">
            <div>
              <p className="eyebrow">Company introduction</p>
              <h2>Your global partner in garments &amp; textile chemicals.</h2>
              <p className="division-lead">
                Green Heaven Ltd. is an export-oriented business specializing in
                garments and textile chemicals—supplying dyeing, washing,
                finishing, pretreatment, printing, enzyme, silicone softener,
                and industrial chemical products to international markets.
              </p>
              <p className="division-body">
                The division focuses on quality products, competitive pricing,
                professional service, and reliable business solutions for global
                textile and apparel buyers.
              </p>
            </div>
            <div className="division-vm-stack">
              <article className="division-info-card">
                <h3 className="division-card-subhead">Our vision</h3>
                <p>
                  To become a trusted global exporter of garments and textile
                  chemicals by establishing strong international business
                  relationships and providing quality chemical solutions.
                </p>
              </article>
              <article className="division-info-card">
                <h3 className="division-card-subhead">Our mission</h3>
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
        aria-labelledby="chemical-products-heading"
        className="section division-section--soft"
        id="products"
      >
        <div className="site-container">
          <ScrollReveal className="division-header-row">
            <div>
              <p className="eyebrow">Export product range</p>
              <h2 id="chemical-products-heading">
                Six chemical categories for textile &amp; apparel manufacturing.
              </h2>
            </div>
            <div
              aria-label="Filter product categories"
              className="services-filter-bar"
              role="group"
            >
              <button
                aria-pressed={selectedCategory === "all"}
                className={`services-filter-pill${selectedCategory === "all" ? " is-active" : ""}`}
                onClick={() => setSelectedCategory("all")}
                type="button"
              >
                <span>All</span>
                <span className="services-filter-pill__count">
                  {productCategories.length}
                </span>
              </button>
              {productCategories.map((category) => {
                const label = category.title
                  .replace("Textile ", "")
                  .replace("Garments ", "")
                  .replace(" Chemicals", "");
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    aria-pressed={isActive}
                    className={`services-filter-pill${isActive ? " is-active" : ""}`}
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    type="button"
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          <ScrollReveal className="division-card-grid division-card-grid--3" key={selectedCategory} stagger>
            {visibleCategories.map((category) => (
              <article className="division-catalog-card gh-reveal-item" key={category.id}>
                <div className="division-catalog-card__head">
                  <FlaskConical aria-hidden="true" size={20} strokeWidth={1.6} />
                  <span className="division-count-meta">
                    {category.items.length} products
                  </span>
                </div>
                <h3>{category.title}</h3>
                <ul className="division-tag-list">
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="chemical-activities-heading"
        className="section division-section--dark"
        id="activities"
      >
        <div className="site-container division-split-grid">
          <ScrollReveal>
            <div className="division-icon-badge">
              <Ship aria-hidden="true" size={22} strokeWidth={1.6} />
            </div>
            <p className="eyebrow">Export business activities</p>
            <h2 id="chemical-activities-heading">
              Coordinated trading from sourcing to export documentation.
            </h2>
            <ul className="division-dark-list">
              {exportActivities.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <div className="division-icon-badge">
              <PackageCheck aria-hidden="true" size={22} strokeWidth={1.6} />
            </div>
            <p className="eyebrow">Key strengths</p>
            <h2>Built for dependable international supply.</h2>
            <ul className="division-dark-list">
              {strengths.map((item) => (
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
        aria-labelledby="chemical-compliance-heading"
        className="section division-section--bone"
        id="compliance"
      >
        <div className="site-container division-compliance-grid">
          <ScrollReveal>
            <p className="eyebrow">Quality &amp; compliance</p>
            <h2 id="chemical-compliance-heading">
              Specifications, documentation, and responsible handling.
            </h2>
            <p className="division-lead">
              Green Heaven Ltd. focuses on supplying products that meet customer
              specifications and applicable international requirements.
            </p>
          </ScrollReveal>
          <ScrollReveal className="division-compliance-panel">
            <ul className="division-check-list division-check-list--2col">
              {complianceItems.map((item) => (
                <li key={item}>
                  <ShieldCheck aria-hidden="true" size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="chemical-markets-heading"
        className="section division-section--slate"
        id="markets"
      >
        <div className="site-container division-markets-grid">
          <ScrollReveal>
            <div className="division-icon-badge">
              <Globe aria-hidden="true" size={22} strokeWidth={1.6} />
            </div>
            <p className="eyebrow">Target markets</p>
            <h2 id="chemical-markets-heading">
              Serving textile and garments industries across key global hubs.
            </h2>
            <p className="division-dark-note">
              Export registration details (ERC, TIN, BIN) and product-specific
              documentation are shared directly upon trade enquiry.
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <ul className="division-market-pills">
              {targetMarkets.map((market) => (
                <li key={market}>{market}</li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
