# VAURO — Product Requirements Document (PRD)

**Product:** VAURO Reusable Website Framework  
**Version:** 1.0  
**Status:** Initial specification  
**Platform:** Responsive web  
**Primary users:** VAURO developer and business clients

---

## 1. Product Overview

### 1.1 Purpose

Develop a reusable, configuration-driven website framework that enables VAURO to create premium, modern and responsive websites for different business categories without rebuilding the entire application for every client.

The framework will provide a shared technical foundation, reusable components, predefined design systems and configurable website sections.

### 1.2 Product Vision

To make the development of high-quality business websites faster and more consistent while ensuring that every client website retains its own identity.

### 1.3 Core Approach

The framework will follow a modular architecture:

- Shared components and layouts.
- Centralised client configuration.
- Category-specific design presets.
- Reusable page sections.
- Replaceable images and content.
- Consistent responsive behaviour and interactions.

The framework should minimise changes to the core application when creating a new client website.

---

## 2. Objectives

### Primary Objectives

1. Establish a reusable foundation for multiple client websites.
2. Reduce the time required to create and customise a website.
3. Maintain consistent quality across different projects.
4. Support multiple business categories through design presets.
5. Provide a premium visual experience with responsive layouts.
6. Keep client-specific information separate from application logic.

### Secondary Objectives

- Simplify future maintenance.
- Allow new sections and categories to be added.
- Maintain good performance and accessibility.
- Support search engine optimisation.
- Make deployment and client handover straightforward.

### Success Criteria

- A new website can be configured primarily through centralised configuration files.
- Existing components can be reused without duplicating implementation.
- The website works across mobile, tablet and desktop.
- Client-specific content and assets can be replaced independently.
- No major redesign of the framework is needed to support another business in an existing category.

---

## 3. Target Users

### 3.1 Primary User — VAURO Developer

Needs to:
- Configure new client websites efficiently.
- Reuse existing components.
- Change themes, typography and layouts.
- Replace client content and assets.
- Maintain and deploy individual projects.

### 3.2 Secondary User — Business Client

Needs a website that:
- Represents the business professionally.
- Presents services and work clearly.
- Provides straightforward enquiry options.
- Works reliably across devices.
- Reflects the business's visual identity.

---

## 4. Initial Website Categories

The framework will initially support two design presets.

### 4.1 Event Management and Wedding Decor

**Design direction:** Cinematic, elegant and premium.

Expected sections:
- Hero
- About / Studio
- Services
- Event portfolio
- Individual event details (where enabled)
- Testimonials (optional)
- Enquiry / Contact
- Footer

### 4.2 Wedding Photography

**Design direction:** Editorial, image-focused and minimal.

Expected sections:
- Hero
- Introduction
- Featured stories
- Photography portfolio
- About the photographer / Studio
- Testimonials (optional)
- Contact / Booking enquiry
- Footer

The two categories should share the same underlying component architecture while allowing different visual treatments and section arrangements.

---

## 5. Functional Requirements

### 5.1 Central Configuration System

The application must provide a central configuration file that controls the identity and content of each client website.

It should support:

- Business name and description.
- Logo and brand identity.
- Navigation links.
- Contact information.
- Social media links.
- Website metadata.
- Theme selection.
- Typography selection.
- Section visibility.
- Section ordering.
- Section-specific content.
- Image paths and focal positions.
- Call-to-action labels and destinations.

**Requirement:** Client-specific content should not be scattered across individual components.

### 5.2 Theme System

The framework must support configurable visual themes.

Theme properties should include:

- Background colours.
- Surface colours.
- Primary and secondary text colours.
- Accent colours.
- Border colours.
- Typography.
- Button styles.
- Section-specific visual treatments.

Initial presets:

1. Event / Decor — dark espresso, warm ivory and champagne accents.
2. Photography — warm ivory, parchment, near-black and muted taupe.

Themes should be extensible without requiring changes to the shared component structure.

### 5.3 Typography System

The framework must support configurable font families and responsive typography.

Initial font direction:

