"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/site";

interface ImageRevealProps {
  asset: ImageAsset;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  aspectRatio?: string;
  hoverZoom?: boolean;
  delay?: number;
  immediate?: boolean;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function ImageReveal({
  asset,
  sizes,
  priority = false,
  className,
  imageClassName,
  aspectRatio,
  hoverZoom = false,
  delay = 0,
  immediate = false,
}: ImageRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const resolvedAspect = aspectRatio ?? asset.aspectRatio;

  const fitClass =
    asset.objectFit === "contain"
      ? "object-contain"
      : asset.objectFit === "fill"
        ? "object-fill"
        : asset.objectFit === "none"
          ? "object-none"
          : asset.objectFit === "scale-down"
            ? "object-scale-down"
            : "object-cover";

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden bg-[var(--vauro-surface)]",
        className
      )}
      style={{
        aspectRatio: resolvedAspect,
        borderRadius: "var(--vauro-radius-image)",
      }}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, clipPath: "inset(4% 0% 0% 0%)" }
      }
      {...(immediate
        ? { animate: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" } }
        : {
            whileInView: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" },
            viewport: { once: true, amount: 0.15 },
          })}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.95,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE_EDITORIAL,
      }}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={86}
        className={cn(
          fitClass,
          "vauro-focal-img",
          hoverZoom &&
            "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
          imageClassName
        )}
        style={
          {
            "--focal-desktop": asset.objectPosition,
            "--focal-mobile": asset.mobileObjectPosition ?? asset.objectPosition,
          } as CSSProperties
        }
      />
    </motion.div>
  );
}
