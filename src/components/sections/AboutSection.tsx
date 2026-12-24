import Image from "next/image";
import { Award, CheckCircle2, Flame, ShieldAlert, Wrench } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/animations/motion";

export function AboutSection() {
  return (
    <section className="ismo-section px-[10px]">
      <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
        {/* Left Visual Collage (50% = 6 cols) matching reference overlapping dual photos + orange badge + vertical label */}
        <div className="lg:col-span-6 relative">
          <div className="relative pl-6 sm:pl-10 pb-14 sm:pb-16">
            {/* Vertical Rotated Side Text matching `.company-review-fires` */}
            <div
              className="hidden sm:flex absolute left-0 bottom-16 items-center text-[15px] font-semibold tracking-[0.14em] uppercase text-[var(--color-primary)]"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              UAE &bull; DUBAI GAS &amp; FIRE ENGINEERING
            </div>

            {/* Primary Tall Image */}
            <ImageReveal className="w-[84%] rounded-[20px] overflow-hidden ismo-glass-sheen">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/feature-fire-safety.jpg"
                  alt="ISMO LPG and fire safety control installation"
                  fill
                  sizes="(max-width: 1024px) 85vw, 480px"
                  className="object-cover"
                />
              </div>
            </ImageReveal>

            {/* Overlapping Floating Orange Capability Card (width 178px matching reference) */}
            <Reveal
              delay={0.15}
              className="absolute left-0 top-[30%] z-20 w-[178px] rounded-[20px] bg-[var(--color-accent)] p-5 text-white shadow-[var(--shadow-floating)]"
            >
              <Award className="h-8 w-8 text-white mb-3" strokeWidth={1.8} />
              <p className="text-[20px] font-semibold leading-[1.2em] text-white">
                3 Integrated Divisions
              </p>
              <p className="mt-1 text-[14px] leading-[1.35em] text-white/90">
                LPG &bull; Kitchen &bull; Fire
              </p>
            </Reveal>

            {/* Secondary Overlapping Bottom-Right Kitchen Image with thick #F8F4EF frame border */}
            <ImageReveal
              delay={0.2}
              className="absolute right-0 bottom-0 z-10 w-[56%] rounded-[24px] border-[8px] border-[var(--color-bg-page)] overflow-hidden shadow-lg ismo-glass-sheen"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about-kitchen-overlap.jpg"
                  alt="Modern Dubai kitchen with built-in gas hob and built-in oven"
                  fill
                  sizes="(max-width: 1024px) 60vw, 320px"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>
        </div>

        {/* Right Copy Column (50% = 6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <Reveal>
            <Eyebrow>ABOUT US</Eyebrow>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="ismo-h2">
              Trusted LPG pipeline engineering &amp; kitchen gas safety.
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
              ISMO Gas Pipeline Installation &amp; Maintenance serves residential
              villas, commercial kitchens, and industrial facilities across Dubai
              and the UAE. With LPG central gas engineering at our core, we
              combine precision pipeline installation, gas cooker and built-in
              appliance hookups, and a dedicated fire protection division.
            </p>
          </Reveal>

          {/* Two Checkmark Highlights (20px 600 #220E01 matching reference) */}
          <Reveal delay={0.2}>
            <ul className="space-y-3 pt-1">
              <li className="flex items-center gap-3 text-[18px] lg:text-[20px] font-semibold leading-[1.25em] text-[var(--color-primary)]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span>LPG Central Gas Systems, Tanks &amp; Pressure Regulation</span>
              </li>
              <li className="flex items-center gap-3 text-[18px] lg:text-[20px] font-semibold leading-[1.25em] text-[var(--color-primary)]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span>
                  Gas Cookers, Built-in Hobs, Ovens &amp; Fire Protection Systems
                </span>
              </li>
            </ul>
          </Reveal>

          {/* Bottom Capability Row (matching reference avatar group + icon box split) */}
          <Reveal delay={0.25}>
            <div className="mt-2 pt-5 border-t border-[var(--color-divider-light)] grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-bg-page)] bg-[var(--color-primary)] text-white">
                    <Flame className="h-4 w-4 text-[var(--color-accent)]" />
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-bg-page)] bg-[var(--color-accent)] text-white">
                    <Wrench className="h-4 w-4" />
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-bg-page)] bg-[var(--color-primary)] text-white">
                    <ShieldAlert className="h-4 w-4 text-[var(--color-accent)]" />
                  </span>
                </div>
                <span className="text-[15px] leading-[1.4em] text-[var(--color-text)]">
                  End-to-end UAE site engineering
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-secondary)] text-[var(--color-accent)]">
                  <ShieldAlert className="h-5 w-5" />
                </span>
                <div>
                  <span className="block text-[18px] font-semibold text-[var(--color-primary)] leading-tight">
                    Safety-First Execution
                  </span>
                  <span className="block text-[14px] text-[var(--color-text)]">
                    Testing, commissioning &amp; AMC
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3} className="pt-2">
            <PillButton label="More About Us" href="/about" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
