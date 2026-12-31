import type { SiteConfig } from "@/types/site";

/**
 * VAURO Central Client Configuration
 * ---------------------------------------------------------------------------
 * Single source of truth for brand identity, theme tokens, typography,
 * image registry, navigation, section copy, portfolio entries, contact form
 * settings, footer links, and SEO metadata.
 *
 * To adapt this website for a new event management or wedding decor client:
 * 1. Update `brand`, `theme`, and `seo`.
 * 2. Replace images inside `public/images/` and update `images` registry entries.
 * 3. Update section content (`hero`, `about`, `services`, `portfolio`, etc.).
 * 4. Configure `contact.form.submission` with a live endpoint before launch.
 */
export const SITE_CONFIG: SiteConfig = {
  brand: {
    name: "AURELIA EVENTS",
    wordmarkPrimary: "AURELIA",
    wordmarkSecondary: "EVENTS",
    category: "Event Management & Wedding Decor",
    tagline: "Event Planning & Design",
    location: "Mangalore, Karnataka, India",
    founded: 2015,
    description:
      "Professional event planning, wedding decor and celebration management.",
    aboutSummary:
      "Aurelia Events is an event management company specialising in wedding celebrations, venue styling and corporate events. We coordinate every stage of an event, from initial planning to final execution.",
  },

  theme: {
    preset: "event",
    mode: "dark",
    colors: {
      background: "#15120F",
      surface: "#201B16",
      surfaceRaised: "#2B241D",
      textPrimary: "#F7F1E8",
      textSecondary: "#C7BDAF",
      textMuted: "#968A7A",
      accent: "#B99A68",
      accentSoft: "#D7C29B",
      border: "rgba(215, 194, 155, 0.18)",
      borderStrong: "rgba(215, 194, 155, 0.34)",
      overlay: "rgba(12, 10, 8, 0.48)",
    },
    typography: {
      displayFont: "Instrument Serif",
      bodyFont: "Inter",
      displayWeight: 400,
      bodyWeight: 400,
    },
    radius: {
      image: "2px",
      control: "2px",
      pill: "9999px",
    },
  },

  /**
   * Central Image Registry
   * All sections reference image keys defined here rather than hardcoding paths.
   */
  images: {
    heroBanquet: {
      src: "/images/hero/grand-banquet-hall.jpg",
      alt: "Grand luxury banquet hall illuminated by crystal chandeliers with formal banquet table settings and reflective aisle",
      width: 5769,
      height: 3846,
      aspectRatio: "3 / 2",
      objectPosition: "50% 42%",
      mobileObjectPosition: "50% 38%",
      objectFit: "cover",
      isDemonstration: true,
    },
    aboutShowcase: {
      src: "/images/portfolio/traditional-temple-mandap.jpg",
      alt: "Carved white architectural wedding mandap dressed with cascading floral garlands and brass ceremonial lamps overlooking the coast",
      width: 4160,
      height: 6240,
      aspectRatio: "4 / 5",
      objectPosition: "50% 52%",
      mobileObjectPosition: "50% 48%",
      objectFit: "cover",
      caption: "Architectural venue styling & floral composition",
      isDemonstration: true,
    },
    portfolioGrandWedding: {
      src: "/images/portfolio/grand-wedding-stage.jpg",
      alt: "Richly draped orange and crimson floral wedding stage with marigold backdrop, suspended chandeliers and lounge seating",
      width: 5828,
      height: 3383,
      aspectRatio: "16 / 10",
      objectPosition: "50% 46%",
      mobileObjectPosition: "50% 45%",
      objectFit: "cover",
      isDemonstration: true,
    },
    portfolioTraditionalMandap: {
      src: "/images/portfolio/traditional-temple-mandap.jpg",
      alt: "White carved temple-style wedding mandap adorned with hanging floral strands, palm foliage and ceremonial brass lamps by the sea",
      width: 4160,
      height: 6240,
      aspectRatio: "4 / 5",
      objectPosition: "50% 46%",
      mobileObjectPosition: "50% 45%",
      objectFit: "cover",
      isDemonstration: true,
    },
    portfolioOutdoorWedding: {
      src: "/images/portfolio/outdoor-rose-mandap.jpg",
      alt: "Outdoor wedding mandap covered in deep red roses framed through a sandstone courtyard arch against heritage architecture",
      width: 3648,
      height: 5472,
      aspectRatio: "3 / 4",
      objectPosition: "50% 55%",
      mobileObjectPosition: "50% 55%",
      objectFit: "cover",
      isDemonstration: true,
    },
    portfolioReceptionDesign: {
      src: "/images/portfolio/reception-ballroom.jpg",
      alt: "Expansive wedding reception ballroom bathed in violet ambient lighting with overhead truss rigging, crystal drapes and formal round banquet tables",
      width: 6000,
      height: 4000,
      aspectRatio: "4 / 3",
      objectPosition: "50% 50%",
      mobileObjectPosition: "50% 50%",
      objectFit: "cover",
      isDemonstration: true,
    },
    portfolioEventProduction: {
      src: "/images/portfolio/event-production-console.jpg",
      alt: "Live event sound mixing console, wireless receiver racks and audio production workstation set before an illuminated event hall",
      width: 5184,
      height: 3456,
      aspectRatio: "16 / 10",
      objectPosition: "52% 52%",
      mobileObjectPosition: "55% 50%",
      objectFit: "cover",
      isDemonstration: true,
    },
  },

  navigation: {
    items: [
      { label: "Home", href: "#home", sectionKey: "hero" },
      { label: "About", href: "#about", sectionKey: "about" },
      { label: "Services", href: "#services", sectionKey: "services" },
      { label: "Portfolio", href: "#portfolio", sectionKey: "portfolio" },
      {
        label: "Testimonials",
        href: "#testimonials",
        sectionKey: "testimonials",
      },
      { label: "Contact", href: "#contact", sectionKey: "contact" },
    ],
    cta: {
      label: "Enquire Now",
      href: "#contact",
    },
  },

  sectionOrder: [
    "hero",
    "about",
    "services",
    "portfolio",
    "testimonials",
    "contact",
  ],

  hero: {
    id: "home",
    enabled: true,
    eyebrow: "EVENT PLANNING & DESIGN",
    heading: "Creating Exceptional Events.",
    description:
      "From wedding celebrations to corporate gatherings, we plan and manage events with attention to detail and professional execution.",
    imageKey: "heroBanquet",
    actions: [
      {
        label: "Explore Our Work",
        href: "#portfolio",
        variant: "secondary",
      },
      {
        label: "Discuss Your Event",
        href: "#contact",
        variant: "primary",
      },
    ],
    scrollHintLabel: "Scroll to explore",
  },

  about: {
    id: "about",
    enabled: true,
    eyebrow: "ABOUT US",
    heading: "Planning, Design & Event Management.",
    description:
      "We bring together event planning, creative design and coordinated execution to deliver well-organised celebrations.",
    supportingText:
      "With experience across weddings, private celebrations and corporate gatherings, our team manages the details that make each event successful.",
    imageKey: "aboutShowcase",
    imageCaption: "Concept preview — demonstration imagery",
    facts: [
      { label: "Location", value: "Mangalore, Karnataka" },
      { label: "Established", value: "2015" },
      { label: "Specialisation", value: "Weddings, Styling & Corporate" },
    ],
  },

  services: {
    id: "services",
    enabled: true,
    eyebrow: "SERVICES",
    heading: "Disciplined Planning & Considered Design.",
    description:
      "Every event is structured around clear logistics, cohesive venue styling and dependable on-site coordination.",
    items: [
      {
        id: "wedding-planning",
        index: "01",
        title: "Wedding Planning",
        description:
          "Planning and coordination for wedding ceremonies and celebrations.",
        categoryTag: "Full Coordination",
      },
      {
        id: "wedding-decor",
        index: "02",
        title: "Wedding Decor",
        description:
          "Stage design, floral arrangements and venue decoration.",
        categoryTag: "Spatial & Floral",
      },
      {
        id: "corporate-events",
        index: "03",
        title: "Corporate Events",
        description:
          "Professional planning and coordination for business events.",
        categoryTag: "Business & Formal",
      },
      {
        id: "event-production",
        index: "04",
        title: "Event Production",
        description:
          "Lighting, sound and technical coordination for events.",
        categoryTag: "Technical Direction",
      },
      {
        id: "private-celebrations",
        index: "05",
        title: "Private Celebrations",
        description:
          "Planning and styling for personal celebrations and gatherings.",
        categoryTag: "Bespoke Gatherings",
      },
    ],
    cta: {
      label: "Discuss Your Requirements",
      href: "#contact",
    },
  },

  /**
   * Portfolio Section
   * Add new entries here (and register their images in `images`) to expand
   * the gallery without modifying component code.
   */
  portfolio: {
    id: "portfolio",
    enabled: true,
    eyebrow: "PORTFOLIO",
    heading: "Selected Events",
    description:
      "A visual study of spatial composition, ceremonial architecture, ambient lighting and technical execution.",
    demonstrationNotice:
      "Concept preview — sample imagery presented for visual and layout demonstration.",
    items: [
      {
        id: "grand-wedding-celebration",
        title: "Grand Wedding Celebration",
        category: "Featured Wedding Stage",
        description:
          "Layered silk drapery, warm chandelier lighting and abundant marigold and rose floral composition.",
        imageKey: "portfolioGrandWedding",
        layout: "featured",
      },
      {
        id: "traditional-wedding-mandap",
        title: "Traditional Wedding Mandap",
        category: "Ceremonial Architecture",
        description:
          "White carved temple-style mandap styled with hanging floral garlands, foliage and brass accents.",
        imageKey: "portfolioTraditionalMandap",
        layout: "tall",
      },
      {
        id: "outdoor-wedding",
        title: "Outdoor Wedding",
        category: "Open-Air Floral Mandap",
        description:
          "Deep red rose mandap framed by courtyard architecture with structured seating and warm sandstone tones.",
        imageKey: "portfolioOutdoorWedding",
        layout: "tall",
      },
      {
        id: "reception-event-design",
        title: "Reception & Event Design",
        category: "Ballroom Styling & Lighting",
        description:
          "Large-scale reception ballroom configured with suspended lighting rigs, crystal curtains and banquet seating.",
        imageKey: "portfolioReceptionDesign",
        layout: "standard",
      },
      {
        id: "event-production",
        title: "Event Production",
        category: "Audio & Technical Direction",
        description:
          "Live sound engineering, wireless audio management and synchronised concert lighting control.",
        imageKey: "portfolioEventProduction",
        layout: "wide",
      },
    ],
  },

  /**
   * Testimonials Section
   * Set `enabled: false` to hide this section and its navigation link completely.
   * Populate `items` only with verified, client-approved testimonials.
   */
  testimonials: {
    id: "testimonials",
    enabled: true,
    eyebrow: "CLIENT PERSPECTIVES",
    heading: "What Our Clients Say",
    emptyStateMessage:
      "Verified client testimonials will be published here once approved for display.",
    emptyStateSubtext:
      "This section can be toggled via configuration until verified reviews are ready.",
    items: [],
  },

  contact: {
    id: "contact",
    enabled: true,
    eyebrow: "ENQUIRIES",
    heading: "Planning an Event?",
    description:
      "Share your event requirements with us. Our team will get in touch to discuss the details.",
    directInfoHeading: "Studio & Consultations",
    channels: [
      {
        label: "Location",
        value: "Mangalore, Karnataka, India",
      },
      {
        label: "Established",
        value: "Since 2015",
      },
      {
        label: "Consultations",
        value: "By Appointment",
        note: "Weddings, venue styling & corporate gatherings across coastal Karnataka and beyond.",
      },
    ],
    form: {
      eventTypes: [
        "Wedding Planning",
        "Wedding Decor",
        "Corporate Events",
        "Event Production",
        "Private Celebrations",
        "Other",
      ],
      submitLabel: "Validate & Prepare Enquiry",
      submittingLabel: "Sending Enquiry...",
      submission: {
        mode: "unconfigured",
        endpointUrl: "",
        unconfiguredHeading: "Enquiry Validated — Submission Not Yet Connected",
        unconfiguredMessage:
          "No automated form submission endpoint is currently configured for this preview site, so your enquiry has not been sent. Once connected to a live backend or form service in src/config/constants.ts, submissions will deliver directly. You may copy your formatted enquiry summary below.",
        copySummaryLabel: "Copy Enquiry Summary",
        copiedSummaryLabel: "Summary Copied",
      },
      fieldLabels: {
        name: "Name",
        email: "Email",
        phone: "Phone",
        eventType: "Event Type",
        eventDate: "Event Date",
        guestCount: "Guest Count",
        location: "Location",
        message: "Message",
      },
      fieldPlaceholders: {
        name: "Your full name",
        email: "you@example.com",
        phone: "+91 98000 00000",
        eventType: "Select an event type",
        eventDate: "",
        guestCount: "Approximate number of guests",
        location: "City or venue (e.g. Mangalore)",
        message:
          "Tell us about your event vision, venue ideas, or specific planning and decor needs.",
      },
    },
  },

  footer: {
    description:
      "Professional event planning, wedding decor and celebration management in Mangalore, Karnataka.",
    navigationTitle: "Navigation",
    contactTitle: "Contact",
    socialTitle: "Connect",
    socials: [
      {
        label: "Instagram",
        href: "https://instagram.com",
      },
      {
        label: "Pinterest",
        href: "https://pinterest.com",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com",
      },
    ],
    copyrightPrefix: "Aurelia Events",
    copyrightSuffix: "All rights reserved.",
    credit: {
      label: "Built on",
      brand: "VAURO",
    },
  },

  seo: {
    title: "AURELIA EVENTS — Event Planning & Design | Mangalore",
    titleTemplate: "%s | AURELIA EVENTS",
    description:
      "Aurelia Events is an event management company in Mangalore, Karnataka specialising in wedding celebrations, venue styling, decor and corporate events since 2015.",
    keywords: [
      "Aurelia Events",
      "Event Management Mangalore",
      "Wedding Decor Mangalore",
      "Wedding Planning Karnataka",
      "Corporate Events Mangalore",
      "Event Production",
    ],
    locale: "en_IN",
    siteUrl: "https://aureliaevents.example",
    ogImageKey: "heroBanquet",
  },
};

export type ImageKey = keyof typeof SITE_CONFIG.images;
