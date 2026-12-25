import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  Flame,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { InnerBanner } from "@/components/layout/InnerBanner";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/animations/motion";
import { DeepGuideSections } from "@/components/sections/DeepGuideSections";
import { ABOUT_DEEP_GUIDE } from "@/data/guides/aboutGuide";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover ISMO Gas Pipeline Installation and Maintenance — our mission, core safety values, three integrated divisions, and UAE service coverage.",
};

const PILLARS = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "Deliver safe, cleanly routed, and rigorously tested LPG gas pipeline systems, gas cooker and oven connections, and dependable fire protection across residential, commercial, and industrial UAE sites.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be a trusted engineering partner recognized across Dubai and the Emirates for disciplined gas safety, transparent workmanship, and responsive long-term maintenance support.",
  },
  {
    icon: Compass,
    title: "Safety Philosophy",
    description:
      "Every installation follows clear isolation valve placement, proper pressure regulation, leak verification before commissioning, and seamless coordination between LPG and fire safety controls.",
  },
];

const STANDARDS = [
  {
    number: "01",
    title: "Safety-First Engineering",
    description:
      "Every pipe routing, regulator stage, and appliance connection is planned around safe clearances, ventilation, and rapid manual shutoff access.",
  },
  {
    number: "02",
    title: "Clean, Concealed Aesthetics",
    description:
      "In villas, apartments, and commercial kitchens, we route branch lines neatly to protect interior finishes while keeping valves serviceable.",
  },
  {
    number: "03",
    title: "Zero Guesswork Testing",
    description:
      "Pressure hold tests, electronic leak checks, flame-balance verification, and panel trigger simulations are completed prior to handover.",
  },
  {
    number: "04",
    title: "Long-Term Maintenance Support",
    description:
      "Preventive regulator checks, appliance servicing, sensor calibration, and Fire Alarm & Firefighting AMC keep sites protected year-round.",
  },
];

const EMIRATES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
];

