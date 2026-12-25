import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import { InnerBanner } from "@/components/layout/InnerBanner";
import { GAS_APPLIANCE_SERVICES } from "@/data/services";
import { SITE_INFO } from "@/data/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/animations/motion";
import { DeepGuideSections } from "@/components/sections/DeepGuideSections";
import { APPLIANCES_DEEP_GUIDE } from "@/data/guides/appliancesGuide";

export const metadata: Metadata = {
  title: "Gas Appliances & Kitchen Solutions",
  description:
    "LPG gas connections, gas cookers, gas hobs, built-in gas hobs, gas ovens, built-in ovens, kitchen gas pipeline installation, and commercial kitchen gas systems in Dubai & UAE.",
};

const SPOTLIGHTS = [
  {
    title: "Freestanding Gas Cookers & Ranges",
    desc: "Safe LPG connection, injector tuning, anti-tip stability check, flexible braided hose fitting, and blue-flame balancing for 4, 5 & 6-burner freestanding stainless-steel gas cookers with ovens.",
    image: "/images/freestanding-gas-cooker-oven.jpg",
    alt: "Modern freestanding 5-burner stainless-steel gas cooker with built-in oven and crisp blue LPG flames",
    href: "/services/gas-cookers",
  },
  {
    title: "Built-in Gas Hobs",
    desc: "Flush tempered-glass and stainless hob integration with concealed cabinet gas routing, twin-zone wok calibration, and accessible brass isolation valves.",
    image: "/images/about-kitchen-overlap.jpg",
    alt: "Modern Dubai kitchen built-in black glass 5-burner gas hob",
    href: "/services/built-in-gas-hobs",
  },
  {
    title: "Gas & Built-in Ovens",
    desc: "Precision pressure matching, rear heat-clearance routing, cabinet ventilation checks, and safety thermocouple verification for freestanding and built-in gas ovens.",
    image: "/images/feature-kitchen-hobs.jpg",
    alt: "Stainless-steel multi-burner gas cooker and oven range with blue LPG flame",
    href: "/services/built-in-ovens",
  },
];

const PREP_STEPS = [
  {
    num: "01",
    title: "Check Meter / Supply Point",
    desc: "Confirm whether your kitchen connects to a building central LPG meter or external cylinder manifold.",
  },
  {
    num: "02",
    title: "Confirm Appliance Model",
    desc: "Share cooker, hob, or built-in oven dimensions and confirm LPG nozzle readiness.",
  },
  {
    num: "03",
    title: "Plan Valve Accessibility",
    desc: "Ensure the emergency isolation valve sits inside an accessible adjacent cabinet — never trapped behind an oven.",
  },
  {
    num: "04",
    title: "Book Testing & Flame Setup",
    desc: "ISMO completes connection, leak detection, and balanced blue-flame tuning on site.",
  },
];

