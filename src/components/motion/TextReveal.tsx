"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface TextRevealProps {
  children: ReactNode;
  as?: HeadingTag;
  id?: string;
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function TextReveal({
  children,
  as = "div",
  id,
  className,
  delay = 0,
  duration = 0.8,
  immediate = false,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = motion[as];

  if (prefersReducedMotion) {
    const StaticTag = as;
    return (
      <StaticTag id={id} className={className}>
        {children}
      </StaticTag>
    );
  }

  return (
    <MotionTag
      id={id}
      className={cn(className)}
      initial={{ opacity: 0, y: 18 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.25 },
          })}
      transition={{
        duration,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </MotionTag>
  );
}
