# VAURO — Visual Design System
## Event management, wedding decor & photography websites

**Document purpose:** A production-ready visual and interaction specification for VAURO's reusable website framework. It translates the supplied reference-site design extractions into a coherent design language for two related but visually distinct website types: event management/decor and wedding photography.

**Design direction:** Premium editorial, image-led, confident and restrained. The site should feel like a considered creative business rather than a generic event template, marketplace, wedding directory or SaaS landing page.

---

## 1. Reference analysis and design decisions

### 1.1 What the references collectively indicate

The supplied design extractions reveal several recurring patterns:

- **Typography:** Display serif families are repeatedly used to communicate occasion, craft and refinement. Playfair Display, Instrument Serif, Cormorant Garamond, Cinzel, EB Garamond and editorial display faces appear across the event and photography references. Sans-serif families such as Inter, Poppins, Raleway and Hanken Grotesk support navigation, body copy and metadata.
- **Colour:** The event references span warm black and antique gold (Avenues), navy and champagne (Decor By Pearls), blush and mauve (Meragi), white with burgundy accents (Blooming Flower Events), and neutral grey with muted gold (Woogle). Photography references are more restrained: warm brown/ivory (Nirav Patel), black/white/grey (Mati), dark neutral (Jeremy Chou), and black with warm parchment neutrals (Laurence Gibbs).
- **Type scale:** The extracted systems range from compact 12–16px body text to larger 18px editorial body copy. Display headings range from approximately 32px to 96px, with occasional very large 68–87px editorial titles. The extracted values are not always consistent or reliable, so this system uses a deliberate, responsive scale rather than copying every raw measurement.
- **Spacing:** Most systems use a 4px base rhythm; Meragi uses an 8px base. The more premium/editorial references rely on generous section spacing and image breathing room rather than dense UI.
- **Shape language:** Photography sites tend toward square or very restrained corner radii. Event sites vary more, but their visual identity is carried primarily by photography and typography, not rounded cards.
- **Motion:** The strongest recurring motion pattern is slow, controlled opacity and transform transitions. Avoid decorative animation that competes with photographs or makes the site feel like a theme demo.
- **Conversion:** Event references emphasise clear enquiry paths and service discovery. Photography references emphasise portfolio credibility and the photographer's visual signature before asking for an enquiry.

### 1.2 Reference-by-reference interpretation

| Reference | Extracted visual character | Useful lesson for VAURO | What not to copy literally |
|---|---|---|---|
| Avenues Weddings & Events | Warm near-black, antique gold, Playfair/Poppins/Cormorant; broad palette and rich event imagery | Use a dark, warm premium event direction; pair a display serif with a clean sans | Green WhatsApp as a brand accent, excessive gold glow, tiny default body type |
| Decor By Pearls | Deep navy, champagne gold, warm ivory; Instrument Serif/Inter/Cormorant; large headings | Strongest source for refined event typography and premium service hierarchy | Too many font families or a navy/gold palette applied without restraint |
| Meragi | Blush, mauve, rose, pale backgrounds; Poppins/Inter; larger body text | Useful alternate direction for modern, celebratory and lighter event brands | Making blush/pink the default for every event client |
| Blooming Flower Events | White/pink/lilac backgrounds, burgundy accent, mixed typefaces, product-heavy image density | Clear event-category and gallery organisation; accessible CTA hierarchy | Fourteen-font complexity, arbitrary accent colours, e-commerce clutter |
| Woogle | Off-white, charcoal, muted gold; Playfair Display/Inter; extensive image use | A useful neutral event direction and clear image-led merchandising | Blue default link styling, dense button repetition, overuse of cards |
| Nirav Patel Photography | Warm brown, parchment and ivory; distinctive display serif with restrained text family | Fine-art warmth, subtle typography, quiet luxury | Using a proprietary display font without a licensed, available alternative |
| Jeremy Chou Photography | Near-black, white, grey; Cinzel/Cormorant/EB Garamond; restrained radii | Strong dark editorial photography direction and classic serif/sans contrast | Overdecorating with gold or using too many serif families together |
| Mati Photography | White, black, grey and warm off-white; Now/Hanken Grotesk; minimal shapes | Clean, modern, gallery-first photography presentation | Tiny labels and body text; the extracted 8px labels are not suitable for accessibility |
| Laurence Gibbs Photography | Black, parchment, warm taupe; large 35–87px editorial headings; restrained motion | Large editorial headlines, generous whitespace and quiet navigation | Oversized typography on small screens or text-heavy storytelling without visual breaks |

