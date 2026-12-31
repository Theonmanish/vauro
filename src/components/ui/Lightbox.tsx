"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ImageAsset, PortfolioItem } from "@/types/site";

interface LightboxEntry {
  item: PortfolioItem;
  asset: ImageAsset;
}

interface LightboxProps {
  entries: LightboxEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  entries,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isOpen = activeIndex !== null && entries[activeIndex] !== undefined;
  const activeEntry = isOpen ? entries[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % entries.length);
      } else if (event.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + entries.length) % entries.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, entries.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeEntry && activeIndex !== null ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeEntry.item.title} — image viewer`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[rgba(12,10,8,0.94)] p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* Top bar */}
          <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4">
            <div className="font-sans text-[12px] tracking-[0.12em] text-[var(--vauro-text-muted)] uppercase">
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(entries.length).padStart(2, "0")}
              </span>
              <span className="mx-3 text-[var(--vauro-border-strong)]">·</span>
              <span className="text-[var(--vauro-accent)]">
                {activeEntry.item.category}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--vauro-border)] bg-[var(--vauro-surface)] text-[var(--vauro-text-primary)] transition-colors hover:border-[var(--vauro-accent-soft)] hover:text-[var(--vauro-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vauro-accent-soft)] cursor-pointer"
              style={{ borderRadius: "var(--vauro-radius-control)" }}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Main image stage */}
          <div className="relative mx-auto my-4 flex w-full max-w-[1280px] flex-1 items-center justify-center">
            <button
              type="button"
              onClick={() =>
                onNavigate((activeIndex - 1 + entries.length) % entries.length)
              }
              aria-label="Previous event image"
              className="z-10 mr-2 hidden h-12 w-12 shrink-0 items-center justify-center border border-[var(--vauro-border)] bg-[var(--vauro-surface)] text-[var(--vauro-text-primary)] transition-colors hover:border-[var(--vauro-accent-soft)] hover:text-[var(--vauro-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vauro-accent-soft)] sm:inline-flex cursor-pointer"
              style={{ borderRadius: "var(--vauro-radius-control)" }}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative h-[62vh] w-full max-w-[1040px] sm:h-[70vh]">
              <Image
                key={activeEntry.asset.src}
                src={activeEntry.asset.src}
                alt={activeEntry.asset.alt}
                fill
                sizes="(max-width: 768px) 95vw, 80vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % entries.length)}
              aria-label="Next event image"
              className="z-10 ml-2 hidden h-12 w-12 shrink-0 items-center justify-center border border-[var(--vauro-border)] bg-[var(--vauro-surface)] text-[var(--vauro-text-primary)] transition-colors hover:border-[var(--vauro-accent-soft)] hover:text-[var(--vauro-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vauro-accent-soft)] sm:inline-flex cursor-pointer"
              style={{ borderRadius: "var(--vauro-radius-control)" }}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Footer metadata + mobile controls */}
          <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-4 border-t border-[var(--vauro-border)] pt-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-1">
              <h3 className="font-serif text-2xl font-normal text-[var(--vauro-text-primary)] sm:text-3xl">
                {activeEntry.item.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-[var(--vauro-text-secondary)]">
                {activeEntry.item.description}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      (activeIndex - 1 + entries.length) % entries.length
                    )
                  }
                  aria-label="Previous event image"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--vauro-border)] bg-[var(--vauro-surface)] text-[var(--vauro-text-primary)]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % entries.length)}
                  aria-label="Next event image"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--vauro-border)] bg-[var(--vauro-surface)] text-[var(--vauro-text-primary)]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              {activeEntry.asset.isDemonstration ? (
                <p className="font-sans text-[11px] tracking-[0.04em] text-[var(--vauro-text-muted)]">
                  Sample imagery for visual demonstration
                </p>
              ) : null}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
