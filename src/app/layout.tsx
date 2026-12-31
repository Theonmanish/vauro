import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { SITE_CONFIG } from "@/config/constants";
import { getImageAsset } from "@/lib/images";
import { getThemeCssVariables } from "@/lib/theme";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ogImage = getImageAsset(SITE_CONFIG.seo.ogImageKey);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.seo.siteUrl),
  title: {
    default: SITE_CONFIG.seo.title,
    template: SITE_CONFIG.seo.titleTemplate,
  },
  description: SITE_CONFIG.seo.description,
  keywords: SITE_CONFIG.seo.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.seo.locale,
    siteName: SITE_CONFIG.brand.name,
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: [
      {
        url: ogImage.src,
        width: ogImage.width,
        height: ogImage.height,
        alt: ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: [ogImage.src],
  },
};

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.theme.colors.background,
  width: "device-width",
  initialScale: 1,
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const themeStyle = getThemeCssVariables(SITE_CONFIG.theme);

  return (
    <html
      lang="en"
      style={themeStyle}
      className={`${instrumentSerif.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[var(--vauro-bg)] font-sans text-[var(--vauro-text-primary)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-[var(--vauro-accent)] focus:bg-[var(--vauro-bg)] focus:px-4 focus:py-2.5 focus:text-sm focus:text-[var(--vauro-text-primary)]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