**Important source limitation:** These observations are based on the supplied extracted design-system text, not a fresh pixel-by-pixel inspection of every live page. Some extracted values are clearly noisy (for example 0px text sizes, huge radius values, duplicated tokens and unusual line-height values). Treat the references as directional evidence, not exact implementation specifications.

### 1.3 Final VAURO design decision

Use one shared technical system with two visual presets:

1. **Event / decor preset:** warm, atmospheric and celebratory. Default to deep espresso/near-black, warm ivory and muted champagne. A client can switch to a lighter ivory-led preset or a restrained blush preset through configuration.
2. **Photography preset:** quieter, more editorial and image-dominant. Default to soft ivory, near-black and warm taupe. A dark cinematic preset is available where the photographer's work supports it.

Do not merge both presets into one generic compromise. Shared components should inherit the relevant preset tokens.

---

## 2. Design principles

1. **Photography is the primary visual asset.** Layout, typography and motion must frame the work, not compete with it.
2. **Editorial before decorative.** Use confident composition, strong type hierarchy and negative space instead of ornamental borders, flourishes and effects.
3. **One clear action per view.** Keep one primary CTA visually dominant. Secondary links should remain quiet.
4. **Trust through evidence.** Show real event work, real wedding stories, genuine testimonials and accurate service details. Do not invent awards, client counts, venues or testimonials.
5. **A restrained system, not a rigid template.** Preserve consistency while allowing event and photography presets to feel distinct.
6. **Accessible by default.** Text contrast, keyboard access, responsive layouts and reduced-motion support are required.
7. **Performance is part of the aesthetic.** Images should load quickly, avoid layout shifts and retain good quality.

---

## 3. Foundations and design tokens

All implementation values should be defined centrally as tokens. Do not scatter raw values through components.

### 3.1 Colour tokens

#### Shared neutral foundation

| Token | Value | Usage |
|---|---:|---|
| `neutral.950` | `#11100F` | Deepest text / dark surface |
| `neutral.900` | `#191715` | Dark page background |
| `neutral.800` | `#292521` | Raised dark surface |
| `neutral.700` | `#49433D` | Dark border / muted text on light |
| `neutral.600` | `#716A62` | Secondary text on light |
| `neutral.500` | `#91897F` | Muted text / metadata |
| `neutral.300` | `#CFC7BC` | Soft border |
| `neutral.200` | `#E7E0D6` | Light border / surface |
| `neutral.100` | `#F4F0E9` | Warm off-white |
| `neutral.50` | `#FAF8F4` | Light page background |
| `white` | `#FFFFFF` | High-contrast text / clean surface |

#### Event / decor preset — `theme.event`

| Token | Value | Usage |
|---|---:|---|
| `event.background` | `#15120F` | Main dark background |
| `event.surface` | `#201B16` | Secondary dark surface |
| `event.surfaceRaised` | `#2B241D` | Cards or overlays where needed |
| `event.textPrimary` | `#F7F1E8` | Main text |
| `event.textSecondary` | `#C7BDAF` | Supporting text |
| `event.textMuted` | `#968A7A` | Metadata |
| `event.accent` | `#B99A68` | Muted champagne accent |
| `event.accentSoft` | `#D7C29B` | Fine highlights / hover |
| `event.border` | `rgba(215, 194, 155, 0.18)` | Subtle separators |
| `event.overlay` | `rgba(12, 10, 8, 0.48)` | Image overlay |

**Optional light event variant:** background `#F7F3ED`, surface `#EEE7DC`, primary text `#211D19`, secondary text `#6F655A`, accent `#A77E4A`, border `#DDD3C5`.

**Optional blush variant:** background `#FBF4F3`, surface `#F3E7E7`, primary text `#282326`, secondary text `#76666B`, accent `#A75E80`, soft accent `#D9A7B8`. Use only when the client's brand and portfolio naturally suit this direction. Do not apply pink by default.

#### Photography preset — `theme.photography`

| Token | Value | Usage |
|---|---:|---|
| `photo.background` | `#F7F5F0` | Main light background |
| `photo.surface` | `#EEEAE3` | Secondary surface |
| `photo.textPrimary` | `#1C1B19` | Main text |
| `photo.textSecondary` | `#68635C` | Supporting text |
| `photo.textMuted` | `#898278` | Metadata |
| `photo.accent` | `#A18B70` | Warm taupe accent |
| `photo.accentSoft` | `#D1C3AE` | Fine highlights |
| `photo.border` | `#DDD7CE` | Subtle borders |
| `photo.dark` | `#171615` | Dark editorial section |
| `photo.darkText` | `#F6F2EB` | Text on dark section |

**Optional dark photography variant:** background `#151515`, surface `#202020`, primary text `#F5F3EF`, secondary text `#B9B6B0`, muted text `#88847E`, accent `#B9A58A`, border `rgba(255,255,255,0.14)`.

