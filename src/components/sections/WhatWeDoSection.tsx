"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Flame,
  Gauge,
  ShieldCheck,
  UtensilsCrossed,
  Wrench,
  ArrowRight,
} from "lucide-react";
import {
  FIRE_SAFETY_SERVICES,
  GAS_APPLIANCE_SERVICES,
  LPG_SERVICES,
} from "@/data/services";
import type { DivisionKey } from "@/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageReveal, Reveal } from "@/animations/motion";
import { cn } from "@/lib/cn";

const TABS: Array<{
  key: DivisionKey;
  label: string;
  href: string;
  subtitle: string;
}> = [
  {
    key: "lpg",
    label: "LPG Gas Services",
    href: "/lpg-solutions",
    subtitle: "Core central gas, storage tanks, manifolds & remote monitoring",
  },
  {
    key: "appliances",
    label: "Gas Appliances & Kitchens",
    href: "/gas-appliances",
    subtitle: "Gas cookers, built-in hobs, ovens & commercial kitchen lines",
  },
  {
    key: "fire-safety",
    label: "Fire Safety Services",
    href: "/fire-safety",
    subtitle: "Addressable alarms, hydrants, sprinklers, suppression & AMC",
  },
];

export function WhatWeDoSection() {
  const [activeTab, setActiveTab] = useState<DivisionKey>("lpg");

  const items =
    activeTab === "lpg"
      ? LPG_SERVICES
      : activeTab === "appliances"
        ? GAS_APPLIANCE_SERVICES
        : FIRE_SAFETY_SERVICES;

  const activeMeta = TABS.find((t) => t.key === activeTab)!;

  return (
    <section className="ismo-section px-[10px]">
      <div className="ismo-container flex flex-col gap-12 lg:gap-[60px]">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <Reveal>
              <Eyebrow>WHAT WE DO</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">
                Comprehensive LPG, kitchen gas &amp; fire safety portfolio
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:pl-10">
            <Reveal delay={0.12}>
              <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                Explore every service delivered across our three divisions—from
                central LPG storage tanks and built-in gas hobs to fire hydrants
                and system AMC.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Reference Top 50% / 25% / 25% Strip: Large Photo + Two #F4EED8 Highlight Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[30px] items-stretch">
          <div className="lg:col-span-6">
            <ImageReveal className="h-full rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen">
              <div className="relative h-full min-h-[300px] aspect-[16/10] w-full">
                <Image
                  src="/images/about-kitchen-overlap.jpg"
                  alt="Modern Dubai kitchen with built-in gas hob and built-in stainless oven"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal delay={0.08} className="h-full">
              <Link
                href="/gas-appliances"
                className="h-full rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <UtensilsCrossed
                  className="h-12 w-12 text-[var(--color-accent)] mb-6"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="ismo-h3 text-[var(--color-primary)] mb-2">
                    Gas Cookers, Hobs &amp; Ovens
                  </h3>
                  <p className="text-[16px] leading-[1.6em] text-[var(--color-text)]">
                    Safe LPG gas connections, built-in hobs, ovens, and
                    commercial kitchen pipelines engineered cleanly.
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal delay={0.14} className="h-full">
              <Link
                href="/fire-safety"
                className="h-full rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <ShieldCheck
                  className="h-12 w-12 text-[var(--color-accent)] mb-6"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="ismo-h3 text-[var(--color-primary)] mb-2">
                    Fire Alarm &amp; Firefighting
                  </h3>
                  <p className="text-[16px] leading-[1.6em] text-[var(--color-text)]">
                    Addressable alarms, smoke detectors, hydrants, sprinklers,
                    pumps, suppression, and annual AMC.
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Complete Service Directory (All divisions & every named service visible without hiding) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Reveal className="h-full">
            <div className="h-full rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-7 border border-[var(--color-divider-light)] flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-[var(--color-divider-light)]">
                <h3 className="ismo-h3 text-[var(--color-primary)]">
                  LPG Gas Connection, Cookers &amp; Ovens
                </h3>
                <UtensilsCrossed className="h-6 w-6 shrink-0 text-[var(--color-accent)]" />
              </div>
              <ul className="space-y-2.5 flex-1">
                {GAS_APPLIANCE_SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex items-start gap-2.5 text-[15px] font-medium text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-1" />
                      <span>{service.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/gas-appliances"
                className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-[var(--color-accent)] hover:text-[var(--color-primary)] transition-colors"
              >
                <span>View Kitchen Gas Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="h-full rounded-[var(--radius-card)] bg-white p-7 border border-[var(--color-divider-light)] flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-[var(--color-divider-light)]">
                <h3 className="ismo-h3 text-[var(--color-primary)]">
                  LPG Gas Systems &amp; Pipelines
                </h3>
                <Flame className="h-6 w-6 shrink-0 text-[var(--color-accent)]" />
              </div>
              <ul className="space-y-2.5 flex-1">
                {LPG_SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex items-start gap-2.5 text-[15px] font-medium text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-1" />
                      <span>{service.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/lpg-solutions"
                className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-[var(--color-accent)] hover:text-[var(--color-primary)] transition-colors"
              >
                <span>View LPG Engineering Scope</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="h-full">
            <div className="h-full rounded-[var(--radius-card)] bg-[var(--color-primary)] p-7 text-white flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-white/15">
                <h3 className="ismo-h3 text-white">
                  Fire Alarm &amp; Firefighting Services
                </h3>
                <ShieldCheck className="h-6 w-6 shrink-0 text-[var(--color-accent)]" />
              </div>
              <ul className="space-y-2.5 flex-1">
                {FIRE_SAFETY_SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex items-start gap-2.5 text-[15px] font-medium text-white/95 hover:text-[var(--color-accent)] transition-colors"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-1" />
                      <span>{service.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/fire-safety"
                className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-[var(--color-accent)] hover:text-white transition-colors"
              >
                <span>View Fire Safety Division</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Interactive Detailed View Tabs */}
        <Reveal delay={0.1}>
          <div className="rounded-[var(--radius-section)] bg-[var(--color-secondary)]/70 p-6 sm:p-9 border border-[var(--color-divider-light)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[var(--color-divider-light)]">
              <div className="flex flex-wrap gap-2.5">
                {TABS.map((tab) => {
                  const active = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={cn(
                        "rounded-full px-5 py-2.5 text-[15px] sm:text-[16px] font-semibold transition-all duration-300 cursor-pointer",
                        active
                          ? "bg-[var(--color-accent)] text-white shadow-sm"
                          : "bg-white text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <Link
                href={activeMeta.href}
                className="inline-flex items-center gap-2 text-[16px] font-bold text-[var(--color-accent)] hover:text-[var(--color-primary)] transition-colors"
              >
                <span>Open {activeMeta.label} Page</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-5 mb-6 text-[16px] text-[var(--color-text)]">
              {activeMeta.subtitle}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group rounded-[16px] bg-white p-5 border border-[var(--color-divider-light)] flex items-start gap-3 transition-all duration-300 hover:border-[var(--color-accent)] hover:-translate-y-0.5"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)] mt-0.5" />
                  <div>
                    <h3 className="text-[18px] font-semibold leading-[1.3em] text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors mb-1">
                      {service.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55em] text-[var(--color-text)] mb-2">
                      {service.summary}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--color-accent)]">
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Bottom 4-Column Hairline Strip (Reference exact: border-top 1px #220E011A, padding-top 60px) */}
        <div className="pt-10 lg:pt-[60px] border-t border-[var(--color-divider-light)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <Flame className="h-9 w-9 shrink-0 text-[var(--color-accent)]" strokeWidth={1.6} />
            <div>
              <span className="block text-[26px] lg:text-[30px] font-semibold leading-[1.2em] text-[var(--color-primary)]">
                LPG Central
              </span>
              <span className="text-[16px] text-[var(--color-text)]">
                Tanks, Manifolds &amp; Pipelines
              </span>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <UtensilsCrossed
              className="h-9 w-9 shrink-0 text-[var(--color-accent)]"
              strokeWidth={1.6}
            />
            <div>
              <span className="block text-[26px] lg:text-[30px] font-semibold leading-[1.2em] text-[var(--color-primary)]">
                Kitchen Gas
              </span>
              <span className="text-[16px] text-[var(--color-text)]">
                Cookers, Built-in Hobs &amp; Ovens
              </span>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Gauge className="h-9 w-9 shrink-0 text-[var(--color-accent)]" strokeWidth={1.6} />
            <div>
              <span className="block text-[26px] lg:text-[30px] font-semibold leading-[1.2em] text-[var(--color-primary)]">
                Telemetry
              </span>
              <span className="text-[16px] text-[var(--color-text)]">
                Level Sensors &amp; Auto Alarms
              </span>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Wrench className="h-9 w-9 shrink-0 text-[var(--color-accent)]" strokeWidth={1.6} />
            <div>
              <span className="block text-[26px] lg:text-[30px] font-semibold leading-[1.2em] text-[var(--color-primary)]">
                Fire AMC
              </span>
              <span className="text-[16px] text-[var(--color-text)]">
                Alarms, Sprinklers &amp; Hydrants
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
