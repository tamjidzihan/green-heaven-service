import {
  Check,
  Compass,
  Info,
  Layers,
  Ruler,
  ShieldCheck,
  Sun,
  Wind,
} from "lucide-react";
import { ScrollReveal } from "../common/ScrollReveal";
import { ServiceProfileHero } from "./ServiceProfileHero";
import { ServiceSectionNav } from "./ServiceSectionNav";
import type { Service } from "../../data/services";

type DairyFarmServiceDetailsProps = {
  service: Service;
};

const shedDimensions = [
  { label: "Cow standing length", value: "6–8 ft (7 ft standard; 8 ft preferred if space allows)" },
  { label: "Feeding & water trough (Chari)", value: "2.5 ft in front of each cow" },
  { label: "Rear manure drain", value: "0.5 ft per row (open drain: 0.5–1.5 ft wide × 1–2.5 ft deep)" },
  { label: "Depth per row", value: "10 ft (20 ft for two rows)" },
  { label: "Central walkway", value: "4–10 ft (4 ft minimum)" },
  { label: "Total width (2 rows × 5 cows)", value: "24 ft (with 4 ft walkway)" },
  { label: "Bay width per cow", value: "4 ft (4.5 ft if space allows) → 20 ft for 5 cows" },
  { label: "Total shed length", value: "24 ft including 4 ft gate (20 ft if gate is centered)" },
  { label: "Roof height", value: "10–15 ft standard; 40–50 ft in large modern farms" },
];

const headToHeadPros = [
  "Convenient feeding from a shared central passage.",
  "Lower gas buildup inside since dung and urine fall outward.",
  "Reduced risk of manure contaminating the feed area.",
  "Supports open yards behind cows when keeping animals separated.",
];

const tailToTailPros = [
  "Better natural light and airflow with cows facing outward.",
  "Faster, easier dung and urine cleaning along one central lane.",
  "Convenient milking from the middle corridor for both rows.",
  "Lower respiratory and contact-disease transmission between facing rows.",
  "A single central drainage line can serve both rows.",
  "Faster and simpler bathing and washdown.",
];

const shelterGuidance = [
  {
    icon: Sun,
    title: "Roofing materials",
    items: [
      "Cast-iron / heavy insulated roofing: higher upfront cost, stronger summer heat control—heat stress is the primary local concern.",
      "Tin (corrugated metal) sheets: lower cost, hotter in summer and colder in winter; underside insulation helps manage heat.",
      "Plastic / translucent sheets: rust-free, resists solar heat buildup, and lets natural daylight enter.",
    ],
  },
  {
    icon: Wind,
    title: "Perimeter walls & ventilation",
    items: [
      "A 2.5 ft low wall is ideal for open airflow.",
      "Where security is a concern, tin siding up to 3 ft with closeable windows allows outside feeding and nighttime protection.",
      "Net enclosures are recommended where possible because summer heat—not winter cold—is the main challenge in Bangladesh.",
    ],
  },
  {
    icon: Layers,
    title: "Partitions & drainage safety",
    items: [
      "Pipe or stall dividers help direct waste backward and make cleaning easier.",
      "Avoid overcrowding dividers where lying down could expose udders/teats to adjacent waste.",
      "Keep open drains from being excessively deep to reduce the risk of hooves slipping or falling inside.",
    ],
  },
  {
    icon: Compass,
    title: "East–West shed orientation",
    items: [
      "Elongating the shed east–west helps humid summer winds from the Bay of Bengal move freely through the building.",
      "Sunlight reaches the rear side of the cows and manure area, assisting natural drying and disinfection.",
      "North–south layouts risk direct sunlight shining straight into the cows' faces.",
    ],
  },
];

const sectionLinks = [
  { id: "overview", label: "Overview" },
  { id: "dimensions", label: "Dimensions" },
  { id: "layouts", label: "Row layouts" },
  { id: "feeding-floor", label: "Feeding & floor" },
  { id: "shelter", label: "Roof & airflow" },
];