#### Colour rules

- The accent is a detail, not a fill colour for large areas.
- Avoid bright yellow gold, metallic gradients, neon colours and saturated purple/blue.
- Avoid default browser blue links. Links inherit the theme text colour and use underline or a restrained accent on hover.
- Green is reserved for an actual WhatsApp action indicator/icon, not the general brand palette.
- Use overlays only to protect text legibility over photography. Do not darken every image.
- Maintain WCAG AA contrast for normal text wherever possible. If a photograph makes text contrast unpredictable, use a controlled gradient or move text outside the image.

### 3.2 Typography

#### Recommended font system

Use no more than **two primary font families plus an optional mono label face**.

| Role | Primary choice | Alternatives | Usage |
|---|---|---|---|
| Display serif | `Instrument Serif` | `Cormorant Garamond`, `Playfair Display`, `EB Garamond` | Hero titles, editorial section headings, story titles |
| Sans-serif | `Inter` | `Hanken Grotesk`, `Poppins`, `Raleway` | Body, navigation, buttons, form labels |
| Optional metadata | `Geist Mono` | `IBM Plex Mono` | Small index labels, dates, category tags only |

**Event preset:** Instrument Serif or Playfair Display + Inter. Use Cormorant Garamond only if the client needs a softer, more romantic character.

**Photography preset:** Instrument Serif or EB Garamond + Inter/Hanken Grotesk. Cinzel may be used sparingly for a classical luxury identity, never for all body text.

Do not use all of the fonts detected in the reference extraction. Some are proprietary or appear as fallback names. Confirm licensing and load availability before production. Prefer self-hosted licensed font files or a reliable font provider.

#### Type scale — desktop

| Token | Size | Line height | Weight | Usage |
|---|---:|---:|---:|---|
| `type.eyebrow` | 11px | 1.4 | 500 | Section labels, categories |
| `type.caption` | 12px | 1.5 | 400 | Image captions, dates |
| `type.small` | 14px | 1.6 | 400 | Navigation, supporting labels |
| `type.body` | 16px | 1.7 | 400 | Default body copy |
| `type.bodyLarge` | 18px | 1.65 | 400 | Intro paragraphs |
| `type.h4` | 22px | 1.25 | 400–500 | Small section headings |
| `type.h3` | 30px | 1.2 | 400 | Section headings |
| `type.h2` | 42px | 1.12 | 400 | Major section headings |
| `type.h1` | 64px | 1.0 | 400 | Hero / page title |
| `type.display` | 88px | 0.98 | 400 | Large editorial hero, only when composition supports it |

Use `clamp()` for responsive display sizes rather than fixed values. Example ranges:
- Hero: `clamp(3rem, 7vw, 6rem)`
- Major heading: `clamp(2.25rem, 4.5vw, 4rem)`
- Section heading: `clamp(1.8rem, 3vw, 2.625rem)`
- Body: `clamp(1rem, 1.1vw, 1.125rem)`

#### Mobile typography

| Token | Size | Line height |
|---|---:|---:|
| `type.eyebrow` | 10–11px | 1.4 |
| `type.caption` | 11–12px | 1.5 |
| `type.small` | 13px | 1.5 |
| `type.body` | 15–16px | 1.65 |
| `type.bodyLarge` | 16–17px | 1.55 |
| `type.h4` | 19–20px | 1.2 |
| `type.h3` | 25–28px | 1.15 |
| `type.h2` | 32–36px | 1.08 |
| `type.h1` | 42–54px | 0.98 |
| `type.display` | 52–64px | 0.95 |

#### Typography rules

- Display headings use normal or medium weight; avoid heavy bold display serif.
- Body text should be comfortable to read and should not fall below 15px on mobile.
- Use letter spacing sparingly: `-0.03em` to `-0.045em` for large display headings; `0.08em` to `0.14em` for uppercase micro-labels.
- Use sentence case for headings and body. Uppercase is for small category labels only.
- Keep paragraph line length around 55–75 characters.
- Avoid centred long-form paragraphs. Use left alignment for readable body copy.
- Use italics as a selective editorial accent, not as a default styling device.
- Do not use a display serif for forms, navigation or long paragraphs.

### 3.3 Spacing scale

Use a 4px base unit. The extracted reference systems show 4px and 8px rhythms; this system uses 4px tokens with larger editorial intervals.

| Token | Value |
|---|---:|
| `space.1` | 4px |
| `space.2` | 8px |
| `space.3` | 12px |
| `space.4` | 16px |
| `space.5` | 20px |
| `space.6` | 24px |
| `space.7` | 32px |
| `space.8` | 40px |
| `space.9` | 48px |
| `space.10` | 64px |
| `space.11` | 80px |
| `space.12` | 96px |
| `space.13` | 112px |
| `space.14` | 128px |
| `space.15` | 160px |
| `space.16` | 192px |

