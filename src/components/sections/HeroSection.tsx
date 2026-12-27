import Image from "next/image";
import {
  Flame,
  ShieldCheck,
  UtensilsCrossed,
  PhoneCall,
  Wrench,
  Sparkles,
} from "lucide-react";
import { PillButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/animations/motion";
import { SITE_INFO } from "@/data/site";

export function HeroSection() {
  return (
    <section className="ismo-rounded-band ismo-dark-surface ismo-dark-dots pt-10 lg:pt-[74px] pb-0 px-[10px]">
      {/* Creative ambient architectural arcs (pure CSS, zero checkerboard) */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[340px] w-[340px] rounded-full bg-[var(--color-accent)]/12 blur-[90px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[18%] right-[-8%] h-[420px] w-[420px] rounded-full bg-[var(--color-accent)]/18 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-accent)]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="ismo-container relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0">
        {/* Left Content Column */}
        <div className="lg:col-span-6 flex flex-col gap-[12px] pb-4 lg:pb-[74px] lg:pr-8">
          <Reveal delay={0.05}>
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <Eyebrow>ISMO GAS PIPELINE &amp; SAFETY SYSTEMS</Eyebrow>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-semibold text-white/90 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                <span>Dubai &amp; UAE</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="ismo-hero-h1 text-white mt-2 mb-[8px]">
              LPG Gas Connections,{" "}
              <span className="text-[var(--color-accent)]">
                Cookers &amp; Ovens
              </span>{" "}
              — Built Around Safety.
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-[16px] lg:text-[18px] leading-[1.65em] text-white/85 max-w-[590px]">
              Trusted specialists in freestanding 4/5/6-burner gas cookers with
              built-in ovens, built-in gas hobs, safe LPG gas connections,
              central LPG pipeline systems, and complete fire alarm &amp;
              firefighting protection across Dubai and the UAE.
            </p>
          </Reveal>

          {/* Dual Pill CTA Buttons */}
          <Reveal delay={0.28}>
            <div className="flex flex-wrap items-center gap-3.5 mt-[24px] mb-6 lg:mb-[42px]">
              <PillButton
                label="Explore Our Services"
                href="#our-services"
                onDark
              />
              <PillButton
                label={`Call ${SITE_INFO.phone}`}
                href={SITE_INFO.phoneHref}
                onDark
              />
            </div>
          </Reveal>

          {/* Creative Division Feature Strip */}
          <Reveal delay={0.34}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-white/12">
              <div className="flex items-center gap-2.5 rounded-[14px] bg-white/[0.05] border border-white/10 px-3.5 py-2.5 backdrop-blur-sm">
                <Flame className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span className="text-[13px] lg:text-[14px] font-medium text-white/95 leading-snug">
                  LPG PIPELINE &amp; CENTRAL GAS SYSTEMS
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-[14px] bg-white/[0.05] border border-white/10 px-3.5 py-2.5 backdrop-blur-sm">
                <UtensilsCrossed className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span className="text-[13px] lg:text-[14px] font-medium text-white/95 leading-snug">
                  Gas Cookers, Hobs &amp; Ovens
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-[14px] bg-white/[0.05] border border-white/10 px-3.5 py-2.5 backdrop-blur-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span className="text-[13px] lg:text-[14px] font-medium text-white/95 leading-snug">
                  Fire Alarm &amp; Firefighting
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Visual Column */}
        <div className="lg:col-span-6 relative flex justify-center items-end pt-2 lg:pt-[10px]">
          {/* Concentric Radar Rings */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[26px] flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="h-[340px] w-[340px] sm:h-[470px] sm:w-[470px] rounded-full border border-white/[0.07] flex items-center justify-center">
              <div className="h-[260px] w-[260px] sm:h-[368px] sm:w-[368px] rounded-full border border-[var(--color-accent)]/15 flex items-center justify-center">
                <div className="h-[180px] w-[180px] sm:h-[260px] sm:w-[260px] rounded-full border border-white/[0.09]" />
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-[440px] lg:max-w-[495px] mx-auto">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[26px] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/hero-lpg-engineer.jpg"
                alt="ISMO Gas Pipeline Engineer inspecting twin-gauge LPG pressure regulator manifold"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 495px"
                className="object-cover object-top"
              />
              {/* Bottom seamless fade into dark hero edge */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#160801] via-[#160801]/55 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Floating Left Orange Badge */}
            <div className="absolute left-2 sm:-left-6 top-[52%] z-20 w-[196px] sm:w-[216px] rounded-[20px] bg-[var(--color-accent)] p-3.5 text-white shadow-[var(--shadow-floating)]">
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
                Gas Cookers, LPG Pipelines &amp; Fire Safety
              </p>
            </div>

            {/* Floating Right Orange Callout Pill */}
            <a
              href={SITE_INFO.phoneHref}
              className="absolute right-2 sm:-right-4 bottom-7 z-20 flex items-center gap-3 rounded-[20px] bg-[var(--color-accent)] px-4 py-3 text-white shadow-[var(--shadow-floating)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-primary)]">
                <PhoneCall className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <span className="block text-[17px] font-bold">UAE / Dubai</span>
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
