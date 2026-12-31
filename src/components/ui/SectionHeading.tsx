import { cn } from "@/lib/cn";
import { TextReveal } from "@/components/motion/TextReveal";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  headingAs?: "h1" | "h2" | "h3";
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  className,
  headingAs = "h2",
  headingId,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "space-y-4",
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <TextReveal
        as="p"
        className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vauro-accent)]"
        delay={0}
      >
        {eyebrow}
      </TextReveal>
      <TextReveal
        as={headingAs}
        id={headingId}
        className="font-serif text-[clamp(2.2rem,4.3vw,3.65rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--vauro-text-primary)]"
        delay={0.08}
      >
        {heading}
      </TextReveal>
      {description ? (
        <TextReveal
          as="p"
          className={cn(
            "font-sans text-[15px] leading-[1.7] text-[var(--vauro-text-secondary)] sm:text-[16px]",
            isCentered ? "mx-auto max-w-xl" : "max-w-xl"
          )}
          delay={0.16}
        >
          {description}
        </TextReveal>
      ) : null}
    </div>
  );
}
