/**
 * Destination categories for the filter above the destinations grid.
 * Order here is the order of the filter chips.
 */
export const destinationCategories = ["islands", "cities", "europe"] as const;

export type DestinationCategory = (typeof destinationCategories)[number];

export type DestinationFilter = "all" | DestinationCategory;

/**
 * Filters while keeping each destination's original index, because detail
 * page slugs are looked up by index (see getDestinationSlug).
 */
export function filterDestinationsByCategory<
  T extends { category: DestinationCategory },
>(destinations: readonly T[], filter: DestinationFilter) {
  return destinations
    .map((destination, index) => ({ destination, index }))
    .filter(
      ({ destination }) => filter === "all" || destination.category === filter,
    );
}

/** Only offer chips for categories that currently have destinations. */
export function getAvailableDestinationCategories(
  destinations: readonly { category: DestinationCategory }[],
) {
  return destinationCategories.filter((category) =>
    destinations.some((destination) => destination.category === category),
  );
}
