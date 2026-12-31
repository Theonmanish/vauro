import Link from "next/link";
import { SITE_CONFIG } from "@/config/constants";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--vauro-bg)] px-6 py-20 text-center">
      <div className="max-w-md space-y-6">
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--vauro-accent)]">
          404 · {SITE_CONFIG.brand.name}
        </p>
        <h1 className="font-serif text-5xl font-normal leading-tight text-[var(--vauro-text-primary)] sm:text-6xl">
          Page not found.
        </h1>
        <p className="font-sans text-[15px] leading-[1.7] text-[var(--vauro-text-secondary)]">
          The page you are looking for is unavailable or has moved. Return to
          the main site to explore our services and portfolio.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center border border-[var(--vauro-accent)] bg-[var(--vauro-accent)] px-6 font-sans text-[14px] font-medium text-[#15120F] transition-colors hover:bg-[var(--vauro-accent-soft)]"
            style={{ borderRadius: "var(--vauro-radius-control)" }}
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
