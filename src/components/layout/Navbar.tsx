"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/config/constants";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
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

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("#home");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleNavItems = SITE_CONFIG.navigation.items.filter((item) =>
    isSectionEnabled(item.sectionKey)
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = visibleNavItems
      .map((item) => item.href.replace("#", ""))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [visibleNavItems]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        triggerButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleCloseMenu = () => {
    setMobileMenuOpen(false);
    triggerButtonRef.current?.focus();
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          isScrolled
            ? "border-b border-[var(--vauro-border)] bg-[rgba(21,18,15,0.92)] backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[rgba(15,12,10,0.72)] via-[rgba(15,12,10,0.28)] to-transparent"
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-[5vw] 2xl:px-20"
        >
          {/* Brand Wordmark */}
          <a
            href="#home"
            className="group inline-flex items-baseline gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vauro-accent-soft)]"
            aria-label={`${SITE_CONFIG.brand.name} — Home`}
          >
            <span className="font-serif text-[26px] font-normal tracking-[0.04em] text-[var(--vauro-text-primary)] transition-colors duration-200 group-hover:text-[var(--vauro-accent-soft)] sm:text-[28px]">
              {SITE_CONFIG.brand.wordmarkPrimary}
            </span>
            {SITE_CONFIG.brand.wordmarkSecondary ? (
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[var(--vauro-accent)]">
                {SITE_CONFIG.brand.wordmarkSecondary}
              </span>
            ) : null}
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-8 lg:flex">
            {visibleNavItems.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={cn(
                      "relative py-1.5 font-sans text-[13.5px] font-normal tracking-[0.015em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vauro-accent-soft)]",
                      isActive
                        ? "text-[var(--vauro-text-primary)]"
                        : "text-[var(--vauro-text-secondary)] hover:text-[var(--vauro-text-primary)]"
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-px bg-[var(--vauro-accent)] transition-transform duration-200 origin-left",
                        isActive ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Button
              href={SITE_CONFIG.navigation.cta.href}
              variant="secondary"
              size="sm"
              className="hidden lg:inline-flex"
            >
              {SITE_CONFIG.navigation.cta.label}
            </Button>

            <button
              ref={triggerButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--vauro-border)] bg-[rgba(21,18,15,0.65)] text-[var(--vauro-text-primary)] transition-colors hover:border-[var(--vauro-accent-soft)] hover:text-[var(--vauro-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vauro-accent-soft)] lg:hidden cursor-pointer"
              style={{ borderRadius: "var(--vauro-radius-control)" }}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--vauro-bg)] px-6 py-6 sm:px-8 lg:hidden"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="flex items-center justify-between border-b border-[var(--vauro-border)] pb-5">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-baseline gap-2"
              >
                <span className="font-serif text-[26px] font-normal tracking-[0.04em] text-[var(--vauro-text-primary)]">
                  {SITE_CONFIG.brand.wordmarkPrimary}
                </span>
                {SITE_CONFIG.brand.wordmarkSecondary ? (
                  <span className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[var(--vauro-accent)]">
                    {SITE_CONFIG.brand.wordmarkSecondary}
                  </span>
                ) : null}
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseMenu}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[var(--vauro-border)] text-[var(--vauro-text-primary)] transition-colors hover:border-[var(--vauro-accent-soft)] hover:text-[var(--vauro-accent-soft)] cursor-pointer"
                style={{ borderRadius: "var(--vauro-radius-control)" }}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="my-auto py-8">
              <ul className="space-y-2">
                {visibleNavItems.map((item, idx) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-baseline justify-between border-b border-[var(--vauro-border)] py-3.5 text-[var(--vauro-text-primary)] transition-colors hover:text-[var(--vauro-accent-soft)]"
                    >
                      <span className="font-serif text-[32px] font-normal leading-tight">
                        {item.label}
                      </span>
                      <span className="font-sans text-[11px] tracking-[0.12em] text-[var(--vauro-text-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-5 border-t border-[var(--vauro-border)] pt-6">
              <Button
                href={SITE_CONFIG.navigation.cta.href}
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                {SITE_CONFIG.navigation.cta.label}
              </Button>
              <div className="flex items-center justify-between font-sans text-xs text-[var(--vauro-text-muted)]">
                <span>{SITE_CONFIG.brand.location}</span>
                <span>Est. {SITE_CONFIG.brand.founded}</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
