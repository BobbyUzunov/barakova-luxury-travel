/**
 * Hero background clips are self-hosted in public/videos/ (served by Vercel's
 * CDN) instead of an embedded player: no third-party requests, no plan limits,
 * and a separate vertical cut for phones so nothing gets cropped into a blur.
 *
 * Sources (Pexels license, free for commercial use):
 * - desktop: Pexels #4701090, 1920x1080, 14 s seamless loop
 * - mobile:  Pexels #31030567, 720x1280, 12 s seamless loop
 * Each poster is the first frame of its clip, so the fade-in has no jump.
 */
export const heroVideoSources = {
  desktop: {
    video: "/videos/hero-maldives-desktop.mp4",
    poster: "/videos/hero-maldives-desktop-poster.webp",
    width: 1920,
    height: 1080,
  },
  mobile: {
    video: "/videos/hero-maldives-mobile.mp4",
    poster: "/videos/hero-maldives-mobile-poster.webp",
    width: 720,
    height: 1280,
  },
} as const;

export type HeroVideoVariant = keyof typeof heroVideoSources;

export function getHeroVideoVariant(isMobile: boolean): HeroVideoVariant {
  return isMobile ? "mobile" : "desktop";
}

/**
 * Seconds of real playback before the poster may fade out.
 * `playing` alone can fire while the first frame is still decoding.
 */
export const heroVideoRevealSeconds = 0.2;

export function shouldRevealHeroVideo(currentTime: number) {
  return currentTime >= heroVideoRevealSeconds;
}

export const heroMobileMaxWidth = 767;

export function isMobileViewport() {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia(`(max-width: ${heroMobileMaxWidth}px)`).matches;
}

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
};

type HeroVideoEnvironment = {
  prefersReducedMotion: boolean;
  saveData?: boolean;
  effectiveType?: string;
  isMobile: boolean;
};

/** Pure decision so it can be unit-tested without a browser. */
export function canPlayHeroVideo({
  prefersReducedMotion,
  saveData,
  effectiveType,
  isMobile,
}: HeroVideoEnvironment) {
  if (prefersReducedMotion || saveData) {
    return false;
  }

  if (effectiveType === "2g" || effectiveType === "slow-2g") {
    return false;
  }

  // On a phone over 3G the poster beats a stalling video.
  if (isMobile && effectiveType === "3g") {
    return false;
  }

  return true;
}

export function shouldLoadHeroVideo() {
  if (typeof window === "undefined") {
    return false;
  }

  const connection = (navigator as Navigator & { connection?: NetworkInformation })
    .connection;

  return canPlayHeroVideo({
    prefersReducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches,
    saveData: connection?.saveData,
    effectiveType: connection?.effectiveType,
    isMobile: isMobileViewport(),
  });
}
