import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  Droplets,
  Flame,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { InnerBanner } from "@/components/layout/InnerBanner";
import { FIRE_SAFETY_SERVICES } from "@/data/services";
import { SITE_INFO } from "@/data/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/animations/motion";
import { DeepGuideSections } from "@/components/sections/DeepGuideSections";
import { FIRE_SAFETY_DEEP_GUIDE } from "@/data/guides/fireSafetyGuide";

export const metadata: Metadata = {
  title: "Fire Alarm & Firefighting Solutions",
  description:
    "Conventional & addressable fire alarms, smoke & heat detectors, fire hydrants, hose reels, sprinklers, fire pump rooms, fire suppression systems, extinguishers, and AMC.",
};

const DETECTION_SERVICES = FIRE_SAFETY_SERVICES.slice(0, 4);
const HYDRAULIC_SERVICES = FIRE_SAFETY_SERVICES.slice(4, 9);
const SUPPRESSION_AMC_SERVICES = FIRE_SAFETY_SERVICES.slice(9, 13);

const AMC_MATRIX = [
  {
    system: "Fire Alarm & FACP",
    checks: "Loop integrity, battery backup discharge, zone relay tests, fault clearing",
  },
  {
    system: "Smoke & Heat Detectors",
    checks: "Dust cleaning, aerosol activation testing, polling LED checks",
  },
  {
    system: "Hydrants & Hose Reels",
    checks: "Landing valve threads, gland seals, nozzle spray mode & static pressure",
  },
  {
    system: "Sprinklers & Pump Room",
    checks: "Flow-switch alarm check, bulb clearance, jockey/main pump churn runs",
  },
  {
    system: "Extinguishers & Suppression",
    checks: "Pressure gauge check, tamper pins, refill tracking, gas-interlock test",
  },
];

export default function FireSafetyPage() {
  return (
    <>
      <InnerBanner
        title="Fire Safety & Protection Division"
        breadcrumbLabel="Fire Safety"
        subtitle="Dedicated conventional & addressable fire alarms, smoke & heat detectors, hydrants, sprinklers, pump rooms, suppression systems, and annual AMC."
      />

      {/* 1. Unique Dual-Layer Fire Protection Split */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <Eyebrow>INTEGRATED SAFETY</Eyebrow>
            <h2 className="ismo-h2">
              Early detection interlocked with LPG shutoff &amp; firefighting
            </h2>
            <p className="text-[17px] leading-[1.65em] text-[var(--color-text)]">
              Operating alongside our LPG division allows our fire safety team
              to connect addressable alarm panels, thermal kitchen detectors,
              and suppression triggers directly to emergency solenoid gas valves.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="rounded-[18px] bg-[var(--color-secondary)] p-5">
                <BellRing className="h-7 w-7 text-[var(--color-accent)] mb-2" />
                <h3 className="text-[18px] font-bold text-[var(--color-primary)] mb-1">
                  Active Detection
                </h3>
                <p className="text-[14px] text-[var(--color-text)]">
                  Addressable FACPs, optical smoke &amp; kitchen heat detectors.
                </p>
              </div>
              <div className="rounded-[18px] bg-[var(--color-secondary)] p-5">
                <Droplets className="h-7 w-7 text-[var(--color-accent)] mb-2" />
                <h3 className="text-[18px] font-bold text-[var(--color-primary)] mb-1">
                  Hydraulic Response
                </h3>
                <p className="text-[14px] text-[var(--color-text)]">
                  Hydrants, hose reels, automatic sprinklers &amp; pump rooms.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-5 items-center">
            <ImageReveal className="rounded-[var(--radius-card)] overflow-hidden shadow-md ismo-glass-sheen">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/feature-fire-safety.jpg"
                  alt="Red addressable fire alarm control panel and sprinkler riser"
                  fill
                  sizes="(max-width: 1024px) 48vw, 310px"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
            <div className="flex flex-col gap-5">
              <ImageReveal
                delay={0.1}
                className="rounded-[var(--radius-card)] overflow-hidden shadow-md ismo-glass-sheen"
              >
                <div className="relative aspect-square w-full">
                  <Image
                    src="/images/faq-sprinkler-suppression.jpg"
                    alt="Automatic ceiling fire sprinkler head"
                    fill
                    sizes="(max-width: 1024px) 48vw, 300px"
                    className="object-cover"
                  />
                </div>
              </ImageReveal>
              <ImageReveal
                delay={0.16}
                className="rounded-[var(--radius-card)] overflow-hidden shadow-md ismo-glass-sheen"
              >
                <div className="relative aspect-square w-full">
                  <Image
                    src="/images/faq-smoke-detector.jpg"
                    alt="Ceiling optical smoke detector"
                    fill
                    sizes="(max-width: 1024px) 48vw, 300px"
                    className="object-cover"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. All 13 Fire Safety Services Grouped Clearly (linked to /services/[slug]) */}
      <section className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-12">
          {[
            {
              tag: "GROUP 01",
              title: "Fire Alarm & Detection Systems",
              icon: BellRing,
              list: DETECTION_SERVICES,
            },
            {
              tag: "GROUP 02",
              title: "Firefighting, Hydrants, Sprinklers & Pump Rooms",
              icon: Droplets,
              list: HYDRAULIC_SERVICES,
            },
            {
              tag: "GROUP 03",
              title: "Suppression, Extinguishers, Inspection & AMC",
              icon: ShieldCheck,
              list: SUPPRESSION_AMC_SERVICES,
            },
          ].map((group) => {
            const Icon = group.icon;
            return (
              <div key={group.tag} className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                      {group.tag}
                    </span>
                    <h2 className="text-[24px] sm:text-[28px] font-bold text-[var(--color-primary)]">
                      {group.title}
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {group.list.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      className="group rounded-[var(--radius-card)] bg-white p-6 border border-[var(--color-divider-light)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]"
                    >
                      <div>
                        <h3 className="text-[18px] font-semibold leading-[1.3em] text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors mb-2">
                          {item.title}
                        </h3>
                        <p className="text-[14px] leading-[1.55em] text-[var(--color-text)] mb-4">
                          {item.summary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--color-accent)]">
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Unique Dark AMC Inspection Matrix */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container rounded-[var(--radius-section)] ismo-dark-surface ismo-dark-dots p-8 sm:p-12 text-white flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[680px] flex flex-col gap-3">
              <Eyebrow>ANNUAL MAINTENANCE CONTRACT (AMC)</Eyebrow>
              <h2 className="ismo-h2 text-white">
                What our scheduled fire safety AMC visits cover
              </h2>
            </div>
            <PillButton label="Request AMC Quote" href="/contact" onDark />
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {AMC_MATRIX.map((row) => (
              <div
                key={row.system}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
              >
                <div className="md:col-span-4 flex items-center gap-3 text-[18px] font-semibold text-white">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                  <span>{row.system}</span>
                </div>
                <div className="md:col-span-8 text-[16px] text-white/80">
                  {row.checks}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="inline-flex items-center gap-2 text-[15px] text-white/85">
              <Flame className="h-4 w-4 text-[var(--color-accent)]" />
              <span>Includes LPG solenoid gas-interlock verification where installed.</span>
            </div>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex h-[48px] items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 font-bold text-white hover:bg-white hover:text-[var(--color-primary)] transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{SITE_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

      <DeepGuideSections guide={FIRE_SAFETY_DEEP_GUIDE} />
    </>
  );
}
