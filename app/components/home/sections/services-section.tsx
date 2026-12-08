import type { SiteContent } from "../../../../constants/content";

type ServicesSectionProps = {
  content: SiteContent;
};

export function ServicesSection({ content }: ServicesSectionProps) {
  return (
    <section className="section-shell services-section" id="services">
      <div className="section-heading">
        <p>{content.servicesSection.eyebrow}</p>
        <h2>{content.servicesSection.title}</h2>
      </div>
      <div className="services-grid">
        {content.services.map((service, index) => (
          <article
            className="service-item animate-soft-in"
            style={{ animationDelay: `${index * 70}ms` }}
            key={service.title}
          >
            <span className="service-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
