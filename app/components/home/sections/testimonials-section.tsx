import type { SiteContent } from "../../../../constants/content";
import { getPublishableTestimonials } from "../../../../constants/testimonials";

type TestimonialsSectionProps = {
  content: SiteContent;
};

export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  const items = getPublishableTestimonials(content.testimonials.items);

  if (items.length === 0) {
    return null;
  }

  const { section } = content.testimonials;

  return (
    <section className="section-shell testimonials-section">
      <div className="section-heading">
        <p>{section.eyebrow}</p>
        <h2>{section.title}</h2>
      </div>
      <div className="testimonials-list" data-count={Math.min(items.length, 3)}>
        {items.map((item) => (
          <figure className="testimonial" key={`${item.name}-${item.quote}`}>
            <span aria-hidden="true" className="testimonial-mark">
              “
            </span>
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              <span className="testimonial-name">{item.name}</span>
              {item.trip ? (
                <span className="testimonial-trip">{item.trip}</span>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
