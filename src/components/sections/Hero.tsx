"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/config/constants";
import { getImageAsset } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/motion/TextReveal";

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { hero } = SITE_CONFIG;
  const prefersReducedMotion = useReducedMotion();

  if (!hero.enabled) return null;

  const heroImage = getImageAsset(hero.imageKey);

  return (
    <section
      id={hero.id}
      aria-label="Introduction"
      className="relative flex min-h-[86svh] w-full items-end overflow-hidden bg-[var(--vauro-bg)] pt-28 pb-14 sm:min-h-[90svh] sm:pb-20 lg:min-h-[94svh] lg:max-h-[1040px] lg:pb-24"
    >
      {/* Full-bleed hero photography with subtle editorial reveal */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 1.25,
          ease: EASE_EDITORIAL,
        }}
      >
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          quality={88}
          className="vauro-focal-img object-cover"
          style={
            {
              "--focal-desktop": heroImage.objectPosition,
              "--focal-mobile":
                heroImage.mobileObjectPosition ?? heroImage.objectPosition,
            } as CSSProperties
          }
        />

        {/* Targeted gradient scrims only behind top nav and bottom-left copy */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#15120F] via-[rgba(21,18,15,0.52)] to-[rgba(21,18,15,0.18)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[rgba(21,18,15,0.82)] via-[rgba(21,18,15,0.34)] to-transparent"
        />
      </motion.div>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[5vw] 2xl:px-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="max-w-2xl space-y-6 lg:col-span-8">
            <TextReveal
              as="p"
              immediate
              delay={0.12}
              className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--vauro-accent-soft)]"
            >
              {hero.eyebrow}
            </TextReveal>

            <TextReveal
              as="h1"
              immediate
              delay={0.22}
              className="font-serif text-[clamp(3.1rem,7.2vw,5.85rem)] font-normal leading-[0.96] tracking-[-0.025em] text-[var(--vauro-text-primary)]"
            >
              {hero.heading}
            </TextReveal>

            <TextReveal
              as="p"
              immediate
              delay={0.34}
              className="max-w-[540px] font-sans text-[15.5px] leading-[1.7] text-[var(--vauro-text-secondary)] sm:text-[17px]"
            >
              {hero.description}
            </TextReveal>

            <motion.div
              className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.75,
                delay: prefersReducedMotion ? 0 : 0.44,
                ease: EASE_EDITORIAL,
              }}
            >
              {hero.actions.map((action) => (
                <Button
                  key={action.label}
                  href={action.href}
                  variant={action.variant}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>{action.label}</span>
                  {action.variant === "primary" ? (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  ) : null}
                </Button>
              ))}
            </motion.div>
          </div>

          {/* Subtle scroll indicator on desktop */}
          {hero.scrollHintLabel ? (
            <motion.div
              className="hidden justify-end lg:col-span-4 lg:flex"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.9,
                delay: prefersReducedMotion ? 0 : 0.65,
              }}
            >
              <a
                href="#about"
                className="group inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.16em] text-[var(--vauro-text-muted)] transition-colors hover:text-[var(--vauro-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vauro-accent-soft)]"
              >
                <span>{hero.scrollHintLabel}</span>
                <span className="inline-flex h-9 w-9 items-center justify-center border border-[var(--vauro-border)] transition-colors group-hover:border-[var(--vauro-accent-soft)]">
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
