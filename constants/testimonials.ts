import type { Testimonial } from "./content";

/** Drops entries without a quote or a name so half-filled ones never render. */
export function getPublishableTestimonials(items: Testimonial[]) {
  return items.filter((item) => item.quote.trim() && item.name.trim());
}