Use the larger values for section padding and editorial image spacing, not for every component. Component gaps should usually be 8–32px.

### 3.4 Layout and grid

#### Global container

- Maximum content width: 1440px.
- Standard content width: 1240px.
- Narrow text width: 680px.
- Desktop side gutters: 5vw, capped around 80px.
- Tablet side gutters: 32px.
- Mobile side gutters: 20px.
- Header content aligns to the same container as page sections.
- Sections should not all have identical internal layouts; vary composition while preserving alignment.

#### Grid

| Breakpoint | Columns | Gutter |
|---|---:|---:|
| Mobile: below 640px | 4 | 12px |
| Tablet: 640–1023px | 8 | 20px |
| Desktop: 1024px and above | 12 | 24px |

#### Layout patterns

- **Hero:** full-bleed image or carefully composed split layout. Keep headline and CTA within a readable text zone.
- **Intro:** narrow text column paired with a large image or offset image.
- **Portfolio:** asymmetrical two-column or three-column grid; do not make every tile the same size.
- **Story detail:** one strong lead image, clear title/metadata, then a sequence of full-width and paired images.
- **Services:** editorial list or image/text rows, not a wall of identical rounded cards.
- **Contact:** concise copy, simple form and direct contact routes.
- **Footer:** quiet, spacious, with contact details and a compact navigation structure.

#### Grid anti-patterns

- Do not force every image into equal square cards.
- Do not place every section inside a boxed panel.
- Do not use a dashboard-like grid of cards for a wedding portfolio.
- Do not make the layout asymmetrical at the expense of reading order or mobile usability.

### 3.5 Shapes, borders and shadows

- Default radius: 0–3px for image and editorial surfaces.
- Small controls may use 2–4px.
- Pills are allowed only for compact category filters or small status labels.
- Avoid large 14–24px rounded cards as the default visual language.
- Use 1px borders in low-contrast neutral tones.
- Avoid drop shadows on large images and content sections.
- Use shadows only where a floating control genuinely needs separation.
- Avoid gold glow, glassmorphism, neon outlines and decorative gradients.

### 3.6 Motion

Motion should feel slow, composed and purposeful.

| Interaction | Duration | Behaviour |
|---|---:|---|
| Link / colour transition | 150–200ms | Smooth colour or underline change |
| Button feedback | 180–250ms | Subtle background/opacity change |
| Image hover | 350–550ms | Gentle scale up to 1.02–1.04 |
| Section reveal | 600–900ms | Opacity + 16–24px vertical movement |
| Hero image reveal | 900–1400ms | Slow clip-path or opacity reveal |
| Page transition | 350–600ms | Restrained fade / translate |
| Navigation menu | 250–350ms | Opacity and small vertical movement |

Motion rules:
- Use one consistent easing family, such as `cubic-bezier(0.16, 1, 0.3, 1)`.
- Avoid continuous floating particles, looping ornaments, excessive parallax and cursor-following effects.
- Never delay access to content for animation.
- Respect `prefers-reduced-motion`; remove non-essential transforms and parallax.
- On touch devices, do not rely on hover to reveal content.
- Keep scroll behaviour native. Do not hijack scrolling.

---

## 4. Image direction and photography treatment

Images are the most important design material in both categories. The image strategy must be defined before selecting the page layout.

### 4.1 General image principles

- Use high-quality, authentic event and wedding imagery.
- Prioritise expressive moments, atmosphere, detail and composition over generic stock decoration.
- Select a coherent image set with similar colour temperature and editing style.
- Do not mix heavily saturated images with muted fine-art images in the same portfolio section unless the brand intentionally works across both.
- Avoid obvious stock-photo clichés, artificial-looking AI images, watermarks and images with embedded text.
- Do not crop faces, hands, floral installations or important decor details unintentionally.
- Use `object-position` per image; do not assume `center center` is correct for every photograph.
- Use descriptive alt text for meaningful portfolio images. Decorative backgrounds should have empty alt text or be implemented as CSS backgrounds.

### 4.2 Image aspect ratios

| Use | Preferred ratio | Notes |
|---|---|---|
| Hero background | 16:9 to 2.2:1 | Wide composition with safe text space |
| Hero portrait / split | 4:5 | Useful for photographer-led layouts |
| Portfolio feature | 3:2 or 4:5 | Mix landscape and portrait |
| Gallery tile | 4:5, 3:2, 1:1 | Use varied ratios intentionally |
| Event detail | 3:2 or 16:9 | Wide decor and venue coverage |
| Portrait detail | 4:5 or 2:3 | People and candid moments |
| Testimonial portrait | 1:1 | Only if authentic and supplied |
| Small editorial image | 5:4 | Supporting imagery |

