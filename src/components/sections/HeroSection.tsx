import Image from "next/image";
import { Flame, ShieldCheck, UtensilsCrossed, PhoneCall, Wrench } from "lucide-react";
import { PillButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/animations/motion";
import { SITE_INFO } from "@/data/site";

export function HeroSection() {
  return (
    <section className="ismo-rounded-band ismo-dark-surface ismo-dark-dots pt-10 lg:pt-[70px] pb-0 px-[10px]">
      <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0">
        {/* Left Content Column (51% ~ 6 cols on 12-col grid) */}
        <div className="lg:col-span-6 flex flex-col gap-[10px] pb-6 lg:pb-[70px] lg:pr-6">
          <Reveal delay={0.05}>
            <Eyebrow>ISMO GAS PIPELINE &amp; SAFETY</Eyebrow>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="ismo-hero-h1 text-white mt-2 mb-[10px]">
              LPG Gas Connections, Cookers &amp; Ovens — Built Around Safety.
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-white/85 max-w-[590px]">
              Specialists in LPG gas connections, gas cookers, built-in hobs,
              gas ovens, central LPG pipeline systems, and complete fire alarm
              &amp; firefighting services across Dubai and the UAE.
            </p>
          </Reveal>

          {/* Dual Pill CTA Buttons (Reference exact spacing: margin 30px 0 50px 0) */}
          <Reveal delay={0.28}>
            <div className="flex flex-wrap items-center gap-4 mt-[30px] mb-8 lg:mb-[50px]">
              <PillButton
                label="Explore Our Services"
                href="#our-services"
                onDark
              />
              <PillButton label="Call +971 54 155 9695" href={SITE_INFO.phoneHref} onDark />
            </div>
          </Reveal>

          {/* Trust / Division Summary Bar (replaces fabricated ratings/reviews) */}
          <Reveal delay={0.34}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 border-t border-white/10 text-[15px] lg:text-[16px] text-white/90">
              <div className="inline-flex items-center gap-2">
                <Flame className="h-4 w-4 text-[var(--color-accent)]" />
                <span>LPG Gas Connections &amp; Pipelines</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <UtensilsCrossed className="h-4 w-4 text-[var(--color-accent)]" />
                <span>Gas Cookers, Hobs &amp; Ovens</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                <span>Fire Alarm &amp; Firefighting</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Visual Column (49% ~ 6 cols) with concentric radar rings & floating #FA7629 badges */}
        <div className="lg:col-span-6 relative flex justify-center items-end pt-2 lg:pt-[10px]">
          {/* Concentric Radar Rings matching hero-img-bg-shape.svg */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[30px] flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full border border-white/[0.06] flex items-center justify-center">
              <div className="h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] rounded-full border border-white/[0.08] flex items-center justify-center">
                <div className="h-[180px] w-[180px] sm:h-[260px] sm:w-[260px] rounded-full border border-[var(--color-accent)]/15" />
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-[460px] lg:max-w-[500px] mx-auto">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[24px]">
              <Image
                src="/images/hero-lpg-engineer.jpg"
                alt="ISMO Gas Pipeline Engineer inspecting twin-gauge LPG pressure regulator manifold"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover object-top"
              />
              {/* Bottom seamless fade into dark hero edge */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--color-primary)] to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Floating Left Orange Badge (Reference exact: width 200px, radius 20px, #FA7629) */}
            <div className="absolute left-2 sm:-left-6 top-[52%] z-20 w-[196px] sm:w-[214px] rounded-[20px] bg-[var(--color-accent)] p-3.5 text-white shadow-[var(--shadow-floating)]">
              <div className="flex items-center justify-center gap-2 pb-2.5 border-b border-white/25">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[var(--color-primary)]">
                  <Flame className="h-4 w-4" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[var(--color-primary)]">
                  <Wrench className="h-4 w-4" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[var(--color-primary)]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2.5 text-center text-[15px] leading-[1.35em] font-medium text-white">
                LPG, Kitchen Gas &amp; Fire Protection
              </p>
            </div>

            {/* Floating Right Orange Callout Pill (Reference exact bottom-right badge) */}
            <a
              href={SITE_INFO.phoneHref}
              className="absolute right-2 sm:-right-4 bottom-8 z-20 flex items-center gap-3 rounded-[20px] bg-[var(--color-accent)] px-4 py-3 text-white shadow-[var(--shadow-floating)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-primary)]">
                <PhoneCall className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <span className="block text-[18px] font-bold">UAE / Dubai</span>
                <span className="block text-[13px] text-white/95">
                  {SITE_INFO.phone}
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