export function DairyFarmServiceDetails({
  service,
}: DairyFarmServiceDetailsProps) {
  return (
    <>
      <ServiceProfileHero
        service={service}
        variant="default"
        eyebrow="Dairy farm · Cow shed design guide"
        promise="Comfortable housing is one of the core foundations of a healthy, profitable dairy farm."
        highlights={[
          "10-cow two-row sizing (24 ft × 24 ft)",
          "Head-to-head vs. tail-to-tail layout trade-offs",
          "Feeding trough, flooring, roof & airflow guide",
        ]}
        sectionLinks={sectionLinks}
      />

      <ServiceSectionNav links={sectionLinks} />

      <section className="section division-section--bone" id="overview">
        <div className="site-container division-overview-grid">
          <ScrollReveal>
            <p className="eyebrow">Technical reference</p>
            <h2>Practical principles for building a comfortable cow shed.</h2>
            <p className="division-lead">
              Providing comfortable, well-ventilated housing is essential to
              dairy farm performance. This guide summarizes practical shed
              dimensions, row arrangements, flooring slopes, feeding troughs,
              and orientation suited to Bangladesh’s climate.
            </p>
            <p className="division-body">
              Authored by <strong>Md. Rabiul Karim</strong>, Managing Director,
              Green Heaven Dairy Farm Unit-1.
            </p>
          </ScrollReveal>
          <ScrollReveal className="division-notice-card">
            <Info aria-hidden="true" size={20} />
            <div>
              <h3>Confirming commercial scope</h3>
              <p>
                This page currently serves as a technical housing reference.
                Contact Green Heaven Service to confirm current dairy farm
                operations, products, availability, or site visits.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="dairy-dimensions-heading"
        className="section division-section--soft"
        id="dimensions"
      >
        <div className="site-container">
          <ScrollReveal className="pest-profile__products-heading">
            <div>
              <p className="eyebrow">Shed layout &amp; capacity planning</p>
              <h2 id="dairy-dimensions-heading">
                Reference dimensions for a 10-cow, two-row shed.
              </h2>
            </div>
            <Ruler aria-hidden="true" size={32} strokeWidth={1.3} />
          </ScrollReveal>
          <p className="pest-profile__scroll-hint">
            Swipe horizontally on smaller screens to view all columns.
          </p>
          <div
            aria-label="Cow shed reference dimensions for 10 cows in two rows"
            className="pest-profile__table-wrap"
            role="region"
            tabIndex={0}
          >
            <ScrollReveal>
              <table className="pest-products-table">
                <thead>
                  <tr>
                    <th scope="col">Element</th>
                    <th scope="col">Recommended measurement</th>
                  </tr>
                </thead>
                <tbody>
                  {shedDimensions.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="dairy-layouts-heading"
        className="section division-section--dark"
        id="layouts"
      >
        <div className="site-container">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Row orientation</p>
            <h2 className="division-heading--light" id="dairy-layouts-heading">
              Head-to-head vs. tail-to-tail arrangements.
            </h2>
            <p className="division-dark-note">
              Tail-to-tail generally offers stronger airflow, cleaning efficiency,
              milking access, and disease control. Head-to-head remains the
              practical choice when cows must be separated toward outer yards or
              perimeter security limits outside feeding access.
            </p>
          </ScrollReveal>

          <ScrollReveal className="division-split-grid" stagger>
            <article className="division-dark-card gh-reveal-item">
              <span className="division-index division-index--light">Option A</span>
              <h3>Head-to-head layout</h3>
              <p className="division-dark-card__sub">
                Cows face each other across the central passage; dung falls outward.
              </p>
              <ul className="division-dark-list">
                {headToHeadPros.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="division-dark-card division-dark-card--accent gh-reveal-item">
              <span className="division-index division-index--light">
                Option B · Often preferred
              </span>
              <h3>Tail-to-tail layout</h3>
              <p className="division-dark-card__sub">
                Cows face outward toward fresh air; dung collects in the central lane.
              </p>
              <ul className="division-dark-list">
                {tailToTailPros.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="dairy-feeding-heading"
        className="section division-section--bone"
        id="feeding-floor"
      >
        <div className="site-container division-split-grid">
          <ScrollReveal className="division-info-card division-info-card--spacious">
            <p className="eyebrow">Floor construction &amp; slope</p>
            <h2 id="dairy-feeding-heading">Easy to clean, safe underfoot.</h2>
            <ul className="division-check-list">
              <li>
                <ShieldCheck aria-hidden="true" size={16} />
                <span>
                  <strong>Brick laying:</strong> Lay over sand and seal every
                  joint thoroughly with cement-sand mortar to prevent bricks from
                  lifting over 4–5 years and trapping urine or mud.
                </span>
              </li>
              <li>
                <ShieldCheck aria-hidden="true" size={16} />
                <span>
                  <strong>Cement casting:</strong> Provides a continuous surface
                  but requires proper curing and grip finishing to avoid cows
                  slipping and falling.
                </span>
              </li>
              <li>
                <ShieldCheck aria-hidden="true" size={16} />
                <span>
                  <strong>Drainage slope:</strong> Crown the central walkway so
                  water drains toward both sides. Slope standing floors from
                  front to drain at roughly <strong>0.25 in/ft</strong> for cows
                  (approx. <strong>2–3 in</strong> over an 8 ft run) and{" "}
                  <strong>0.50 in/ft</strong> for bulls (approx.{" "}
                  <strong>4–5 in</strong> over 8 ft).
                </span>
              </li>
            </ul>
          </ScrollReveal>

          <ScrollReveal className="division-info-card division-info-card--spacious" delay={80}>
            <p className="eyebrow">Feeding &amp; water trough (Chari)</p>
            <h2>Low-level feeding supports natural digestion.</h2>
            <p className="division-body">
              Cows naturally graze downward, which stimulates saliva production
              that aids digestion. Raised “dining-table” mangers add cost and
              reduce natural posture.
            </p>
            <ul className="division-check-list">
              <li>
                <Check aria-hidden="true" size={16} />
                <span>
                  <strong>Low trough height:</strong> Keep the inner wall low
                  (approx. <strong>12 in</strong> inside,{" "}
                  <strong>18 in</strong> outside) and <strong>2.5 ft</strong>{" "}
                  deep to minimize feed waste while keeping feeding close to the
                  floor.
                </span>
              </li>
              <li>
                <Check aria-hidden="true" size={16} />
                <span>
                  <strong>Shared water option (two 4 ft bays = 8 ft):</strong> A
                  central <strong>2 ft</strong> water trough leaves{" "}
                  <strong>3 ft</strong> of feed space per cow.
                </span>
              </li>
              <li>
                <Check aria-hidden="true" size={16} />
                <span>
                  <strong>Separate water option (4 ft bay):</strong> Allocate{" "}
                  <strong>2.5 ft</strong> for feed and <strong>1.5 ft</strong>{" "}
                  for individual water—helps reduce cross-infection and lets
                  caretakers monitor each animal’s water intake.
                </span>
              </li>
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section
        aria-labelledby="dairy-shelter-heading"
        className="section division-section--slate"
        id="shelter"
      >
        <div className="site-container">
          <ScrollReveal className="section-heading">
            <p className="eyebrow">Roof, walls, drainage &amp; orientation</p>
            <h2 className="division-heading--light" id="dairy-shelter-heading">
              Designing for airflow and heat management.
            </h2>
          </ScrollReveal>

          <ScrollReveal className="division-card-grid division-card-grid--2" stagger>
            {shelterGuidance.map(({ icon: Icon, title, items }) => (
              <article className="division-dark-card gh-reveal-item" key={title}>
                <div className="division-icon-badge">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.6} />
                </div>
                <h3>{title}</h3>
                <ul className="division-dark-list">
                  {items.map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
