import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Flame, ShieldCheck, UtensilsCrossed } from "lucide-react";
import { InnerBanner } from "@/components/layout/InnerBanner";
import {
  FIRE_SAFETY_SERVICES,
  GAS_APPLIANCE_SERVICES,
  LPG_SERVICES,
} from "@/data/services";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/animations/motion";
import { ContactStripSection } from "@/components/sections/ContactStripSection";

export const metadata: Metadata = {
  title: "All Services",
  description:
    "Explore every ISMO service in Dubai and the UAE: LPG central gas systems, gas cookers, built-in hobs, ovens, fire alarms, firefighting, suppression, and AMC.",
};

const GROUPS = [
  {
    eyebrow: "PRIMARY KITCHEN FOCUS",
    title: "LPG Gas Connections, Gas Cookers, Hobs & Ovens",
    icon: UtensilsCrossed,
    items: GAS_APPLIANCE_SERVICES,
    bg: "bg-[var(--color-secondary)]",
  },
  {
    eyebrow: "LPG INFRASTRUCTURE",
    title: "LPG Gas Systems, Tanks, Pipelines & Monitoring",
    icon: Flame,
    items: LPG_SERVICES,
    bg: "bg-[var(--color-bg-page)]",
  },
  {
    eyebrow: "DEDICATED FIRE DIVISION",
    title: "Fire Alarm & Firefighting Services",
    icon: ShieldCheck,
    items: FIRE_SAFETY_SERVICES,
    bg: "bg-[var(--color-secondary)]",
  },
];

export default function ServicesIndexPage() {
  return (
    <>
      <InnerBanner
        title="Our Services"
        breadcrumbLabel="Services"
        subtitle="Select any service below to view detailed scope, applications, deliverables, safety checks, and FAQs."
      />

      {GROUPS.map((group) => {
        const Icon = group.icon;
        return (
          <section
            key={group.title}
            className={
              group.bg === "bg-[var(--color-secondary)]"
                ? "ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px] my-10"
                : "ismo-section px-[10px]"
            }
          >
            <div className="ismo-container flex flex-col gap-10">
              <div className="flex flex-col gap-3 max-w-[760px]">
                <Eyebrow>{group.eyebrow}</Eyebrow>
                <div className="flex items-center gap-3">
                  <Icon className="h-8 w-8 text-[var(--color-accent)] shrink-0" />
                  <h2 className="ismo-h2">{group.title}</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.items.map((service, idx) => (
                  <Reveal key={service.slug} delay={0.03 * idx} className="h-full">
                    <Link
                      href={`/services/${service.slug}`}
                      className="ismo-service-card h-full flex flex-col justify-between group border border-[var(--color-divider-light)]"
                    >
                      <div>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-secondary)] text-[14px] font-bold text-[var(--color-accent)] mb-4 group-hover:bg-white/20 group-hover:text-white transition-colors">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="ismo-h3 ismo-service-title text-[var(--color-primary)] mb-2.5">
                          {service.title}
                        </h3>
                        <p className="ismo-service-desc text-[15px] leading-[1.6em] text-[var(--color-text)] mb-6">
                          {service.summary}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[15px] font-bold text-[var(--color-accent)] group-hover:text-white transition-colors">
                          View Service Details
                        </span>
                        <span className="ismo-service-arrow !h-10 !w-10">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <ContactStripSection />
    </>
  );
}