- Display: Instrument Serif, Playfair Display or EB Garamond.
- Body: Inter or Hanken Grotesk.
- Optional labels: Geist Mono.

Typography must scale appropriately across screen sizes.

### 5.4 Navigation

The navigation component must support:

- Configurable logo or business name.
- Configurable navigation items.
- Smooth scrolling to page sections.
- Mobile navigation menu.
- Contact or enquiry CTA.
- Responsive layout.
- Appropriate active and hover states.

### 5.5 Hero Section

The hero must support:

- Full-width background imagery.
- Configurable heading and description.
- Primary and secondary CTA.
- Adjustable image focal position.
- Image overlay controls.
- Optional introductory animation.
- Responsive text positioning.

The hero should be visually distinct between categories while using a shared implementation where practical.

### 5.6 Content Sections

Each section must be modular and independently configurable.

The system should support:

- Enabling and disabling sections.
- Changing section content.
- Configuring images.
- Adjusting layout variants.
- Configuring section-specific themes.
- Reordering sections where supported.

### 5.7 Portfolio and Gallery

The gallery must support:

- Multiple images.
- Configurable image ordering.
- Different image aspect ratios.
- Responsive grid layouts.
- Image interaction and lightbox viewing.
- Optional project titles and descriptions.
- Category-specific gallery layouts.

Photography websites should prioritise large images and editorial presentation. Event websites should support varied image compositions and event-focused storytelling.

### 5.8 Services Section

Must support:

- Service title.
- Description.
- Optional image.
- Optional supporting details.
- Configurable layout.
- Optional CTA.

The number of services should be dynamic.

### 5.9 Contact and Enquiry

The contact section must support:

- Business contact details.
- Email address.
- Phone / WhatsApp link.
- Social media links.
- Enquiry form.
- Custom CTA text.

The enquiry form should include configurable fields where appropriate.

Form validation must be implemented, with clear success and error feedback.

### 5.10 Footer

The footer must support:

- Business identity.
- Navigation links.
- Contact details.
- Social links.
- Copyright information.
- Optional VAURO attribution.

---

## 6. Asset Management

### 6.1 Image Structure

The initial framework should provide five standard replaceable background images:

- `bg-01.webp` — Hero
- `bg-02.webp` — About
- `bg-03.webp` — Services
- `bg-04.webp` — Work / Portfolio
- `bg-05.webp` — Contact

Additional images may be stored in dedicated folders for galleries, projects and other content.

### 6.2 Image Configuration

Images should support:

- Source path.
- Focal position.
- Overlay intensity.
- Display behaviour.
- Aspect ratio.
- Optional parallax.

The framework must not depend on hardcoded image paths spread across components.

### 6.3 Image Optimisation

- Use appropriately compressed images.
- Prefer modern image formats such as WebP or AVIF.
- Use responsive image sizes.
- Lazy-load images below the initial viewport.
- Prioritise loading of the hero image.

---

## 7. Design and Interaction Requirements

The framework should follow the design standards defined in `VAURO-design.md`.

### 7.1 Visual Principles

- Premium and minimal.
- Strong typography hierarchy.
- Photography-led presentation.
- Restrained colour usage.
- Generous spacing.
- Clear content structure.
- No unnecessary decorative elements.

### 7.2 Animation

Use Motion for React for selected interactions:

- Text reveals.
- Image reveals.
- Section entrance animations.
- Navigation transitions.
- Hover interactions.
- Gallery transitions.

Animations must remain subtle and should not interfere with usability.

### 7.3 Scrolling

Use Lenis for smooth scrolling where appropriate.

Native scrolling must remain usable, and reduced-motion preferences must be respected.

---

## 8. Technical Requirements

### 8.1 Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Motion for React
- Lenis
- Lucide React

### 8.2 Architecture

The application should separate:

- Configuration.
- Shared components.
- Page sections.
- Theme definitions.
- Utility functions.
- Static assets.
- Types and interfaces.

### 8.3 Code Quality

- Use reusable components.
- Avoid unnecessary duplication.
- Maintain TypeScript type safety.
- Avoid unnecessary dependencies.
- Keep components focused on their responsibilities.
- Use consistent naming conventions.

