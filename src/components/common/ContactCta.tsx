import { ArrowUpRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../../data/company";
import { ScrollReveal } from "./ScrollReveal";

export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-heading" className="contact-cta">
      <ScrollReveal className="site-container contact-cta__inner">
        <div className="contact-cta__copy">
          <p className="eyebrow">Start a conversation</p>
          <h2 id="contact-cta-heading">Tell us what support you need.</h2>
          <p>
            Share your requirements by email draft or call our Dhaka office directly to discuss scope, scheduling, and next steps.
          </p>
        </div>
        <div className="contact-cta__actions">
          <Link className="button button--frost" to="/contact">
            Request a quote <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <a className="button button--glass" href={`tel:${company.hotline}`}>
            <Phone aria-hidden="true" size={15} />
            Hotline {company.hotline}
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