### 4.3 Hero image treatment

**Event / decor**
- Choose a wide, immersive photograph showing the scale and atmosphere of an event setup.
- Prefer a full-width image with architectural depth, floral installations, lighting and a clear focal subject.
- Apply a dark gradient only behind text, not as a uniform black wash.
- Use `background-position` or `object-position` from config.
- Keep the main subject visible at common desktop and mobile crops.
- A hero can use a full-bleed still image; video is optional and must not be required for a polished result.

**Photography**
- Choose a signature image with a strong emotional moment or clear artistic composition.
- Use either a full-bleed image with minimal overlay or a clean split layout with a large portrait/landscape image.
- Do not put a busy headline over a busy photograph.
- If the image is bright, use dark text in a separate panel rather than forcing a heavy overlay.

### 4.4 Image gallery styles

**Event / decor gallery**
- Use a mix of wide venue photographs, medium installation shots and close-up detail shots.
- Group by event type or experience: weddings, receptions, engagement, Haldi, Mehendi, corporate events, etc. Only show categories the business actually offers.
- Use an asymmetrical grid with varied tile sizes.
- On hover, allow a subtle image scale and a small caption reveal.
- Provide a click/tap lightbox with next/previous, close and keyboard support.

**Photography gallery**
- Use a portfolio-first grid with generous gutters and a deliberate rhythm.
- Mix portrait and landscape images, but avoid random masonry if it makes the collection feel disorderly.
- Each featured wedding can open a dedicated story page.
- Use restrained captions: couple / event title, location and year only when supplied.
- Let the photographs dominate; keep text and UI minimal.

### 4.5 Image colour grading

**Event preset:** warm, rich, luminous and natural. Preserve the true colour of flowers, fabrics and lighting. Avoid pushing every image into orange/gold.

**Photography preset:** neutral, soft, warm or true-to-life depending on the photographer's real portfolio. Do not apply one global filter that changes skin tones or destroys the photographer's signature editing.

### 4.6 Temporary preview / stock image policy

For VAURO concept previews:
- Use licensed stock imagery from a source whose current licence permits the intended use.
- Keep stock imagery as demonstration material only.
- Do not imply that stock images are the prospect's own projects, clients, venue work or portfolio.
- Add a discreet note in the preview or handover message: “Concept preview — sample imagery used for layout demonstration.”
- Do not fabricate client testimonials, awards, press mentions, venue partnerships, years of experience, project counts or customer statistics.
- Replace all sample imagery with the business's own approved material before production.
- Keep image source, creator and licence information in project notes where required.

---

## 5. Event management and wedding decor website preset

### 5.1 Brand character

Atmospheric, warm, celebratory, premium and capable. The site should communicate that the business can plan and execute an event with care, creativity and reliability.

### 5.2 Recommended page structure

1. **Navigation**
   - Logo / wordmark
   - Home
   - About
   - Services or Events
   - Gallery / Our Work
   - Contact
   - One primary “Enquire” action
2. **Hero**
   - Strong event photograph
   - Short headline focused on the experience or service
   - One sentence of supporting copy
   - Primary enquiry CTA
3. **Introduction**
   - Brief brand story and service positioning
   - One strong supporting image
4. **Services / Event types**
   - Only actual services
   - Editorial rows or image-led tiles
5. **Featured work**
   - Selected events with strong imagery
   - Category or event name
   - Optional location and year if verified
6. **Approach / Process**
   - Discovery
   - Planning and design
   - Coordination and execution
   - Adapt labels to the actual business workflow
7. **Testimonials**
   - Only verified customer statements with permission
8. **Call to action**
   - Clear enquiry invitation
9. **Contact**
   - WhatsApp, phone, email, location and concise form
10. **Footer**
   - Compact navigation, social links, contact details and copyright

### 5.3 Event visual composition

- Default background: deep espresso or near-black.
- Display typography: Instrument Serif / Playfair Display.
- Body and navigation: Inter.
- Accent: muted champagne, used sparingly.
- Section backgrounds may alternate between dark and warm ivory to create pacing.
- Use a full-width hero, but avoid repeating full-bleed backgrounds for every section.
- Use large image-led project tiles and editorial service rows.
- Keep decorative flourishes minimal: thin rules, small labels and restrained numbering are sufficient.

### 5.4 Event component guidance

