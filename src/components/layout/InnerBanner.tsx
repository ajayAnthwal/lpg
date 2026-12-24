import Link from "next/link";
import { Reveal } from "@/animations/motion";

interface InnerBannerProps {
  title: string;
  breadcrumbLabel: string;
  subtitle?: string;
}

/**
 * Mirrors reference `/about-us/` and `/services/` inner banner (`border-radius: 30px`,
 * `#220E01` dark surface with dot grid & warm corner glows, 68px H1 + breadcrumb trail).
 */
export function InnerBanner({ title, breadcrumbLabel, subtitle }: InnerBannerProps) {
  return (
    <section className="ismo-rounded-band ismo-dark-surface ismo-dark-dots py-16 lg:py-[100px] px-[10px]">
      <div className="ismo-container">
        <Reveal>
          <div className="max-w-[780px] flex flex-col gap-5">
            <h1 className="ismo-hero-h1 !leading-[1.2em] text-white">{title}</h1>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[18px] leading-[1.4em] text-white/90"
            >
              <Link
                href="/"
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                Home
              </Link>
              <span className="text-white/50">/</span>
              <span className="text-[var(--color-accent)]">{breadcrumbLabel}</span>
            </nav>
            {subtitle && (
              <p className="text-[18px] leading-[1.6em] text-white/80 max-w-[660px]">
                {subtitle}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
