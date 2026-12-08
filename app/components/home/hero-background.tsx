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
  const videoRef = useRef<HTMLVideoElement>(null);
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

  // No load timeout: on a slow phone network the clip may need more than a
  // few seconds, and the poster simply stays up until playback advances.
  // Safari (iOS Low Power Mode, some autoplay settings) can refuse autoplay;
  // then the first tap or scroll — a user gesture — starts the clip.
  useEffect(() => {
    if (!loadVideo || videoFailed || videoPlaying) {
      return;
    }

    const video = videoRef.current;
    if (!video) {
      return;
    }

    // React sets `muted` as a property only; iOS checks the attribute too.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    const tryPlay = () => {
      video.play().catch(() => {
        // Autoplay refused; wait for a user gesture below.
      });
    };

    tryPlay();

    const gestureEvents = ["touchstart", "pointerdown", "scroll", "keydown"];
    gestureEvents.forEach((name) =>
      window.addEventListener(name, tryPlay, { once: true, passive: true }),
    );

    return () => {
      gestureEvents.forEach((name) => window.removeEventListener(name, tryPlay));
    };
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
        <div className="hero-video">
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
            ref={videoRef}
            src={source.video}
            tabIndex={-1}
          />
        </div>
      ) : null}
    </div>
  );
}