**Navigation**
- Transparent or low-opacity background over hero; solid theme surface after scroll if needed.
- Wordmark left, compact links right.
- Mobile menu opens as a clean full-screen or drawer navigation.
- Do not place multiple CTA buttons in the header.

**Hero**
- Desktop minimum height: 82svh; maximum around 960px.
- Mobile minimum height: 72svh, adjusted so CTA and title remain visible.
- Headline: 1–3 lines, ideally 4–10 words.
- Supporting text: 1–2 short sentences.
- One primary CTA.
- Add small scroll cue only if it does not distract.

**Services**
- Use 3–6 service entries where appropriate.
- Each entry: concise title, short explanation and optional image.
- Avoid generic icon grids unless the client has a genuinely functional service taxonomy.

**Featured events**
- 3–6 featured projects on the homepage.
- Use varied image sizes.
- Each item should link to a project detail or gallery filter if the content exists.
- Do not show empty categories or placeholder project names as real work.

**Enquiry**
- Keep the form short: name, contact method, event type, date (optional), message.
- Do not demand too much information before first contact.
- Include a direct WhatsApp alternative.
- Show clear success and error states.

---

## 6. Wedding photography website preset

### 6.1 Brand character

Personal, editorial, artistic, confident and emotionally aware. The site should feel like an individual photographer's portfolio, not a wedding marketplace or a general event company's site.

### 6.2 Recommended page structure

1. **Navigation**
   - Wordmark
   - Portfolio
   - About
   - Stories
   - Contact
   - One primary “Check availability” or “Enquire” CTA
2. **Hero**
   - One signature photograph or restrained image sequence
   - Photographer / studio identity
   - Short positioning line
3. **Introduction**
   - Brief first-person or studio introduction
   - Distinctive point of view
4. **Selected stories**
   - 3–6 featured wedding stories
   - Strong lead image and minimal metadata
5. **Portfolio / categories**
   - Weddings, engagements, portraits or other real offerings
6. **About the photographer**
   - Portrait or behind-the-scenes image
   - Concise, authentic bio
7. **Testimonials**
   - Verified statements only
8. **Availability / enquiry**
   - Simple contact form and direct contact details
9. **Footer**
   - Social, contact and minimal navigation

### 6.3 Photography visual composition

- Default background: warm ivory / parchment, with dark editorial sections used selectively.
- Display typography: Instrument Serif, EB Garamond or Cormorant Garamond.
- Body: Inter or Hanken Grotesk.
- Accent: warm taupe / muted bronze; no bright gold.
- Keep navigation visually quiet.
- Use generous white space and let image sequencing create rhythm.
- Use a few large photographs rather than many small thumbnails.
- A photographer's identity should be visible without making the page feel like a personal résumé.

### 6.4 Photography component guidance

**Navigation**
- Minimal, low-chrome navigation.
- Keep the logo/photographer name legible.
- Avoid oversized pill buttons or complex multi-level menus.
- On mobile, use a simple menu with clear focus and close behaviour.

**Hero**
- Full-screen or near-full-screen image, or a split editorial layout.
- One short title and a small positioning line.
- Avoid a long paragraph over the image.
- CTA should be visible but secondary to the photograph.

**Story cards**
- Use image-first links.
- Show title and optional location/date in small, restrained metadata.
- Do not place a large card shadow or thick border around each story.
- Use consistent image treatment and carefully chosen crop positions.

**Story detail**
- Lead with a strong image.
- Use a short introduction, then a deliberate sequence of images.
- Mix full-width images with paired layouts.
- Keep captions optional and concise.
- Provide a clear return to portfolio and enquiry route.

**About**
- Avoid generic “we capture memories” copy.
- Use real information about approach, experience and working style.
- Use first person if the business is an individual photographer.

---

## 7. Shared component system

### 7.1 Component inventory

| Component | Shared? | Notes |
|---|---|---|
| Navbar | Yes, theme variants | Event may be more prominent; photography quieter |
| Hero | Shared structure | Different image and typography presets |
| Intro / About | Shared structure | Content and composition configurable |
| Section heading | Yes | Eyebrow, heading, optional intro |
| Image gallery | Shared engine | Event grid and photography story layouts differ |
| Project / story item | Shared data model | Different metadata and layout |
| Services | Yes | Event-first; optional for photography |
| Process | Optional | Mainly event management |
| Testimonials | Yes | Only real, approved testimonials |
| Enquiry / contact | Yes | Different field configuration |
| Footer | Yes | Theme and content configurable |
| Lightbox | Yes | Accessible keyboard and touch controls |
| WhatsApp link | Yes | Direct conversion path, no floating obstruction |
| Social links | Yes | Use actual client profiles only |

### 7.2 Component states

