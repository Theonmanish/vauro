"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/constants";
import { getImageAsset } from "@/lib/images";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Lightbox } from "@/components/ui/Lightbox";
import type { PortfolioItem } from "@/types/site";

function getTileGridSpec(
  item: PortfolioItem,
  index: number
): { colSpanClass: string; aspectRatio: string; sizes: string } {
  if (index === 0 || item.layout === "featured") {
    return {
      colSpanClass: "md:col-span-12",
      aspectRatio: item.aspectRatioOverride ?? "16 / 9",
      sizes: "(max-width: 767px) 100vw, 92vw",
    };
  }

  // Repeating 4-item asymmetrical editorial cadence so expanding constants.ts
  // with more portfolio entries automatically preserves visual rhythm.
  const cadenceIndex = (index - 1) % 4;
  switch (cadenceIndex) {
    case 0:
      return {
        colSpanClass: "md:col-span-7",
        aspectRatio: item.aspectRatioOverride ?? "4 / 5",
        sizes: "(max-width: 767px) 100vw, 56vw",
      };
    case 1:
      return {
        colSpanClass: "md:col-span-5 md:mt-20",
        aspectRatio: item.aspectRatioOverride ?? "3 / 4",
        sizes: "(max-width: 767px) 100vw, 40vw",
      };
    case 2:
      return {
        colSpanClass: "md:col-span-5 md:mt-14",
        aspectRatio: item.aspectRatioOverride ?? "4 / 3",
        sizes: "(max-width: 767px) 100vw, 40vw",
      };
    default:
      return {
        colSpanClass: "md:col-span-7",
        aspectRatio: item.aspectRatioOverride ?? "16 / 10",
        sizes: "(max-width: 767px) 100vw, 56vw",
      };
  }
}

export function Portfolio() {
  const { portfolio } = SITE_CONFIG;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (!portfolio.enabled || portfolio.items.length === 0) return null;

  const entries = portfolio.items.map((item) => ({
    item,
    asset: getImageAsset(item.imageKey),
  }));

  const handleCloseLightbox = () => {
    const returnIndex = activeIndex;
    setActiveIndex(null);
    if (returnIndex !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[returnIndex]?.focus();
      });
    }
  };

  return (
    <section
      id={portfolio.id}
      aria-labelledby="portfolio-heading"
      className="bg-[var(--vauro-bg)] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[5vw] 2xl:px-20">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 pb-14 lg:grid-cols-12 lg:pb-20">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={portfolio.eyebrow}
              heading={portfolio.heading}
              description={portfolio.description}
              headingId="portfolio-heading"
            />
          </div>

          {portfolio.demonstrationNotice ? (
            <div className="lg:col-span-5 lg:text-right">
              <p className="inline-block border-l border-[var(--vauro-border-strong)] pl-3 font-sans text-[12px] leading-relaxed text-[var(--vauro-text-muted)] lg:border-r lg:border-l-0 lg:pr-3 lg:pl-0">
                {portfolio.demonstrationNotice}
              </p>
            </div>
          ) : null}
        </div>

        {/* Asymmetrical Editorial Gallery */}
        <div className="grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-8 md:gap-y-16 lg:gap-x-12 lg:gap-y-24">
          {entries.map(({ item, asset }, index) => {
            const spec = getTileGridSpec(item, index);
            const isFeatured = index === 0 || item.layout === "featured";

            return (
              <article key={item.id} className={cn(spec.colSpanClass)}>
                <button
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View ${item.title} (${item.category}) in full screen`}
                  className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vauro-accent-soft)] cursor-pointer"
                >
                  <ImageReveal
                    asset={asset}
                    sizes={spec.sizes}
                    aspectRatio={spec.aspectRatio}
                    hoverZoom
                    delay={Math.min(index * 0.06, 0.24)}
                    className="w-full"
                  />

                  <div
                    className={cn(
                      "mt-5 flex flex-col gap-2 border-t border-[var(--vauro-border)] pt-4",
                      isFeatured &&
                        "md:flex-row md:items-baseline md:justify-between md:gap-8"
                    )}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vauro-accent)]">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="flex items-center gap-2 font-serif text-[clamp(1.65rem,2.4vw,2.2rem)] font-normal leading-[1.15] text-[var(--vauro-text-primary)] transition-colors duration-200 group-hover:text-[var(--vauro-accent-soft)]">
                        <span>{item.title}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[var(--vauro-text-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--vauro-accent-soft)]"
                          aria-hidden="true"
                        />
                      </h3>
                    </div>

                    <p
                      className={cn(
                        "font-sans text-[14.5px] leading-[1.65] text-[var(--vauro-text-secondary)]",
                        isFeatured ? "max-w-md md:text-right" : "max-w-lg"
                      )}
                    >
                      {item.description}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <Lightbox
        entries={entries}
        activeIndex={activeIndex}
        onClose={handleCloseLightbox}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
