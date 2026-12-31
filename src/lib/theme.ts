import type { CSSProperties } from "react";
import type { ThemeConfig } from "@/types/site";

export function getThemeCssVariables(theme: ThemeConfig): CSSProperties {
  return {
    "--vauro-bg": theme.colors.background,
    "--vauro-surface": theme.colors.surface,
    "--vauro-surface-raised": theme.colors.surfaceRaised,
    "--vauro-text-primary": theme.colors.textPrimary,
    "--vauro-text-secondary": theme.colors.textSecondary,
    "--vauro-text-muted": theme.colors.textMuted,
    "--vauro-accent": theme.colors.accent,
    "--vauro-accent-soft": theme.colors.accentSoft,
    "--vauro-border": theme.colors.border,
    "--vauro-border-strong": theme.colors.borderStrong,
    "--vauro-overlay": theme.colors.overlay,
    "--vauro-radius-image": theme.radius.image,
    "--vauro-radius-control": theme.radius.control,
    "--vauro-radius-pill": theme.radius.pill,
  } as CSSProperties;
}
