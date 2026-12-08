import type { SiteContent } from "../../../../constants/content";

type TrustSectionProps = {
  content: SiteContent;
};

export function TrustSection({ content }: TrustSectionProps) {
  return (
    <section className="section-shell">
      <div className="section-heading">
        <p>{content.trustSection.eyebrow}</p>
        <h2>{content.trustSection.title}</h2>
      </div>
      <div className="trust-list">
        {content.trustItems.map((item) => (
          <article className="trust-item" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
