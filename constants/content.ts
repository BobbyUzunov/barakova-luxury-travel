import type { DestinationCategory } from "./destination-categories";

export type Locale = "bg" | "en";

export type NavItem = {
  label: string;
  href: string;
};

export type TitledDescription = {
  title: string;
  description: string;
};

export type Destination = {
  name: string;
  description: string;
  image: string;
  detail: string;
  highlights: string[];
  gallery: string[];
};

export type TripDestination = Destination & {
  category: DestinationCategory;
};

export type DestinationFilterCopy = {
  /** Accessible name of the chip group. */
  groupLabel: string;
  all: string;
  categories: Record<DestinationCategory, string>;
  /** Announced to screen readers; {count} is replaced. */
  resultsLabel: string;
};

export type BlogPost = {
  title: string;
  excerpt: string;
  image: string;
  /** Optional publish label; leave empty rather than inventing one. */
  date: string;
  category: string;
  readTime: string;
  paragraphs: string[];
};

export type SignatureDestination = {
  name: string;
  reason: string;
  image: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  /** Short trip line, e.g. "Малдиви · медено пътуване". */
  trip?: string;
};

export type SectionIntro = {
  eyebrow: string;
  title: string;
  description?: string;
  viewAllLabel?: string;
};

export type SiteContent = {
  brand: {
    name: string;
    shortName: string;
    subtitle: string;
  };
  navItems: NavItem[];
  headerCta: string;
  hero: {
    title: string;
    ctaLabel: string;
    phoneLinkLabel: string;
    scrollLabel: string;
  };
  imageAlts: {
    hero: string;
    profileMain: string;
    profileSecondary: string;
  };
  servicesSection: SectionIntro;
  services: TitledDescription[];
  processSection: SectionIntro;
  steps: Array<{
    title: string;
    description: string;
  }>;
  destinationsSection: SectionIntro;
  destinationFilters: DestinationFilterCopy;
  destinations: TripDestination[];
  cruisesSection: SectionIntro;
  cruises: Destination[];
  destinationModal: {
    eyebrow: string;
    highlightsTitle: string;
    galleryTitle: string;
    closeLabel: string;
    cta: string;
  };
  blogSection: SectionIntro;
  blog: {
    readMoreLabel: string;
    closeLabel: string;
    posts: BlogPost[];
  };
  trustSection: SectionIntro;
  trustItems: TitledDescription[];
  testimonials: {
    section: SectionIntro;
    items: Testimonial[];
  };
  profileStats: string[];
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    paragraphs: string[];
    mission: string;
    tags: string[];
  };
  signature: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyQuote: string;
    recommendationLabel: string;
    signature: string;
    destinations: SignatureDestination[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    button: string;
  };
  inquiryAgent: {
    launcherLabel: string;
    launcherShortLabel: string;
    launcherByline: string;
    launcherBylineShort: string;
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    sending: string;
    close: string;
    welcome: string;
    contactCta: string;
    contactSuggest: string;
    handoffPreviewTitle: string;
    handoffPreviewLead: string;
    handoffPreviewBack: string;
    handoffPreviewUse: string;
    handoffStorageError: string;
    handoffStorageRetry: string;
    handoffCopySummary: string;
    handoffCopyDone: string;
    newChat: string;
    scrollToLatest: string;
    error: string;
    poweredNote: string;
    disclaimer: string;
    sourceLabels: {
      faq: string;
      ai: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    /** Shown under Bogdana's portrait next to the form. */
    signature: string;
    phoneCallout: {
      title: string;
      lead: string;
      trail: string;
    };
    fields: {
      fullName: string;
      email: string;
      phone: string;
      destination: string;
      travelStartDate: string;
      travelEndDate: string;
      datesFlexible: string;
      travelers: string;
      budget: string;
      message: string;
    };
    placeholders: {
      message: string;
    };
    dateHelp: string;
    detailsToggle: string;
    requiredMark: string;
    submit: string;
    submitting: string;
    handoffAppliedNotice: string;
    handoffConflictNotice: string;
    handoffReplaceSummary: string;
    handoffMessageTooLongNotice: string;
    handoffEditMessage: string;
    validation: {
      fullName: string;
      email: string;
      phone: string;
      travelStartDate: string;
      travelEndDate: string;
      travelEndBeforeStart: string;
      travelStartInPast: string;
      messageTooLong: string;
      captcha: string;
      submitError: string;
    };
    success: {
      title: string;
      message: string;
      reset: string;
    };
  };
  footer: {
    quote: string;
    brandText: string;
    navigationTitle: string;
    contactsTitle: string;
    languageTitle: string;
    languageNames: Record<Locale, string>;
    copyright: string;
    rights: string;
    developerCredit: string;
  };
};

export const defaultLocale: Locale = "bg";

export const languageOptions: { flag: string; label: string; locale: Locale }[] = [
  { flag: "🇧🇬", label: "BG", locale: "bg" },
  { flag: "🇬🇧", label: "EN", locale: "en" },
];
