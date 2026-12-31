import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/constants";
import type { SectionKey } from "@/types/site";

function isSectionEnabled(sectionKey?: SectionKey): boolean {
  if (!sectionKey) return true;
  switch (sectionKey) {
    case "hero":
      return SITE_CONFIG.hero.enabled;
    case "about":
      return SITE_CONFIG.about.enabled;
    case "services":
      return SITE_CONFIG.services.enabled;
    case "portfolio":
      return SITE_CONFIG.portfolio.enabled;
    case "testimonials":
      return SITE_CONFIG.testimonials.enabled;
    case "contact":
      return SITE_CONFIG.contact.enabled;
    default:
      return true;
  }
}

export function Footer() {
  const { brand, footer, navigation, contact } = SITE_CONFIG;
  const currentYear = new Date().getFullYear();

  const visibleNavItems = navigation.items.filter((item) =>
    isSectionEnabled(item.sectionKey)
  );

  return (
    <footer className="border-t border-[var(--vauro-border)] bg-[var(--vauro-surface)]">
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-[5vw] lg:pt-24 lg:pb-12 2xl:px-20">
        <div className="grid grid-cols-1 gap-12 pb-14 lg:grid-cols-12 lg:gap-8 lg:pb-20">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-baseline gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vauro-accent-soft)]"
            >
              <span className="font-serif text-3xl font-normal tracking-[0.04em] text-[var(--vauro-text-primary)] sm:text-[34px]">
                {brand.wordmarkPrimary}
              </span>
              {brand.wordmarkSecondary ? (
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--vauro-accent)]">
                  {brand.wordmarkSecondary}
                </span>
              ) : null}
            </a>

            <p className="max-w-md font-sans text-[15px] leading-[1.7] text-[var(--vauro-text-secondary)]">
              {footer.description}
            </p>

            <p className="font-sans text-xs tracking-[0.08em] text-[var(--vauro-text-muted)] uppercase">
              {brand.tagline} · Est. {brand.founded}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="space-y-4 lg:col-span-2 lg:col-start-7">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vauro-accent)]">
              {footer.navigationTitle}
            </h2>
            <ul className="space-y-2.5">
              {visibleNavItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-sans text-[14px] text-[var(--vauro-text-secondary)] transition-colors duration-200 hover:text-[var(--vauro-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vauro-accent-soft)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vauro-accent)]">
              {footer.contactTitle}
            </h2>
            <ul className="space-y-3">
              {contact.channels.map((channel) => (
                <li key={channel.label} className="space-y-0.5">
                  <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-[var(--vauro-text-muted)]">
                    {channel.label}
                  </p>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      className="font-sans text-[14px] text-[var(--vauro-text-secondary)] transition-colors hover:text-[var(--vauro-accent-soft)]"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <p className="font-sans text-[14px] text-[var(--vauro-text-secondary)]">
                      {channel.value}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="space-y-4 lg:col-span-1">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vauro-accent)]">
              {footer.socialTitle}
            </h2>
            <ul className="space-y-2.5">
              {footer.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-sans text-[14px] text-[var(--vauro-text-secondary)] transition-colors duration-200 hover:text-[var(--vauro-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vauro-accent-soft)]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[var(--vauro-text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--vauro-accent-soft)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & VAURO Credit */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--vauro-border)] pt-7 sm:flex-row sm:items-center">
          <p className="font-sans text-[12.5px] text-[var(--vauro-text-muted)]">
            © {currentYear} {footer.copyrightPrefix}. {footer.copyrightSuffix}
          </p>

          <p className="font-sans text-[12px] tracking-[0.06em] text-[var(--vauro-text-muted)]">
            {footer.credit.label}{" "}
            {footer.credit.href ? (
              <a
                href={footer.credit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium tracking-[0.14em] text-[var(--vauro-text-secondary)] uppercase transition-colors hover:text-[var(--vauro-accent-soft)]"
              >
                {footer.credit.brand}
              </a>
            ) : (
              <span className="font-medium tracking-[0.14em] text-[var(--vauro-text-secondary)] uppercase">
                {footer.credit.brand}
              </span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
