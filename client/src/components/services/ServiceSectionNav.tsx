type SectionLink = {
  id: string;
  label: string;
};

type ServiceSectionNavProps = {
  links: SectionLink[];
};

export function ServiceSectionNav({ links }: ServiceSectionNavProps) {
  if (links.length === 0) return null;

  return (
    <nav aria-label="On this page" className="service-subnav">
      <div className="site-container service-subnav__inner">
        <span className="service-subnav__label">Sections</span>
        <ul className="service-subnav__list">
          {links.map((link) => (
            <li key={link.id}>
              <a className="service-subnav__link" href={`#${link.id}`}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
