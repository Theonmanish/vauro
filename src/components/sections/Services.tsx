import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/motion/SectionReveal";

export function Services() {
  const { services } = SITE_CONFIG;

  if (!services.enabled) return null;

  return (
    <section
      id={services.id}
      aria-labelledby="services-heading"
      className="border-y border-[var(--vauro-border)] bg-[var(--vauro-surface)] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[5vw] 2xl:px-20">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-8 pb-14 lg:grid-cols-12 lg:pb-20">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={services.eyebrow}
              heading={services.heading}
              description={services.description}
              headingId="services-heading"
            />
          </div>

          {services.cta ? (
            <div className="flex lg:col-span-5 lg:justify-end">
              <Button href={services.cta.href} variant="secondary" size="md">
                <span>{services.cta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </div>

        {/* Editorial Ruled List — avoids generic card grids */}
        <div className="border-t border-[var(--vauro-border)]">
          {services.items.map((service, idx) => (
            <SectionReveal key={service.id} delay={idx * 0.05}>
              <article className="group grid grid-cols-1 gap-4 border-b border-[var(--vauro-border)] py-7 transition-colors duration-300 hover:bg-[rgba(215,194,155,0.025)] sm:py-9 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:px-3">
                {/* Numeric Index */}
                <div className="flex items-center justify-between lg:col-span-1">
                  <span className="font-sans text-[12px] font-medium tracking-[0.14em] text-[var(--vauro-accent)]">
                    {service.index}
                  </span>
                  {service.categoryTag ? (
                    <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-[var(--vauro-text-muted)] lg:hidden">
                      {service.categoryTag}
                    </span>
                  ) : null}
                </div>

                {/* Service Title */}
                <div className="lg:col-span-5">
                  <h3 className="font-serif text-[clamp(1.7rem,2.6vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.015em] text-[var(--vauro-text-primary)] transition-colors duration-300 group-hover:text-[var(--vauro-accent-soft)]">
                    {service.title}
                  </h3>
                </div>

                {/* Service Description */}
                <div className="lg:col-span-4">
                  <p className="max-w-md font-sans text-[15px] leading-[1.7] text-[var(--vauro-text-secondary)]">
                    {service.description}
                  </p>
                </div>

                {/* Category Label */}
                <div className="hidden text-right lg:col-span-2 lg:block">
                  {service.categoryTag ? (
                    <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-[var(--vauro-text-muted)] transition-colors duration-300 group-hover:text-[var(--vauro-accent)]">
                      {service.categoryTag}
                    </span>
                  ) : null}
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