export default function AboutPage() {
  return (
    <>
      <InnerBanner
        title="About ISMO"
        breadcrumbLabel="About Us"
        subtitle="Built around dependable LPG gas connections, kitchen appliances, central gas infrastructure, and dedicated fire protection across Dubai and the UAE."
      />

      {/* 1. Company Story (Unique editorial split) */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <Reveal>
              <Eyebrow>WHO WE ARE</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">
                {SITE_INFO.companyName}
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-[17px] lg:text-[18px] leading-[1.65em] text-[var(--color-text)]">
                ISMO combines specialized LPG gas pipeline engineering, everyday
                residential and commercial kitchen appliance expertise (gas
                cookers, built-in gas hobs, and ovens), and an independent Fire
                Alarm &amp; Firefighting division under one coordinated team.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-[17px] lg:text-[18px] leading-[1.65em] text-[var(--color-text)]">
                Whether connecting a single built-in hob in a Dubai apartment,
                commissioning a villa compound&apos;s central LPG tank, or
                maintaining a commercial facility&apos;s fire alarm and pump
                room under AMC, our focus remains identical: reliable execution,
                clear communication, and uncompromised safety.
              </p>
            </Reveal>
            <Reveal delay={0.24} className="pt-2 flex flex-wrap gap-3">
              <PillButton label="Explore All Services" href="/services" />
              <PillButton label="Contact Us" href="/contact" />
            </Reveal>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-5 items-end">
            <ImageReveal className="rounded-[var(--radius-card)] overflow-hidden shadow-md ismo-glass-sheen">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/hero-lpg-engineer.jpg"
                  alt="ISMO LPG gas engineering specialist inspecting regulator manifold"
                  fill
                  sizes="(max-width: 1024px) 48vw, 310px"
                  className="object-cover object-top"
                />
              </div>
            </ImageReveal>
            <ImageReveal
              delay={0.12}
              className="rounded-[var(--radius-card)] overflow-hidden shadow-md ismo-glass-sheen"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/about-kitchen-overlap.jpg"
                  alt="Modern Dubai kitchen with built-in gas hob and built-in oven"
                  fill
                  sizes="(max-width: 1024px) 48vw, 310px"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 2. Mission, Vision & Safety Philosophy (#F4EED8 rounded band) */}
      <section className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-10">
          <div className="text-center max-w-[700px] mx-auto flex flex-col items-center gap-3">
            <Eyebrow>OUR PURPOSE</Eyebrow>
            <h2 className="ismo-h2">Mission, Vision &amp; Safety Philosophy</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.08 * idx}>
                  <div className="h-full rounded-[var(--radius-card)] bg-white p-8 border border-[var(--color-divider-light)] flex flex-col gap-4">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-[16px] bg-[var(--color-secondary)] text-[var(--color-accent)]">
                      <Icon className="h-7 w-7" strokeWidth={1.8} />
                    </span>
                    <h3 className="ismo-h3 text-[var(--color-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="text-[16px] leading-[1.6em] text-[var(--color-text)]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Three Integrated Divisions Architecture */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-10">
          <div className="max-w-[740px] flex flex-col gap-3">
            <Eyebrow>OUR STRUCTURE</Eyebrow>
            <h2 className="ismo-h2">Three specialist divisions, one accountable team</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Reveal>
              <div className="h-full rounded-[var(--radius-card)] bg-white p-8 border border-[var(--color-divider-light)] flex flex-col justify-between gap-6">
                <div>
                  <Flame className="h-10 w-10 text-[var(--color-accent)] mb-4" />
                  <h3 className="text-[24px] font-bold text-[var(--color-primary)] mb-2">
                    1. LPG Gas Engineering
                  </h3>
                  <p className="text-[16px] text-[var(--color-text)] mb-4">
                    Primary infrastructure covering central LPG design, storage
                    tanks, manifold banks, twin-stage pressure regulators, tank
                    level sensors, and leak alarm systems.
                  </p>
                  <ul className="space-y-2 text-[15px] font-medium text-[var(--color-primary)]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                      <span>Central LPG &amp; Bulk Storage Tanks</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                      <span>Manifolds, Regulators &amp; Telemetry</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/lpg-solutions"
                  className="inline-flex items-center gap-2 font-bold text-[var(--color-accent)] hover:text-[var(--color-primary)]"
                >
                  <span>Visit LPG Solutions</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-8 border border-[var(--color-divider-light)] flex flex-col justify-between gap-6">
                <div>
                  <UtensilsCrossed className="h-10 w-10 text-[var(--color-accent)] mb-4" />
                  <h3 className="text-[24px] font-bold text-[var(--color-primary)] mb-2">
                    2. Kitchen Appliances &amp; Ovens
                  </h3>
                  <p className="text-[16px] text-[var(--color-text)] mb-4">
                    Dedicated residential and commercial kitchen division for
                    LPG gas connections, freestanding gas cookers, built-in gas
                    hobs, gas ovens, and built-in ovens.
                  </p>
                  <ul className="space-y-2 text-[15px] font-medium text-[var(--color-primary)]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                      <span>Gas Cookers, Hobs &amp; Built-in Ovens</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                      <span>Commercial Kitchen Gas Piping</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/gas-appliances"
                  className="inline-flex items-center gap-2 font-bold text-[var(--color-accent)] hover:text-[var(--color-primary)]"
                >
                  <span>Visit Gas Appliances</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="h-full rounded-[var(--radius-card)] bg-[var(--color-primary)] p-8 text-white flex flex-col justify-between gap-6">
                <div>
                  <ShieldCheck className="h-10 w-10 text-[var(--color-accent)] mb-4" />
                  <h3 className="text-[24px] font-bold text-white mb-2">
                    3. Fire Alarm &amp; Firefighting
                  </h3>
                  <p className="text-[16px] text-white/85 mb-4">
                    Independent building safety division covering addressable
                    fire alarms, smoke detectors, hydrants, sprinklers, pump
                    rooms, suppression systems, and AMC.
                  </p>
                  <ul className="space-y-2 text-[15px] font-medium text-white/95">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                      <span>Detection, Hydrants &amp; Sprinklers</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                      <span>Suppression, Inspection &amp; AMC</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/fire-safety"
                  className="inline-flex items-center gap-2 font-bold text-[var(--color-accent)] hover:text-white"
                >
                  <span>Visit Fire Safety</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Engineering Standards Band (Dark #220E01 rounded box) */}
      <section className="ismo-rounded-band ismo-dark-surface ismo-dark-dots ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-10">
          <div className="max-w-[700px] flex flex-col gap-3">
            <Eyebrow>HOW WE MAINTAIN QUALITY</Eyebrow>
            <h2 className="ismo-h2 text-white">
              Core engineering standards on every UAE site
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STANDARDS.map((item, idx) => (
              <Reveal key={item.number} delay={0.07 * idx}>
                <div className="h-full rounded-[var(--radius-card)] bg-white/[0.06] border border-white/10 p-7 flex flex-col gap-3">
                  <span className="text-[36px] font-bold text-[var(--color-accent)] leading-none">
                    {item.number}
                  </span>
                  <h3 className="ismo-h3 text-white">{item.title}</h3>
                  <p className="text-[15px] leading-[1.6em] text-white/80">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. UAE Coverage Band */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container rounded-[var(--radius-section)] bg-[var(--color-secondary)] p-8 sm:p-12 border border-[var(--color-divider-light)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[660px] flex flex-col gap-4">
            <Eyebrow>SERVICE COVERAGE</Eyebrow>
            <h2 className="ismo-h2">Serving Dubai &amp; all seven Emirates</h2>
            <p className="text-[16px] lg:text-[18px] text-[var(--color-text)]">
              Reach ISMO directly for residential kitchen gas hookups, central
              LPG engineering, or fire safety inspections across the UAE.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {EMIRATES.map((emirate) => (
                <span
                  key={emirate}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-[var(--color-primary)] border border-[var(--color-divider-light)]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  <span>{emirate}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[var(--color-accent)] px-6 text-[16px] font-bold text-white hover:bg-[var(--color-primary)] transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <PillButton label="Book Site Assessment" href="/contact" />
            <div className="inline-flex items-center justify-center gap-2 text-[14px] font-semibold text-[var(--color-primary)] pt-1">
              <Wrench className="h-4 w-4 text-[var(--color-accent)]" />
              <span>{SITE_INFO.email}</span>
            </div>
          </div>
        </div>
      </section>

      <DeepGuideSections guide={ABOUT_DEEP_GUIDE} />
    </>
  );
}
