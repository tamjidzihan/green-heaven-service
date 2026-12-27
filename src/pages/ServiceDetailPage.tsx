import { Suspense, lazy, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  ListChecks,
  MapPin,
  Phone,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ContactCta } from "../components/common/ContactCta";
import { ScrollReveal } from "../components/common/ScrollReveal";
import { Seo } from "../components/common/Seo";
import { ServiceProfileHero } from "../components/services/ServiceProfileHero";
import { ServiceSectionNav } from "../components/services/ServiceSectionNav";
import { services, type Service } from "../data/services";
import { NotFoundPage } from "./NotFoundPage";

const SecurityServiceDetails = lazy(() =>
  import("../components/services/SecurityServiceDetails").then((m) => ({
    default: m.SecurityServiceDetails,
  })),
);
const CleaningServiceDetails = lazy(() =>
  import("../components/services/CleaningServiceDetails").then((m) => ({
    default: m.CleaningServiceDetails,
  })),
);
const PestControlServiceDetails = lazy(() =>
  import("../components/services/PestControlServiceDetails").then((m) => ({
    default: m.PestControlServiceDetails,
  })),
);
const ChemicalExporterServiceDetails = lazy(() =>
  import("../components/services/ChemicalExporterServiceDetails").then((m) => ({
    default: m.ChemicalExporterServiceDetails,
  })),
);
const ContractorServiceDetails = lazy(() =>
  import("../components/services/ContractorServiceDetails").then((m) => ({
    default: m.ContractorServiceDetails,
  })),
);
const DairyFarmServiceDetails = lazy(() =>
  import("../components/services/DairyFarmServiceDetails").then((m) => ({
    default: m.DairyFarmServiceDetails,
  })),
);
const EventsManagementServiceDetails = lazy(() =>
  import("../components/services/EventsManagementServiceDetails").then((m) => ({
    default: m.EventsManagementServiceDetails,
  })),
);
const LandKeepingServiceDetails = lazy(() =>
  import("../components/services/LandKeepingServiceDetails").then((m) => ({
    default: m.LandKeepingServiceDetails,
  })),
);

