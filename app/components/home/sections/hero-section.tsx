"use client";

import { useState } from "react";
import type { SiteContent } from "../../../../constants/content";
import { HeroBackground } from "../hero-background";
import { useHomePage } from "../home-page-context";

type HeroSectionProps = {
  content: SiteContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  const { scrollToContact } = useHomePage();
  const [heroVideoActive, setHeroVideoActive] = useState(false);

  return (
    <section
      id="home"
      className={`hero-section relative overflow-hidden${heroVideoActive ? " hero-section--video" : ""}`}
    >
      <HeroBackground
        imageAlt={content.imageAlts.hero}
        onVideoActiveChange={setHeroVideoActive}
      />
      <div
        className={`hero-soft-overlay absolute inset-0${heroVideoActive ? " hero-soft-overlay--video" : ""}`}
      />
      <div
        className={`hero-gradient-overlay absolute inset-0${heroVideoActive ? " hero-gradient-overlay--video" : ""}`}
      />
      <div aria-hidden="true" className="hero-caption-scrim" />
      <div className="hero-caption">
        <h1 className="hero-caption-title">{content.hero.title}</h1>
        <button
          className="btn-primary hero-caption-cta"
          onClick={scrollToContact}
          type="button"
        >
          {content.hero.ctaLabel}
        </button>
      </div>
      <div className="hero-bottom-fade absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--ivory)] to-transparent" />
      <a className="hero-scroll" href="#services">
        <span className="sr-only">{content.hero.scrollLabel}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path
            d="M6 9l6 6 6-6"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      </a>
    </section>
  );
}
