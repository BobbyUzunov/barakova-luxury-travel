import Link from "next/link";
import type { Locale, SiteContent } from "../../../../constants/content";
import { localePath } from "../../../../constants/i18n";
import { getDestinationSlug } from "../../../../constants/seo-content";
import { DestinationsGrid } from "../destinations-grid";

type DestinationsSectionProps = {
  content: SiteContent;
  locale: Locale;
  /** The hub page has its own h1 and is itself the "view all" target. */
  hideHeading?: boolean;
};

export function DestinationsSection({
  content,
  hideHeading = false,
  locale,
}: DestinationsSectionProps) {
  return (
    <section className="section-shell" id="destinations">
      {hideHeading ? null : (
        <div className="section-heading">
          <p>{content.destinationsSection.eyebrow}</p>
          <h2>{content.destinationsSection.title}</h2>
          {content.destinationsSection.viewAllLabel ? (
            <Link
              className="section-view-all"
              href={localePath(locale, "/destinations")}
            >
              {content.destinationsSection.viewAllLabel}
            </Link>
          ) : null}
        </div>
      )}
      <DestinationsGrid
        copy={content.destinationFilters}
        destinations={content.destinations.map((destination, index) => ({
          name: destination.name,
          description: destination.description,
          image: destination.image,
          category: destination.category,
          href: localePath(locale, `/destinations/${getDestinationSlug(index)}`),
        }))}
      />
    </section>
  );
}
