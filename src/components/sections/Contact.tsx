import { SITE_CONFIG } from "@/config/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

export function Contact() {
  const { contact } = SITE_CONFIG;

  if (!contact.enabled) return null;

  return (
    <section
      id={contact.id}
      aria-labelledby="contact-heading"
      className="border-t border-[var(--vauro-border)] bg-[var(--vauro-bg)] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[5vw] 2xl:px-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Intro & Studio Details */}
          <div className="flex flex-col justify-between space-y-12 lg:col-span-5">
            <SectionHeading
              eyebrow={contact.eyebrow}
              heading={contact.heading}
              description={contact.description}
              headingId="contact-heading"
            />

            <SectionReveal delay={0.14}>
              <div className="space-y-6 border-t border-[var(--vauro-border)] pt-8">
                <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vauro-accent)]">
                  {contact.directInfoHeading}
                </h3>

                <dl className="space-y-5">
                  {contact.channels.map((channel) => (
                    <div key={channel.label} className="space-y-1">
                      <dt className="font-sans text-[11.5px] uppercase tracking-[0.1em] text-[var(--vauro-text-muted)]">
                        {channel.label}
                      </dt>
                      <dd className="font-serif text-[24px] font-normal leading-snug text-[var(--vauro-text-primary)]">
                        {channel.href ? (
                          <a
                            href={channel.href}
                            className="transition-colors hover:text-[var(--vauro-accent-soft)]"
                          >
                            {channel.value}
                          </a>
                        ) : (
                          channel.value
                        )}
                      </dd>
                      {channel.note ? (
                        <p className="max-w-sm pt-1 font-sans text-[14px] leading-[1.65] text-[var(--vauro-text-secondary)]">
                          {channel.note}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </dl>
              </div>
            </SectionReveal>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <SectionReveal delay={0.1}>
              <EnquiryForm />
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