### 8.4 Performance

- Optimise images.
- Minimise unnecessary client-side JavaScript.
- Avoid excessive animation workloads.
- Use server components where suitable.
- Prevent layout shifts.
- Maintain good Core Web Vitals.

### 8.5 SEO

Support:

- Page title.
- Meta description.
- Open Graph metadata.
- Favicon.
- Canonical URL.
- Semantic HTML.
- Descriptive image alt text.
- Sitemap and robots configuration.

---

## 9. Responsive Requirements

The framework must support:

- Mobile phones.
- Tablets.
- Laptops.
- Desktop monitors.

Responsive behaviour must include:

- Mobile-specific navigation.
- Flexible typography.
- Adaptive image layouts.
- Responsive galleries.
- Appropriate section spacing.
- Touch-friendly controls.
- No horizontal overflow.

The mobile layout should be deliberately designed rather than simply scaled down from desktop.

---

## 10. Non-Functional Requirements

### Reliability
- Navigation and interactive components must work consistently.
- Forms must provide clear feedback.
- Broken or missing assets should not break the entire page.

### Accessibility
- Semantic HTML.
- Keyboard-accessible navigation.
- Visible focus states.
- Sufficient colour contrast.
- Appropriate alt text.
- Reduced-motion support.

### Maintainability
- Centralised configuration.
- Reusable design tokens.
- Modular sections.
- Documented setup and deployment process.

### Scalability
- Support additional business categories.
- Allow new section variants.
- Allow new theme presets.
- Avoid category-specific logic spreading into shared components.

---

## 11. Out of Scope — Initial Version

The initial framework will not include:

- E-commerce functionality.
- Online payment processing.
- User authentication.
- Client administration dashboards.
- CMS integration.
- Complex booking management.
- Automated marketing systems.
- Multi-language management.
- AI-generated website content.
- Custom backend services unless a specific project requires them.

These features may be considered for individual client projects or later framework versions.

---

## 12. Development Phases

### Phase 1 — Foundation
- Establish project structure.
- Define global styles and design tokens.
- Implement configuration architecture.
- Create reusable layout components.
- Establish responsive foundations.

### Phase 2 — Shared Components
- Navigation.
- Hero.
- About.
- Services.
- Gallery.
- Contact.
- Footer.
- Animation utilities.

### Phase 3 — Category Presets
- Event / Decor preset.
- Photography preset.
- Category-specific section layouts.
- Theme and typography variations.

### Phase 4 — Integration and Testing
- Test configuration changes.
- Test responsive behaviour.
- Validate interactions.
- Test forms.
- Optimise assets.
- Validate SEO and accessibility.

### Phase 5 — Deployment Readiness
- Configure environment variables.
- Prepare production builds.
- Configure client-specific metadata.
- Verify deployment.
- Document client handover.

---

## 13. Acceptance Criteria

The initial framework will be considered complete when:

1. Both initial website categories can be built using the shared framework.
2. A new client identity can be applied through configuration.
3. Themes and typography can be changed without rewriting shared components.
4. Sections can be enabled, disabled and configured.
5. Images can be replaced without editing component logic.
6. All core sections work across desktop and mobile.
7. Navigation and CTA interactions function correctly.
8. Forms validate and provide appropriate feedback.
9. The application builds successfully for production.
10. The framework is documented sufficiently to create another client website.

---

## 14. Future Improvements

Potential future additions:

- Additional business-category presets.
- More section layout variants.
- CMS support.
- Client-specific content management.
- Reusable project detail pages.
- Advanced gallery experiences.
- Optional booking integrations.
- Deployment automation.
- A visual configuration interface.

---

## 15. Reference Documents

- `VAURO-design.md` — Design system, visual direction, typography, colour tokens, layout and interaction standards.
- Project source code — Existing implementation and architecture.
- Client-specific assets and content — Used to configure individual websites.

**Core Product Principle:** Build the foundation once. Configure and customise each client website without compromising its individual identity.