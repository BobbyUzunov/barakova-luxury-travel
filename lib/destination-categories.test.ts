import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { contentBg } from "../constants/content-bg";
import { contentEn } from "../constants/content-en";
import {
  destinationCategories,
  filterDestinationsByCategory,
  getAvailableDestinationCategories,
} from "../constants/destination-categories";

describe("destination categories", () => {
  it("gives every destination a known category, the same in BG and EN", () => {
    assert.equal(contentBg.destinations.length, contentEn.destinations.length);
    contentBg.destinations.forEach((destination, index) => {
      assert.ok(destinationCategories.includes(destination.category));
      assert.equal(destination.category, contentEn.destinations[index].category);
    });
  });

  it("labels every category in both languages", () => {
    for (const content of [contentBg, contentEn]) {
      for (const category of destinationCategories) {
        assert.ok(content.destinationFilters.categories[category]);
      }
      assert.match(content.destinationFilters.resultsLabel, /\{count\}/);
    }
  });

  it("keeps the original index so detail links still match", () => {
    const filtered = filterDestinationsByCategory(contentBg.destinations, "europe");
    assert.ok(filtered.length > 0);
    for (const { destination, index } of filtered) {
      assert.equal(destination.category, "europe");
      assert.equal(contentBg.destinations[index], destination);
    }
  });

  it("shows everything for 'all' and only offers categories in use", () => {
    assert.equal(
      filterDestinationsByCategory(contentBg.destinations, "all").length,
      contentBg.destinations.length,
    );
    assert.deepEqual(
      getAvailableDestinationCategories([{ category: "islands" }]),
      ["islands"],
    );
  });
});