// O(1) lookup map including legacy route aliases (js-index-maps)
const SERVICE_BY_SLUG = new Map<string, Service>();
for (const item of services) {
  SERVICE_BY_SLUG.set(item.slug, item);
  if (item.aliases) {
    for (const alias of item.aliases) {
      SERVICE_BY_SLUG.set(alias, item);
    }
  }
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = slug ? SERVICE_BY_SLUG.get(slug) : undefined;

  if (!service) return <NotFoundPage />;

  const isAdditional = service.category === "additional";
  const relatedServices = services
    .filter(
      (item) =>
        item.slug !== service.slug &&
        (item.category === "primary" || item.detailsConfirmed),
    )
    .slice(0, 3);

  const genericSectionLinks = [
    ...(service.companyProfile ? [{ id: "company-profile", label: "Overview" }] : []),
    ...(service.offerings.length > 0 ? [{ id: "capabilities", label: "Capabilities" }] : []),
    ...(service.project ? [{ id: "featured-project", label: "Project" }] : []),
    ...(service.guides?.length ? [{ id: "service-guide", label: "Guide" }] : []),
    ...(service.process?.length ? [{ id: "service-process-section", label: "Process" }] : []),
    ...(service.faqs?.length ? [{ id: "faqs", label: "FAQs" }] : []),
  ];

  const profileDetails =
    service.slug === "green-heaven-security-service" ? (
      <SecurityServiceDetails service={service} />
    ) : service.slug === "green-heaven-cleaning-service" ? (
      <CleaningServiceDetails service={service} />
    ) : service.slug === "green-heaven-pest-control-service" ? (
      <PestControlServiceDetails service={service} />
    ) : service.slug === "garments-textile-chemicals-exporter" ? (
      <ChemicalExporterServiceDetails service={service} />
    ) : service.slug === "first-class-contractor" ? (
      <ContractorServiceDetails service={service} />
    ) : service.slug === "green-heaven-dairy-farm-1" ? (
      <DairyFarmServiceDetails service={service} />
    ) : service.slug === "green-heaven-events-management-service" ? (
      <EventsManagementServiceDetails service={service} />
    ) : service.slug === "green-heaven-land-keeping" ? (
      <LandKeepingServiceDetails service={service} />
    ) : null;

  return (
    <>
      <Seo
        title={`${service.title} | Green Heaven Service`}
        description={service.shortDescription}
      />
      {profileDetails ? (
        <Suspense
          fallback={
            <div
              aria-busy="true"
              className="route-fallback"
              data-route-loading="true"
              role="status"
            >
              <span className="sr-only">Loading service details…</span>
            </div>
          }
        >
          {profileDetails}
        </Suspense>
      ) : (
        <>
          <ServiceProfileHero
            eyebrow={isAdditional ? "Listed activity" : "Core service"}
            highlights={
              service.detailsConfirmed
                ? service.offerings.slice(0, 3)
                : ["Contact the company to confirm current scope"]
            }
            promise={
              service.project
                ? "Safe housing is our commitment."
                : service.detailsConfirmed
                  ? "Documented capabilities confirmed in the company profile."
                  : "Scope and availability confirmed on enquiry."
            }
            sectionLinks={service.detailsConfirmed ? genericSectionLinks : []}
            service={service}
            variant="default"
          />

          {service.detailsConfirmed ? (
            <>
              <ServiceSectionNav links={genericSectionLinks} />

              {service.companyProfile && (
                <section
                  aria-labelledby="company-profile-heading"
                  className="section section--bone"
                  id="company-profile"
                >
                  <div className="site-container service-profile">
                    <p className="eyebrow">Our approach</p>
                    <h2 id="company-profile-heading">A commitment to quality and trust.</h2>
                    <div className="service-profile__copy">
                      {service.companyProfile.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {service.offerings.length > 0 && (
                <section
                  aria-labelledby="service-capabilities"
                  className="section section--bone"
                  id="capabilities"
                >
                  <ScrollReveal className="site-container service-detail__capabilities">
                    <div>
                      <p className="eyebrow">Service capabilities</p>
                      <h2 id="service-capabilities">What the company profile describes.</h2>
                      <ul className="offering-list">
                        {service.offerings.map((offering) => (
                          <li key={offering}>
                            <Check aria-hidden="true" size={18} />
                            {offering}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {service.approach.length > 0 && (
                      <aside className="approach-card">
                        <p className="eyebrow">Operating approach</p>
                        <h3>Planned around the service and setting.</h3>
                        <ul>
                          {service.approach.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </aside>
                    )}
                  </ScrollReveal>
                </section>
              )}

              {service.project && (
                <section
                  aria-labelledby="service-project-heading"
                  className="section service-project"
                  id="featured-project"
                >
                  <div className="site-container service-project__grid">
                    <div className="service-project__visual">
                      <div className="service-project__visual-meta">
                        <span>Project highlight</span>
                        <span>Dhaka, Bangladesh</span>
                      </div>
                      <figure className="service-project__figure">
                        <img
                          alt={service.project.imageAlt}
                          decoding="async"
                          height={1100}
                          loading="lazy"
                          src={service.project.image}
                          width={1041}
                        />
                        <figcaption>
                          <span>{service.project.name}</span>
                          <span>Rafi Real Estat Ltd.</span>
                        </figcaption>
                      </figure>
                      <p className="service-project__visual-note">
                        Safe housing is our commitment.
                      </p>
                    </div>
                    <div className="service-project__details">
                      <p className="eyebrow">Featured project</p>
                      <h2 id="service-project-heading">{service.project.name}</h2>
                      <div className="service-project__location">
                        <MapPin aria-hidden="true" size={20} />
                        <div>
                          <span>Project location</span>
                          <address>{service.project.address}</address>
                        </div>
                      </div>
                      <div className="service-project__contacts">
                        <div className="service-project__contact">
                          <p><Phone aria-hidden="true" size={16} /> Hotline</p>
                          <a href={`tel:${service.project.hotline}`}>
                            {service.project.hotline}
                            <ArrowUpRight aria-hidden="true" size={16} />
                          </a>
                        </div>
                        <div className="service-project__contact">
                          <p><Phone aria-hidden="true" size={16} /> Land wanted</p>
                          <div>
                            {service.project.landWantedPhones.map((phone) => (
                              <a href={`tel:${phone}`} key={phone}>
                                {phone}
                                <ArrowUpRight aria-hidden="true" size={16} />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {service.guides && service.guides.length > 0 && (
                <section
                  aria-labelledby="service-guide-heading"
                  className="section service-guide"
                  id="service-guide"
                >
                  <div className="site-container">
                    <ScrollReveal className="section-heading service-guide__heading">
                      <p className="eyebrow">Service guide</p>
                      <h2 id="service-guide-heading">What this service can include.</h2>
                      {service.guidesDescription && (
                        <p className="section-heading__description">
                          {service.guidesDescription}
                        </p>
                      )}
                    </ScrollReveal>
                    <ScrollReveal className="service-guide__grid" stagger>
                      {service.guides.map((guide, index) => (
                        <article
                          className="service-guide-card gh-reveal-item"
                          key={guide.title}
                          style={{
                            "--stagger-delay": `${index * 80}ms`,
                          } as CSSProperties}
                        >
                          <span className="service-guide-card__number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <h3>{guide.title}</h3>
                          <p>{guide.description}</p>
                        </article>
                      ))}
                    </ScrollReveal>
                  </div>
                </section>
              )}

              {service.process && service.process.length > 0 && (
                <section
                  aria-labelledby="service-process"
                  className="section service-process"
                  id="service-process-section"
                >
                  <div className="site-container">
                    <ScrollReveal>
                      <div className="section-heading">
                        <p className="eyebrow">A documented approach</p>
                        <h2 id="service-process">How the work is described.</h2>
                      </div>
                    </ScrollReveal>
                    <ScrollReveal className="service-process__steps" stagger>
                      {service.process.map((step, index) => (
                        <article className="service-process__step gh-reveal-item" key={step}>
                          <span className="service-process__number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <p>{step}</p>
                        </article>
                      ))}
                    </ScrollReveal>
                  </div>
                </section>
              )}

              {service.faqs && service.faqs.length > 0 && (
                <section
                  aria-labelledby="service-faqs"
                  className="section section--bone"
                  id="faqs"
                >
                  <ScrollReveal className="site-container service-faqs">
                    <div>
                      <p className="eyebrow">Helpful information</p>
                      <h2 id="service-faqs">Frequently asked questions.</h2>
                      <p>
                        Answers reflect the company information currently available.
                        Confirm project-specific details with the team.
                      </p>
                    </div>
                    <div className="service-faqs__list">
                      {service.faqs.map(({ question, answer }) => (
                        <details className="service-faq" key={question}>
                          <summary>
                            <span>{question}</span>
                            <ChevronDown aria-hidden="true" className="service-faq__chevron" size={19} />
                          </summary>
                          <p>{answer}</p>
                        </details>
                      ))}
                    </div>
                  </ScrollReveal>
                </section>
              )}
            </>
          ) : (
            <section className="section section--bone">
              <ScrollReveal className="site-container additional-note">
                <ClipboardCheck aria-hidden="true" size={27} />
                <div>
                  <p className="eyebrow">Confirming the scope</p>
                  <h2>Let's discuss what this activity currently includes.</h2>
                  <p>
                    The available profile lists this business concern without
                    detailing its current services, products, operating methods, or
                    availability. Contact Green Heaven Service to confirm the scope
                    before making plans.
                  </p>
                  <Link className="text-link" to="/contact">
                    Contact Green Heaven Service <ArrowRight aria-hidden="true" size={15} />
                  </Link>
                </div>
              </ScrollReveal>
            </section>
          )}
        </>
      )}

      {relatedServices.length > 0 && (
        <section className="related-services section--soft">
          <ScrollReveal className="site-container related-services__inner" stagger>
            <div className="gh-reveal-item">
              <p className="eyebrow">Explore the portfolio</p>
              <h2>More from Green Heaven Service</h2>
            </div>
            <div className="related-services__links gh-reveal-item">
              {relatedServices.map((item) => (
                <Link key={item.slug} to={`/services/${item.slug}`}>
                  {item.title}<ArrowRight aria-hidden="true" size={16} />
                </Link>
              ))}
              <Link to="/services">
                All listed services<ListChecks aria-hidden="true" size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </section>
      )}
      <ContactCta />
    </>
  );
}