export default function GasAppliancesPage() {
  return (
    <>
      <InnerBanner
        title="LPG Gas Connections, Cookers & Ovens"
        breadcrumbLabel="Gas Appliances"
        subtitle="Specialized installation and maintenance for LPG gas connections, freestanding gas cookers, built-in gas hobs, gas ovens, built-in ovens, and commercial kitchen systems."
      />

      {/* 1. Unique Appliance Visual Spotlight */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-10">
          <div className="max-w-[760px] flex flex-col gap-3">
            <Eyebrow>PRIMARY KITCHEN FOCUS</Eyebrow>
            <h2 className="ismo-h2">
              Specialist fitting for every gas cooker, hob &amp; oven
            </h2>
            <p className="text-[17px] text-[var(--color-text)]">
              Clean indoor piping, certified flexible connectors, balanced LPG
              pressure, and flame-failure safety verification across Dubai homes
              and hospitality kitchens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPOTLIGHTS.map((card, idx) => (
              <Reveal key={card.title} delay={0.08 * idx}>
                <Link
                  href={card.href}
                  className="group h-full rounded-[var(--radius-card)] bg-white border border-[var(--color-divider-light)] overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden ismo-glass-sheen">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 410px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="ismo-h3 text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors mb-2">
                        {card.title}
                      </h3>
                      <p className="text-[15px] leading-[1.6em] text-[var(--color-text)]">
                        {card.desc}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[var(--color-accent)]">
                      <span>View Fitting Details</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. All 9 Gas Appliances & Kitchen Services linked to /services/[slug] */}
      <section className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-10">
          <div className="max-w-[740px] flex flex-col gap-3">
            <Eyebrow>COMPLETE KITCHEN SCOPE</Eyebrow>
            <h2 className="ismo-h2">
              All 9 Gas Appliance &amp; Kitchen Pipeline Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GAS_APPLIANCE_SERVICES.map((item, idx) => (
              <Reveal key={item.slug} delay={0.03 * idx} className="h-full">
                <Link
                  href={`/services/${item.slug}`}
                  className="group h-full rounded-[var(--radius-card)] bg-white p-7 border border-[var(--color-divider-light)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-secondary)] text-[14px] font-bold text-[var(--color-accent)] mb-4">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="ismo-h3 text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6em] text-[var(--color-text)] mb-5">
                      {item.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[var(--color-accent)]">
                    <span>Open Service Page</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Unique Residential vs. Commercial Kitchen Comparison */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-[var(--radius-section)] bg-white border border-[var(--color-divider-light)] p-8 sm:p-10 flex flex-col gap-5">
              <UtensilsCrossed className="h-10 w-10 text-[var(--color-accent)]" />
              <h2 className="text-[28px] font-bold text-[var(--color-primary)]">
                Residential Villas &amp; Apartments
              </h2>
              <p className="text-[16px] text-[var(--color-text)]">
                Designed around clean aesthetics, hidden copper routing,
                cabinet-side brass shutoff valves, and gentle blue-flame
                calibration for everyday cooking.
              </p>
              <ul className="space-y-2.5 text-[15px] font-medium text-[var(--color-primary)]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Built-in glass gas hobs &amp; wall-column built-in ovens</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Freestanding 4/5/6-burner gas cookers &amp; nozzle conversion</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Low-level LPG leak sensor &amp; flexible hose replacement</span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-[var(--radius-section)] ismo-dark-surface ismo-dark-dots p-8 sm:p-10 text-white flex flex-col gap-5">
              <Flame className="h-10 w-10 text-[var(--color-accent)]" />
              <h2 className="text-[28px] font-bold text-white">
                Commercial Restaurant &amp; Hotel Kitchens
              </h2>
              <p className="text-[16px] text-white/80">
                High-load gas manifolds engineered for peak burner demand with
                automated exhaust-hood interlocks and emergency knock-off safety.
              </p>
              <ul className="space-y-2.5 text-[15px] font-medium text-white/95">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Heavy-duty wok ranges, fryers &amp; commercial gas ovens</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Solenoid shutoff tied to hood suppression &amp; fire alarm</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Quick-disconnect oil-resistant flexible hoses</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Pre-Installation Kitchen Readiness Guide */}
      <section className="pb-16 lg:pb-[100px] px-[10px]">
        <div className="ismo-container rounded-[var(--radius-section)] bg-[var(--color-secondary)] p-8 sm:p-12 border border-[var(--color-divider-light)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <ImageReveal className="rounded-[var(--radius-card)] overflow-hidden shadow-md">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/about-kitchen-overlap.jpg"
                    alt="Kitchen gas hob and built-in oven ready for LPG connection"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </ImageReveal>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <Eyebrow>QUICK GUIDE</Eyebrow>
                <h2 className="ismo-h2 mt-2">
                  Before booking your cooker or oven installation
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PREP_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-[16px] bg-white p-5 border border-[var(--color-divider-light)]"
                  >
                    <span className="text-[22px] font-bold text-[var(--color-accent)]">
                      {step.num}
                    </span>
                    <h3 className="text-[17px] font-semibold text-[var(--color-primary)] mt-1 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[14px] leading-[1.5em] text-[var(--color-text)]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <PillButton label="Book Appliance Fitting" href="/contact" />
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex h-[50px] items-center gap-2 rounded-full bg-white px-5 font-semibold text-[var(--color-primary)] border border-[var(--color-divider-light)] hover:border-[var(--color-accent)]"
                >
                  <Phone className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>{SITE_INFO.phone}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-primary)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Leak-tested every time</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DeepGuideSections guide={APPLIANCES_DEEP_GUIDE} />
    </>
  );
}
