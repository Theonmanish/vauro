import { SITE_CONFIG } from "@/config/constants";
import { getImageAsset } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { TextReveal } from "@/components/motion/TextReveal";

export function About() {
  const { about, brand } = SITE_CONFIG;

  if (!about.enabled) return null;

  const aboutImage = getImageAsset(about.imageKey);

  return (
    <section
      id={about.id}
      aria-labelledby="about-heading"
      className="bg-[var(--vauro-bg)] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[5vw] 2xl:px-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <div className="space-y-8 lg:col-span-6 xl:col-span-6">
            <SectionHeading
              eyebrow={about.eyebrow}
              heading={about.heading}
              headingId="about-heading"
              className="max-w-xl"
            />

            <div className="max-w-xl space-y-5">
              <TextReveal
                as="p"
                delay={0.12}
                className="font-sans text-[17px] leading-[1.68] text-[var(--vauro-text-primary)] sm:text-[18.5px]"
              >
                {about.description}
              </TextReveal>

              <TextReveal
                as="p"
                delay={0.2}
                className="font-sans text-[15px] leading-[1.75] text-[var(--vauro-text-secondary)] sm:text-[16px]"
              >
                {about.supportingText}
              </TextReveal>

              <TextReveal
                as="p"
                delay={0.26}
                className="font-sans text-[14.5px] leading-[1.75] text-[var(--vauro-text-muted)] sm:text-[15px]"
              >
                {brand.aboutSummary}
              </TextReveal>
            </div>

            {/* Quiet Factual Metadata Strip */}
            <SectionReveal delay={0.3}>
              <dl className="grid grid-cols-1 gap-6 border-t border-[var(--vauro-border)] pt-8 sm:grid-cols-3">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="space-y-1.5">
                    <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vauro-accent)]">
                      {fact.label}
                    </dt>
                    <dd className="font-sans text-[14.5px] leading-snug text-[var(--vauro-text-primary)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SectionReveal>
          </div>

          {/* Editorial Photography Column */}
          <div className="lg:col-span-5 lg:col-start-8">
            <figure className="space-y-3">
              <ImageReveal
                asset={aboutImage}
                sizes="(max-width: 1023px) 100vw, 42vw"
                aspectRatio="4 / 5"
                className="w-full"
              />
              {about.imageCaption ? (
                <figcaption className="flex items-center justify-between font-sans text-[12px] tracking-[0.03em] text-[var(--vauro-text-muted)]">
                  <span>{aboutImage.caption ?? brand.tagline}</span>
                  <span>{about.imageCaption}</span>
                </figcaption>
              ) : null}
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