Every interactive component must define:
- Default
- Hover
- Focus-visible
- Active / pressed
- Disabled
- Loading
- Error
- Success
- Empty, where applicable

### 7.3 Buttons and links

- Primary button: solid theme accent or high-contrast neutral; restrained rectangular geometry.
- Secondary action: text link or outlined control.
- Button height: 44–52px.
- Horizontal padding: 20–28px.
- Label size: 13–15px, medium weight.
- Avoid large rounded capsules unless the client brand specifically calls for them.
- Use a visible focus ring.
- Button labels should describe the action: “Discuss your event”, “View the stories”, “Check availability”.
- Do not use vague labels such as “Click here”.

### 7.4 Forms

- Labels must remain visible; do not rely on placeholders alone.
- Inputs: 48–56px height.
- Textarea: minimum 120px.
- Use simple neutral borders and theme surface backgrounds.
- Error messages should explain how to fix the issue.
- Keep the form short and mobile-friendly.
- Ensure input type, autocomplete and required state are correct.
- Prevent duplicate submission and communicate loading/success states.

### 7.5 Gallery / lightbox accessibility

- Every clickable image has an accessible name.
- Lightbox opens with focus moved into the dialog.
- Escape closes it.
- Left/right arrows navigate where appropriate.
- Focus returns to the triggering image after close.
- On mobile, support swipe only as an enhancement; visible close and next/previous controls remain available.
- Prevent background scroll while the modal is open.
- Do not make image captions the only accessible name.

---

## 8. Responsive behaviour

### 8.1 Breakpoints

| Name | Width | Behaviour |
|---|---:|---|
| Small mobile | 360–479px | Single-column layout, compact navigation |
| Large mobile | 480–639px | Single column; selected paired layouts may appear |
| Tablet | 640–1023px | 2-column content where suitable |
| Desktop | 1024–1439px | Full grid and editorial compositions |
| Wide desktop | 1440px+ | Container capped; increase outer breathing room |

### 8.2 Responsive rules

- Design mobile compositions intentionally; do not merely shrink desktop.
- Maintain readable type and generous tap targets.
- Convert asymmetrical desktop grids into a clear mobile sequence.
- Avoid horizontal scrolling except for a deliberate, labelled gallery carousel.
- Keep the primary CTA reachable without covering content.
- Mobile hero crops must be configured separately from desktop crops.
- Avoid sticky headers that consume too much vertical space.
- Forms should use full-width controls on mobile.
- Test long business names, long service labels and missing optional content.

---

## 9. Content and brand voice

### Event management / decor
- Tone: confident, warm, organised and service-led.
- Explain what the business does and what the customer can enquire about.
- Avoid exaggerated promises such as “the best in India”, “perfect every time” or “unforgettable guaranteed”.
- Use specific service language rather than generic luxury claims.
- Keep hero copy concise.

### Wedding photography
- Tone: personal, thoughtful, artistic and clear.
- Describe the photographer's real approach and style.
- Avoid overused phrases such as “capturing memories that last forever” unless the client specifically uses them.
- Avoid making unsupported claims about awards, destination coverage or years of experience.
- Keep portfolio descriptions short and let the photographs carry the story.

### Shared writing rules
- Sentence case.
- Short paragraphs.
- Clear action labels.
- No filler copy.
- No invented facts.
- Use the business's actual name, contact details, location and services.
- Do not publish placeholder text in production.

---

## 10. Configuration architecture

The visual system should be configurable without editing shared components.

Recommended config fields:

```ts
type SiteTheme = {
  preset: "event" | "photography";
  mode: "dark" | "light";
  colors: {
    background: string;
    surface: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    accent: string;
    border: string;
    overlay: string;
  };
  fonts: {
    display: string;
    body: string;
    metadata?: string;
  };
  radius: {
    image: string;
    control: string;
    pill: string;
  };
};

type ImageAsset = {
  src: string;
  alt: string;
  position?: string;
  aspectRatio?: string;
  focalPoint?: "left" | "center" | "right";
};

type SiteConfig = {
  identity: {
    name: string;
    logo?: string;
    tagline?: string;
    location?: string;
  };
  theme: SiteTheme;
  navigation: NavigationItem[];
  hero: {
    title: string;
    description?: string;
    image: ImageAsset;
    mobileImage?: ImageAsset;
    primaryCta: CtaConfig;
  };
  sections: {
    about: SectionConfig;
    services: SectionConfig;
    work: SectionConfig;
    process?: SectionConfig;
    testimonials?: SectionConfig;
    contact: SectionConfig;
  };
  contact: {
    phone?: string;
    whatsapp?: string;
    email?: string;
    address?: string;
    instagram?: string;
  };
};
```

