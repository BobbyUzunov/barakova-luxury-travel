"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  getHeroVideoVariant,
  heroMobileMaxWidth,
  heroVideoSources,
  shouldLoadHeroVideo,
  shouldRevealHeroVideo,
} from "../../../constants/hero-video";

const VIDEO_LOAD_TIMEOUT_MS = 12_000;
const mobileMediaQuery = `(max-width: ${heroMobileMaxWidth}px)`;

function subscribeToMobileViewport(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(mobileMediaQuery);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getMobileViewportSnapshot() {
  return window.matchMedia(mobileMediaQuery).matches;
}

type HeroBackgroundProps = {
  imageAlt: string;
  onVideoActiveChange?: (active: boolean) => void;
};

export function HeroBackground({
  imageAlt,
  onVideoActiveChange,
}: HeroBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useSyncExternalStore(
    subscribeToMobileViewport,
    getMobileViewportSnapshot,
    () => false,
  );
  const variant = getHeroVideoVariant(isMobile);
  const source = heroVideoSources[variant];
  const [isVisible, setIsVisible] = useState(false);
  const [loadVideo, setLoadVideo] = useState(false);
  // Tracked per variant so a resize across the breakpoint starts clean.
  const [playingVariant, setPlayingVariant] = useState<string | null>(null);
  const [failedVariant, setFailedVariant] = useState<string | null>(null);
  const videoPlaying = playingVariant === variant;
  const videoFailed = failedVariant === variant;

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
        }
      },
      { rootMargin: "120px 0px", threshold: 0.12 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !shouldLoadHeroVideo()) {
      return;
    }

    // Let the poster paint first; the clip starts one frame later.
    const frameId = window.requestAnimationFrame(() => setLoadVideo(true));
    return () => window.cancelAnimationFrame(frameId);
  }, [isVisible, isMobile]);

  useEffect(() => {
    if (!loadVideo || videoFailed || videoPlaying) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setFailedVariant(variant);
    }, VIDEO_LOAD_TIMEOUT_MS);

    return () => window.clearTimeout(timeoutId);
  }, [loadVideo, variant, videoFailed, videoPlaying]);

  const showVideo = loadVideo && !videoFailed;
  const videoActive = showVideo && videoPlaying;

  useEffect(() => {
    onVideoActiveChange?.(videoActive);
  }, [onVideoActiveChange, videoActive]);

  return (
    <div aria-hidden="true" className="hero-media" ref={containerRef}>
      <Image
        alt={imageAlt}
        className={`hero-image${videoActive ? " hero-image--video-ready" : ""}`}
        fetchPriority="high"
        fill
        priority
        quality={isMobile ? 72 : 85}
        sizes="100vw"
        src={source.poster}
      />
      {showVideo ? (
        <div className={`hero-video${videoActive ? " hero-video--playing" : ""}`}>
          <video
            autoPlay
            className="hero-video-file"
            disablePictureInPicture
            key={variant}
            loop
            muted
            onError={() => setFailedVariant(variant)}
            onTimeUpdate={(event) => {
              if (
                !videoPlaying &&
                shouldRevealHeroVideo(event.currentTarget.currentTime)
              ) {
                setPlayingVariant(variant);
              }
            }}
            playsInline
            preload="auto"
            src={source.video}
            tabIndex={-1}
          />
        </div>
      ) : null}
    </div>
  );
}
