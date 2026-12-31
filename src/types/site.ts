export type ImageFit = "cover" | "contain" | "fill" | "none" | "scale-down";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: string;
  objectPosition: string;
  mobileObjectPosition?: string;
  objectFit: ImageFit;
  caption?: string;
  isDemonstration?: boolean;
}

export type ImageRegistry = Record<string, ImageAsset>;

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceRaised: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  border: string;
  borderStrong: string;
  overlay: string;
}

export interface TypographyConfig {
  displayFont: string;
  bodyFont: string;
  displayWeight: number;
  bodyWeight: number;
}

export interface ThemeConfig {
  preset: "event" | "photography";
  mode: "dark" | "light";
  colors: ThemeColors;
  typography: TypographyConfig;
  radius: {
    image: string;
    control: string;
    pill: string;
  };
}

export interface BrandConfig {
  name: string;
  wordmarkPrimary: string;
  wordmarkSecondary?: string;
  category: string;
  tagline: string;
  location: string;
  founded: number;
  description: string;
  aboutSummary: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href?: string;
  note?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  sectionKey?: SectionKey;
}

export interface NavigationConfig {
  items: NavigationItem[];
  cta: {
    label: string;
    href: string;
  };
}

export interface CtaAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface HeroConfig {
  id: string;
  enabled: boolean;
  eyebrow: string;
  heading: string;
  description: string;
  imageKey: string;
  actions: CtaAction[];
  scrollHintLabel?: string;
}

export interface AboutConfig {
  id: string;
  enabled: boolean;
  eyebrow: string;
  heading: string;
  description: string;
  supportingText: string;
  imageKey: string;
  imageCaption?: string;
  facts: Array<{
    label: string;
    value: string;
  }>;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  categoryTag?: string;
}

export interface ServicesConfig {
  id: string;
  enabled: boolean;
  eyebrow: string;
  heading: string;
  description?: string;
  items: ServiceItem[];
  cta?: {
    label: string;
    href: string;
  };
}

export type PortfolioTileLayout = "featured" | "tall" | "wide" | "standard";

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageKey: string;
  layout?: PortfolioTileLayout;
  aspectRatioOverride?: string;
}

export interface PortfolioConfig {
  id: string;
  enabled: boolean;
  eyebrow: string;
  heading: string;
  description?: string;
  demonstrationNotice?: string;
  items: PortfolioItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context?: string;
}

export interface TestimonialsConfig {
  id: string;
  enabled: boolean;
  eyebrow: string;
  heading: string;
  emptyStateMessage: string;
  emptyStateSubtext?: string;
  items: TestimonialItem[];
}

export type EnquiryFieldName =
  | "name"
  | "email"
  | "phone"
  | "eventType"
  | "eventDate"
  | "guestCount"
  | "location"
  | "message";

export interface ContactFormConfig {
  eventTypes: string[];
  submitLabel: string;
  submittingLabel: string;
  submission: {
    mode: "unconfigured" | "endpoint";
    endpointUrl?: string;
    unconfiguredHeading: string;
    unconfiguredMessage: string;
    copySummaryLabel: string;
    copiedSummaryLabel: string;
  };
  fieldLabels: Record<EnquiryFieldName, string>;
  fieldPlaceholders: Record<EnquiryFieldName, string>;
}

export interface ContactSectionConfig {
  id: string;
  enabled: boolean;
  eyebrow: string;
  heading: string;
  description: string;
  directInfoHeading: string;
  channels: ContactChannel[];
  form: ContactFormConfig;
}

export interface FooterConfig {
  description: string;
  navigationTitle: string;
  contactTitle: string;
  socialTitle: string;
  socials: SocialLink[];
  copyrightPrefix: string;
  copyrightSuffix: string;
  credit: {
    label: string;
    brand: string;
    href?: string;
  };
}

export interface SeoConfig {
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  locale: string;
  siteUrl: string;
  ogImageKey: string;
}

export type SectionKey =
  | "hero"
  | "about"
  | "services"
  | "portfolio"
  | "testimonials"
  | "contact";

export interface SiteConfig {
  brand: BrandConfig;
  theme: ThemeConfig;
  images: ImageRegistry;
  navigation: NavigationConfig;
  sectionOrder: SectionKey[];
  hero: HeroConfig;
  about: AboutConfig;
  services: ServicesConfig;
  portfolio: PortfolioConfig;
  testimonials: TestimonialsConfig;
  contact: ContactSectionConfig;
  footer: FooterConfig;
  seo: SeoConfig;
}
