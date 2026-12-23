import { useState } from "react";
import { ContactCta } from "../components/common/ContactCta";
import { PageIntro } from "../components/common/PageIntro";
import { ScrollReveal } from "../components/common/ScrollReveal";
import { SectionHeading } from "../components/common/SectionHeading";
import { Seo } from "../components/common/Seo";
import { ServiceGrid } from "../components/services/ServiceGrid";
import { services } from "../data/services";

type FilterKey = "all" | "primary" | "confirmed" | "other";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All divisions" },
  { key: "primary", label: "Core services" },
  { key: "confirmed", label: "Detailed profiles" },
  { key: "other", label: "Scope to confirm" },
];

export function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredServices = services.filter((service) => {
    if (activeFilter === "primary") return service.category === "primary";
    if (activeFilter === "confirmed") return Boolean(service.detailsConfirmed);
    if (activeFilter === "other") return !service.detailsConfirmed;
    return true;
  });

  const getCount = (key: FilterKey) => {
    if (key === "primary") return services.filter((s) => s.category === "primary").length;
    if (key === "confirmed") return services.filter((s) => s.detailsConfirmed).length;
    if (key === "other") return services.filter((s) => !s.detailsConfirmed).length;
    return services.length;
  };

  return (
    <>
      <Seo
        title="Services & Business Concerns | Green Heaven Service"
        description="Explore the Green Heaven Service portfolio, including detailed security, cleaning, pest-control, and Rafi Real Estate information."
      />
      <PageIntro
        description="Browse the services described in detail in the company materials and other listed business concerns. Where an activity's scope is not documented, contact the company to confirm current details."
        eyebrow="Our services"
        title="Core services and other listed activities."
      />
      <section className="section section--bone">
        <div className="site-container">
          <ScrollReveal className="services-directory__header">
            <SectionHeading
              description="Explore security, cleaning, pest control, and Rafi Real Estate. The remaining business concerns are listed with clear notes where their scope needs confirmation."
              eyebrow="Service catalogue"
              title="All services & business divisions."
            />
            <div
              aria-label="Filter divisions"
              className="services-filter-bar"
              role="group"
            >
              {FILTERS.map(({ key, label }) => {
                const isActive = activeFilter === key;
                return (
                  <button
                    aria-pressed={isActive}
                    className={`services-filter-pill${isActive ? " is-active" : ""}`}
                    key={key}
                    onClick={() => setActiveFilter(key)}
                    type="button"
                  >
                    <span>{label}</span>
                    <span className="services-filter-pill__count">{getCount(key)}</span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
          <ServiceGrid key={activeFilter} services={filteredServices} />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
