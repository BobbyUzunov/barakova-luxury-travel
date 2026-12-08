"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { DestinationFilterCopy } from "../../../constants/content";
import {
  filterDestinationsByCategory,
  getAvailableDestinationCategories,
  type DestinationCategory,
  type DestinationFilter,
} from "../../../constants/destination-categories";
import { DestinationImage } from "./destination-image";

export type DestinationCardData = {
  name: string;
  description: string;
  image: string;
  href: string;
  category: DestinationCategory;
};

type DestinationsGridProps = {
  destinations: DestinationCardData[];
  copy: DestinationFilterCopy;
};

export function DestinationsGrid({ destinations, copy }: DestinationsGridProps) {
  const [filter, setFilter] = useState<DestinationFilter>("all");
  const statusId = useId();
  const categories = getAvailableDestinationCategories(destinations);
  const visible = filterDestinationsByCategory(destinations, filter);
  const options: { value: DestinationFilter; label: string }[] = [
    { value: "all", label: copy.all },
    ...categories.map((category) => ({
      value: category,
      label: copy.categories[category],
    })),
  ];

  return (
    <>
      {categories.length > 1 ? (
        <div
          aria-describedby={statusId}
          aria-label={copy.groupLabel}
          className="destination-filters"
          role="group"
        >
          {options.map((option) => (
            <button
              aria-pressed={filter === option.value}
              className="destination-filter"
              key={option.value}
              onClick={() => setFilter(option.value)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
      <p aria-live="polite" className="sr-only" id={statusId}>
        {copy.resultsLabel.replace("{count}", String(visible.length))}
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map(({ destination }) => (
          <Link
            className="destination-card"
            href={destination.href}
            key={destination.href}
            scroll={false}
          >
            <div className="destination-media">
              <DestinationImage
                alt={destination.name}
                remoteSrc={destination.image}
              />
              <div className="destination-overlay" />
              <div className="destination-content">
                <h3>{destination.name}</h3>
                <span />
                <p>{destination.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
