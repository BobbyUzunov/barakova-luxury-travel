"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  heroImageMobile,
} from "../../../constants/images";
import { heroMobileMaxWidth } from "../../../constants/hero-video";
import {
  heroVimeoEmbedUrl,
  isHeroVideoPlayerError,
  shouldLoadHeroVideo,
  shouldRevealHeroVideo,
  type HeroVimeoPlayerMessage,
} from "../../../constants/hero-video";

const VIDEO_LOAD_TIMEOUT_MS = 12_000;
const VIMEO_ORIGIN = "https://player.vimeo.com";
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
  imageSrc: string;
  videoTitle?: string;
  onVideoActiveChange?: (active: boolean) => void;
};

function postToVimeoPlayer(
  iframe: HTMLIFrameElement,
  method: string,
  value?: string,
) {
  iframe.contentWindow?.postMessage(
    JSON.stringify(value ? { method, value } : { method }),
    VIMEO_ORIGIN,
  );
}

function configureVimeoPlayer(iframe: HTMLIFrameElement) {
  postToVimeoPlayer(iframe, "addEventListener", "ready");
  postToVimeoPlayer(iframe, "addEventListener", "playing");
  postToVimeoPlayer(iframe, "addEventListener", "timeupdate");
  postToVimeoPlayer(iframe, "addEventListener", "playProgress");
  postToVimeoPlayer(iframe, "addEventListener", "error");
  postToVimeoPlayer(iframe, "play");
}

function parseVimeoMessage(data: string): HeroVimeoPlayerMessage | null {
  try {
    const parsed = JSON.parse(data) as HeroVimeoPlayerMessage;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function HeroBackground({
  imageAlt,
  imageSrc,
  videoTitle,
  onVideoActiveChange,
}: HeroBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const isMobile = useSyncExternalStore(
    subscribeToMobileViewport,
    getMobileViewportSnapshot,
    () => false,
  );
  const [isVisible, setIsVisible] = useState(false);
  const [loadVideo, setLoadVideo] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const resolvedImageSrc = isMobile ? heroImageMobile : imageSrc;
  const imageQuality = isMobile ? 72 : 85;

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
    if (!isVisible || isMobile || !shouldLoadHeroVideo()) {
      return;
    }

    const preconnect = document.createElement("link");
    preconnect.rel = "preconnect";
    preconnect.href = VIMEO_ORIGIN;
    document.head.appendChild(preconnect);

    let cancelled = false;
    let frameId: number | undefined;

    const startVideoLoad = () => {
      if (!cancelled) {
        setLoadVideo(true);
      }
    };

    frameId = window.requestAnimationFrame(() => {
      frameId = window.requestAnimationFrame(startVideoLoad);
    });

    return () => {
      cancelled = true;
      if (frameId !== undefined) {
        window.cancelAnimationFrame(frameId);
      }
      preconnect.remove();
    };
  }, [isMobile, isVisible]);

  useEffect(() => {
    if (!loadVideo) {
      return;
    }

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== VIMEO_ORIGIN || typeof event.data !== "string") {
        return;
      }

      const data = parseVimeoMessage(event.data);
      if (!data) {
        return;
      }

      if (data.event === "ready") {
        const iframe = iframeRef.current;
        if (iframe) {
          configureVimeoPlayer(iframe);
        }
      }

      if (isHeroVideoPlayerError(data)) {
        setVideoPlaying(false);
        setVideoFailed(true);
        return;
      }

      if (shouldRevealHeroVideo(data)) {
        setVideoPlaying(true);
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [loadVideo]);

  useEffect(() => {
    if (!loadVideo || videoFailed || videoPlaying) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setVideoFailed(true);
    }, VIDEO_LOAD_TIMEOUT_MS);

    return () => window.clearTimeout(timeoutId);
  }, [loadVideo, videoFailed, videoPlaying]);

  // A desktop window narrowed to phone width drops back to the poster.
  const showVideo = loadVideo && !videoFailed && !isMobile;
  const videoActive = showVideo && videoPlaying;

  useEffect(() => {
    onVideoActiveChange?.(videoActive);
  }, [onVideoActiveChange, videoActive]);

  useEffect(() => {
    if (!videoPlaying) {
      return;
    }

    const onVisibilityChange = () => {
      const iframe = iframeRef.current;
      if (!iframe) {
        return;
      }

      postToVimeoPlayer(iframe, document.hidden ? "pause" : "play");
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [videoPlaying]);

  const handleIframeLoad = () => {
    const iframe = iframeRef.current;
    if (!iframe) {
      return;
    }

    configureVimeoPlayer(iframe);
  };

  return (
    <div aria-hidden="true" className="hero-media" ref={containerRef}>
      <Image
        alt={imageAlt}
        className={`hero-image${videoActive ? " hero-image--video-ready" : ""}`}
        fetchPriority="high"
        fill
        priority
        quality={imageQuality}
        sizes="100vw"
        src={resolvedImageSrc}
      />
      {showVideo ? (
        <div
          className={`hero-video${videoPlaying ? " hero-video--playing" : ""}`}
        >
          <iframe
            allow="autoplay; fullscreen"
            className="hero-video-iframe"
            onError={() => {
              setVideoPlaying(false);
              setVideoFailed(true);
            }}
            onLoad={handleIframeLoad}
            ref={iframeRef}
            referrerPolicy="strict-origin-when-cross-origin"
            src={heroVimeoEmbedUrl}
            tabIndex={-1}
            title={videoTitle || imageAlt}
          />
        </div>
      ) : null}
    </div>
  );
}