Implementation requirements:
- Keep content, images, theme, section order and visibility in config.
- Keep all design tokens in one theme/token file.
- Components must not contain client-specific business details.
- Allow section visibility and ordering to be controlled by config.
- Support separate desktop and mobile hero assets.
- Support per-image crop position.
- Use semantic components and avoid giant conditional components.
- Do not create a live configurator unless it is needed; the initial workflow is a developer-configured reusable template.

---

## 11. Performance and technical standards

- Use responsive image sizes and modern formats such as AVIF/WebP where supported.
- Set image dimensions or aspect ratios to prevent layout shift.
- Lazy-load below-the-fold images.
- Prioritise the hero image; do not lazy-load the main LCP image.
- Use `next/image` or an equivalent image optimisation strategy.
- Avoid autoplay audio.
- Video is optional; use poster frames and provide a still-image fallback.
- Avoid heavy animation libraries or effects that materially delay interaction.
- Keep third-party scripts to a minimum.
- Use semantic HTML, descriptive page titles, metadata and Open Graph images.
- Add local business structured data only when the details are verified.
- Ensure contact links use correct `tel:`, `mailto:` and WhatsApp URLs.
- Include a custom 404 page and meaningful form feedback.

---

## 12. Accessibility checklist

- [ ] Text contrast meets WCAG AA for normal text and large text.
- [ ] All controls are keyboard accessible.
- [ ] Focus indicators are visible and not removed.
- [ ] Images have appropriate alt text or empty alt when decorative.
- [ ] Forms have persistent labels and clear errors.
- [ ] Lightbox and mobile navigation manage focus correctly.
- [ ] Motion respects `prefers-reduced-motion`.
- [ ] Tap targets are approximately 44px or larger.
- [ ] Colour is not the only way to communicate status.
- [ ] Heading order is semantic.
- [ ] The page remains usable at 200% zoom.
- [ ] Mobile layout has no unintended horizontal overflow.

---

## 13. Anti-patterns to avoid

1. **Generic wedding template appearance:** repeated rounded cards, stock icons and identical section layouts.
2. **Excessive gold:** gold gradients, gold borders everywhere, metallic glow and bright yellow accents.
3. **Font overload:** three or more display/body font families without a clear hierarchy.
4. **Tiny text:** 9–12px body copy or 8px metadata copied from noisy extraction values.
5. **Image overload without rhythm:** dozens of images in equal tiles with no focal hierarchy.
6. **Fake portfolio:** stock images represented as the business's completed projects.
7. **Fake credibility:** fabricated testimonials, awards, venues, client numbers or years in business.
8. **Too many CTAs:** multiple competing buttons in the same viewport.
9. **Decorative motion:** floating particles, constant zoom, excessive parallax or animation that delays content.
10. **Heavy overlays:** darkening every image until the photography loses detail.
11. **Over-rounded UI:** large radius cards that make the site feel like a generic app.
12. **Desktop-only composition:** text over a cropped subject, tiny mobile type or broken gallery sequence.
13. **Unverified contact data:** invented phone numbers, addresses, social profiles or business hours.
14. **Placeholder production content:** lorem ipsum, fake project names or sample images left in the live site.

---

## 14. Definition of done

A website built from this system is ready for client review when:

- [ ] Correct preset selected: event/decor or photography.
- [ ] Brand name, logo and contact details are accurate.
- [ ] All visible sections contain complete, relevant content.
- [ ] Images have coherent colour treatment and intentional crop positions.
- [ ] Sample imagery is clearly identified in concept previews.
- [ ] Desktop, tablet and mobile layouts have been checked.
- [ ] No horizontal overflow or layout shift is present.
- [ ] All navigation, CTAs, forms and social links work.
- [ ] Keyboard and focus behaviour have been tested.
- [ ] Reduced-motion mode has been tested.
- [ ] Page title, description and social preview metadata are set.
- [ ] No invented claims, testimonials or portfolio projects remain.
- [ ] Performance has been checked on a typical mobile connection.
- [ ] Client has approved the actual content and imagery before production.

---

## 15. Final art direction summary

**Event / decor:** Deep espresso, warm ivory and muted champagne; Instrument Serif / Playfair Display with Inter; cinematic wide hero imagery; asymmetrical event gallery; editorial service rows; clear enquiry path.

**Photography:** Warm ivory, near-black and taupe; Instrument Serif / EB Garamond with Inter or Hanken Grotesk; large signature images; restrained navigation; generous whitespace; portfolio stories with minimal metadata.

**Shared VAURO signature:** disciplined typography, strong photography, quiet interactions, generous spacing, accessible controls and no unnecessary decoration.

The final result should look bespoke to the business while remaining maintainable through a central configuration and token system.
