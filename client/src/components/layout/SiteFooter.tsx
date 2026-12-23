import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../../data/company";
import { services } from "../../data/services";

export function SiteFooter() {
  const featuredDivisions = services.filter(
    (service) => service.category === "primary" || service.slug === "rafi-real-estate",
  );

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link aria-label="Green Heaven Service home" className="brand" to="/">
              <span className="brand__mark" aria-hidden="true">
                <img alt="" src="/assets/greenheavenservice_logo.svg" />
              </span>
              <span className="brand__name">
                Green Heaven <span>Service</span>
              </span>
            </Link>
            <p className="footer-brand__slogan">{company.slogan}</p>
            <p className="footer-brand__meta">
              <ShieldCheck aria-hidden="true" size={14} />
              <span>Est. {company.established} · License: {company.tradeLicense}</span>
            </p>
            <a className="footer-brand__email" href={`mailto:${company.email}`}>
              <Mail aria-hidden="true" size={15} />
              <span>{company.email}</span>
            </a>
          </div>

          <div className="footer-column">
            <h2>Company</h2>
            <Link to="/about">About us</Link>
            <Link to="/services">All divisions</Link>
            <Link to="/quality-safety">Quality & Safety</Link>
            <Link to="/contact">Contact & enquiry</Link>
            <Link to="/login">Client portal</Link>
          </div>

          <div className="footer-column">
            <h2>Key Divisions</h2>
            {featuredDivisions.map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`}>
                {service.title}
              </Link>
            ))}
            <Link className="footer-all-services" to="/services">
              View all {services.length} divisions <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </div>

          <div className="footer-column footer-contact">
            <h2>Head Office</h2>
            {company.phoneNumbers.map((phone) => (
              <a className="footer-phone-link" href={`tel:${phone.tel}`} key={phone.label}>
                <Phone aria-hidden="true" size={15} />
                <span>
                  <strong className="footer-phone-tag">{phone.label}:</strong> {phone.number}
                </span>
              </a>
            ))}
            <p className="footer-address">
              <MapPin aria-hidden="true" size={15} />
              <span>{company.address}</span>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {company.name}</p>
          <p>{company.philosophy}</p>
          <Link to="/privacy-policy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
