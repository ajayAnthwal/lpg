import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { Reveal } from "@/animations/motion";

interface InnerBannerProps {
  title: string;
  breadcrumbLabel: string;
  subtitle?: string;
}

/**
 * Elevated inner-page opening banner matching the creative dark hero theme:
 * deep espresso gradient, warm ambient amber glow, subtle architectural grid,
 * crisp pill breadcrumb, and bottom accent hairline.
 */
export function InnerBanner({ title, breadcrumbLabel, subtitle }: InnerBannerProps) {
  return (
    <section className="ismo-rounded-band ismo-dark-surface ismo-dark-dots py-14 lg:py-[92px] px-[10px]">
      <div
        className="pointer-events-none absolute -top-20 right-[6%] h-[260px] w-[260px] rounded-full bg-[var(--color-accent)]/16 blur-[90px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-accent)]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="ismo-container relative z-10">
        <Reveal>
          <div className="max-w-[820px] flex flex-col gap-5">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-4 py-1.5 text-[14px] font-medium text-white/85 backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent)] mr-1" />
              <Link
                href="/"
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/40" />
              <span className="text-[var(--color-accent)] font-semibold">
                {breadcrumbLabel}
              </span>
            </nav>

            <h1 className="ismo-hero-h1 !leading-[1.16em] text-white">{title}</h1>

            {subtitle && (
              <p className="text-[17px] lg:text-[18px] leading-[1.65em] text-white/82 max-w-[690px]">
                {subtitle}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
