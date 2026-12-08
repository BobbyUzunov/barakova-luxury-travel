import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  canPlayHeroVideo,
  getHeroVideoVariant,
  heroVideoRevealSeconds,
  heroVideoSources,
  shouldRevealHeroVideo,
} from "../constants/hero-video";

describe("hero video sources", () => {
  it("serves a landscape clip on desktop and a portrait clip on phones", () => {
    const desktop = heroVideoSources[getHeroVideoVariant(false)];
    const mobile = heroVideoSources[getHeroVideoVariant(true)];

    assert.ok(desktop.width > desktop.height);
    assert.ok(mobile.height > mobile.width);
  });

  it("self-hosts every clip and poster", () => {
    for (const source of Object.values(heroVideoSources)) {
      assert.match(source.video, /^\/videos\/.+\.mp4$/);
      assert.match(source.poster, /^\/videos\/.+\.webp$/);
    }
  });
});

describe("hero video reveal", () => {
  it("keeps the poster up until playback has actually advanced", () => {
    assert.equal(shouldRevealHeroVideo(0), false);
    assert.equal(shouldRevealHeroVideo(heroVideoRevealSeconds - 0.05), false);
    assert.equal(shouldRevealHeroVideo(heroVideoRevealSeconds), true);
  });
});

describe("hero video eligibility", () => {
  const base = { prefersReducedMotion: false, isMobile: false };

  it("plays on a normal connection", () => {
    assert.equal(canPlayHeroVideo({ ...base, effectiveType: "4g" }), true);
    assert.equal(canPlayHeroVideo({ ...base, isMobile: true }), true);
  });

  it("stays on the poster for reduced motion and data saver", () => {
    assert.equal(canPlayHeroVideo({ ...base, prefersReducedMotion: true }), false);
    assert.equal(canPlayHeroVideo({ ...base, saveData: true }), false);
  });

  it("skips video on 2G everywhere and on 3G phones", () => {
    assert.equal(canPlayHeroVideo({ ...base, effectiveType: "2g" }), false);
    assert.equal(canPlayHeroVideo({ ...base, effectiveType: "slow-2g" }), false);
    assert.equal(canPlayHeroVideo({ ...base, effectiveType: "3g" }), true);
    assert.equal(
      canPlayHeroVideo({ ...base, isMobile: true, effectiveType: "3g" }),
      false,
    );
  });
});
