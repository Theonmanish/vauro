import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--vauro-accent)] text-[#15120F] border border-[var(--vauro-accent)] hover:bg-[var(--vauro-accent-soft)] hover:border-[var(--vauro-accent-soft)] active:opacity-90",
  secondary:
    "bg-transparent text-[var(--vauro-text-primary)] border border-[var(--vauro-border-strong)] hover:border-[var(--vauro-accent-soft)] hover:text-[var(--vauro-accent-soft)] hover:bg-[rgba(215,194,155,0.06)] active:opacity-90",
  ghost:
    "bg-transparent text-[var(--vauro-text-secondary)] border border-transparent hover:text-[var(--vauro-text-primary)]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-[13px] tracking-[0.02em]",
  md: "min-h-12 px-6 text-[14px] tracking-[0.02em]",
  lg: "min-h-[52px] px-7 text-[14px] tracking-[0.02em]",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 font-sans font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vauro-accent-soft)] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a
        href={href}
        className={classes}
        style={{ borderRadius: "var(--vauro-radius-control)" }}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      style={{ borderRadius: "var(--vauro-radius-control)" }}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
