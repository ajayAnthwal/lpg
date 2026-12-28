import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  Flame,
  Gauge,
  Layers,
  Phone,
  Radio,
} from "lucide-react";
import { InnerBanner } from "@/components/layout/InnerBanner";
import { LPG_SERVICES } from "@/data/services";
import { SITE_INFO } from "@/data/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/animations/motion";
import { DeepGuideSections } from "@/components/sections/DeepGuideSections";
import { LPG_DEEP_GUIDE } from "@/data/guides/lpgGuide";

export const metadata: Metadata = {
  title: "LPG Solutions",
  description:
    "Central LPG gas system design, bulk LPG storage tanks, gas pipeline installation and testing, cylinder manifolds, pressure regulators, and remote level monitoring.",
};

const ARCHITECTURE = [
  {
    step: "01",
    icon: Layers,
    title: "Storage Tank / Manifold",
    description:
      "Bulk LPG storage tank or duty/standby cylinder manifold bank with non-return pigtails.",
  },
  {
    step: "02",
    icon: Gauge,
    title: "2-Stage Regulation",
    description:
      "First-stage high-pressure reduction followed by calibrated low-pressure appliance stability.",
  },
  {
    step: "03",
    icon: Flame,
    title: "Tested Pipelines",
    description:
      "Color-coded risers, sleeved wall crossings, isolation valves, and pressure-tested drops.",
  },
  {
    step: "04",
    icon: BellRing,
    title: "Sensors & Auto Shutoff",
    description:
      "Tank level telemetry paired with low-level leak detectors and solenoid isolation.",
  },
];

export default function LpgSolutionsPage() {
  return (
    <>
      <InnerBanner
        title="LPG Gas Solutions"
        breadcrumbLabel="LPG Solutions"
        subtitle="Core LPG central gas systems, storage tanks, manifold banks, twin-stage pressure regulation, and automated leak telemetry across Dubai & UAE."
      />

      {/* 1. Unique LPG System Architecture Flow */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <Eyebrow>SYSTEM ARCHITECTURE</Eyebrow>
              <h2 className="ismo-h2">
                How a central LPG system keeps pressure safe end to end
              </h2>
              <p className="text-[17px] leading-[1.65em] text-[var(--color-text)]">
                Stable LPG delivery depends on matching tank or cylinder bank
                sizing with calibrated two-stage regulation, leak-tested
                pipelines, and automated safety shutoff controls.
              </p>
              <div className="pt-2">
                <PillButton label="Request LPG Site Survey" href="/contact" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal className="rounded-[var(--radius-section)] overflow-hidden shadow-md ismo-glass-sheen bg-[var(--color-secondary)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/lpg-central-tank-system.jpg"
                    alt="Above-ground LPG central gas storage tank with fire deluge piping and safety signage"
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="object-contain"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ARCHITECTURE.map((node, idx) => {
              const Icon = node.icon;
              return (
                <Reveal key={node.step} delay={0.07 * idx}>
                  <div className="h-full rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-6 border border-[var(--color-divider-light)] flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--color-accent)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[28px] font-bold text-[var(--color-accent)]/80 leading-none">
                        {node.step}
                      </span>
                    </div>
                    <h3 className="ismo-h3 text-[var(--color-primary)]">
                      {node.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55em] text-[var(--color-text)]">
                      {node.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. All 7 LPG Gas Services linked to /services/[slug] */}
      <section className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-10">
          <div className="max-w-[760px] flex flex-col gap-3">
            <Eyebrow>LPG GAS SERVICES</Eyebrow>
            <h2 className="ismo-h2">
              Complete LPG engineering, storage &amp; pipeline scope
            </h2>
            <p className="text-[17px] text-[var(--color-text)]">
              Open any service below for technical deliverables, property
              applications, safety checks, and FAQs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LPG_SERVICES.map((item, idx) => (
              <Reveal key={item.slug} delay={0.04 * idx} className="h-full">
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
                    <span>View Service Details</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Unique Comparison: Bulk Central Tank vs. Cylinder Manifold Bank */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container rounded-[var(--radius-section)] ismo-dark-surface ismo-dark-dots p-8 sm:p-12 text-white flex flex-col gap-10">
          <div className="max-w-[700px] flex flex-col gap-3">
            <Eyebrow>CHOOSING THE RIGHT SETUP</Eyebrow>
            <h2 className="ismo-h2 text-white">
              Bulk LPG Storage Tank vs. Cylinder Manifold Bank
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-[var(--radius-card)] bg-white/[0.06] border border-white/15 p-7 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[24px] font-bold text-white">
                  Bulk LPG Storage Tank
                </h3>
                <Radio className="h-6 w-6 text-[var(--color-accent)]" />
              </div>
              <p className="text-[16px] text-white/80">
                Best suited for high-consumption villa compounds, multi-unit
                buildings, hotels, and continuous industrial operations.
              </p>
              <ul className="space-y-2.5 text-[15px] text-white/95">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Higher autonomy with scheduled tanker refilling</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Integrated tank level telemetry &amp; low-level alerts</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>Dedicated siting, concrete pad &amp; earthing review</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[var(--radius-card)] bg-[var(--color-accent)] p-7 text-white flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[24px] font-bold text-white">
                  Cylinder Manifold Bank
                </h3>
                <Flame className="h-6 w-6 text-white" />
              </div>
              <p className="text-[16px] text-white/95">
                Ideal for restaurants, cafes, individual villas, and commercial
                spaces with compact external utility bays.
              </p>
              <ul className="space-y-2.5 text-[15px] text-white">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)]" />
                  <span>Compact wall-mounted rack &amp; ventilated enclosure</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)]" />
                  <span>Automatic duty/standby changeover for zero downtime</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)]" />
                  <span>Fast installation &amp; straightforward cylinder swap</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <PillButton label="Plan Your LPG System" href="/contact" onDark />
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex h-[50px] items-center gap-2 rounded-full border border-white/25 px-6 font-semibold text-white hover:bg-white hover:text-[var(--color-primary)] transition-colors"
            >
              <Phone className="h-4 w-4 text-[var(--color-accent)]" />
              <span>{SITE_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

      <DeepGuideSections guide={LPG_DEEP_GUIDE} />
    </>
  );
}
