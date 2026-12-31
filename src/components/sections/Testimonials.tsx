import { SITE_CONFIG } from "@/config/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";

export function Testimonials() {
  const { testimonials } = SITE_CONFIG;

  // Can be completely disabled via SITE_CONFIG.testimonials.enabled = false
  if (!testimonials.enabled) return null;

  const hasVerifiedItems = testimonials.items.length > 0;

  return (
    <section
      id={testimonials.id}
      aria-labelledby="testimonials-heading"
      className="border-t border-[var(--vauro-border)] bg-[var(--vauro-surface)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[5vw] 2xl:px-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={testimonials.eyebrow}
              heading={testimonials.heading}
              headingId="testimonials-heading"
            />
          </div>

          <div className="lg:col-span-7">
            {hasVerifiedItems ? (
              <div className="divide-y divide-[var(--vauro-border)] border-y border-[var(--vauro-border)]">
                {testimonials.items.map((entry, idx) => (
                  <SectionReveal key={entry.id} delay={idx * 0.08}>
                    <figure className="space-y-4 py-8 first:pt-2">
                      <blockquote className="font-serif text-[clamp(1.45rem,2.2vw,1.95rem)] font-normal leading-[1.35] text-[var(--vauro-text-primary)]">
                        “{entry.quote}”
                      </blockquote>
                      <figcaption className="flex flex-wrap items-center gap-2 font-sans text-[13px] tracking-[0.04em] text-[var(--vauro-text-muted)]">
                        <span className="font-medium text-[var(--vauro-accent-soft)]">
                          {entry.author}
                        </span>
                        {entry.context ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{entry.context}</span>
                          </>
                        ) : null}
                      </figcaption>
                    </figure>
                  </SectionReveal>
                ))}
              </div>
            ) : (
              <SectionReveal>
                <div className="flex h-full flex-col justify-center border-y border-[var(--vauro-border)] py-8 lg:py-10">
                  <p className="max-w-xl font-serif text-[clamp(1.45rem,2.1vw,1.85rem)] font-normal leading-[1.35] text-[var(--vauro-text-primary)]">
                    {testimonials.emptyStateMessage}
                  </p>
                  {testimonials.emptyStateSubtext ? (
                    <p className="mt-3 max-w-lg font-sans text-[13.5px] leading-[1.65] text-[var(--vauro-text-muted)]">
                      {testimonials.emptyStateSubtext}
                    </p>
                  ) : null}
                </div>
              </SectionReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
