"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { InnerBanner } from "@/components/layout/InnerBanner";
import { PROJECT_SHOWCASE } from "@/data/content";
import { ALL_SERVICES } from "@/data/serviceDetails";
import { SITE_INFO } from "@/data/site";
import type { DivisionKey } from "@/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { Reveal } from "@/animations/motion";
import { DeepGuideSections } from "@/components/sections/DeepGuideSections";
import { PROJECTS_DEEP_GUIDE } from "@/data/guides/projectsGuide";
import { cn } from "@/lib/cn";

const FILTERS: Array<{ label: string; value: "all" | DivisionKey }> = [
  { label: "All Scopes", value: "all" },
  { label: "Gas Cookers, Hobs & Ovens", value: "appliances" },
  { label: "LPG Gas Systems", value: "lpg" },
  { label: "Fire Safety & AMC", value: "fire-safety" },
];

function findServiceSlug(title: string): string | undefined {
  return ALL_SERVICES.find(
    (s) => s.title.toLowerCase() === title.toLowerCase()
  )?.slug;
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<"all" | DivisionKey>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECT_SHOWCASE
      : PROJECT_SHOWCASE.filter((p) => p.division === filter);

  return (
    <>
      <InnerBanner
        title="Solutions & Representative Projects"
        breadcrumbLabel="Projects"
        subtitle="Detailed technical breakdown of how ISMO executes LPG gas connections, gas cookers, built-in hobs, ovens, central LPG tanks, and fire safety systems across Dubai and the UAE."
      />

      <section className="ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-10">
          {/* Header + Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-[660px]">
              <Eyebrow>UAE ENGINEERING SCOPES</Eyebrow>
              <h2 className="ismo-h2">
                {PROJECT_SHOWCASE.length} comprehensive deployment scopes across
                3 divisions
              </h2>
              <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                Each scope below outlines the typical site challenge, ISMO&apos;s
                engineering solution, exact included services, and commissioning
                deliverables.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {FILTERS.map((f) => {
                const count =
                  f.value === "all"
                    ? PROJECT_SHOWCASE.length
                    : PROJECT_SHOWCASE.filter((p) => p.division === f.value)
                        .length;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => setFilter(f.value)}
                    className={cn(
                      "rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors cursor-pointer",
                      filter === f.value
                        ? "bg-[var(--color-accent)] text-white"
                        : "bg-[var(--color-secondary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                    )}
                  >
                    {f.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Project Scope Cards */}
          <div className="flex flex-col gap-8">
            {visibleProjects.map((proj, idx) => (
              <Reveal key={proj.id} delay={0.05 * idx}>
                <article className="rounded-[var(--radius-section)] bg-white border border-[var(--color-divider-light)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Photo */}
                  <div className="lg:col-span-5 relative min-h-[280px] aspect-[16/10] lg:aspect-auto overflow-hidden ismo-glass-sheen">
                    <Image
                      src={proj.image}
                      alt={proj.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-[var(--color-primary)]/90 backdrop-blur-sm px-4 py-1.5 text-[13px] font-semibold text-white">
                      {proj.sector}
                    </span>
                  </div>

                  {/* Right Rich Engineering Breakdown */}
                  <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-5">
                      <div>
                        <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--color-accent)] mb-2">
                          <Building2 className="h-4 w-4" />
                          <span>{proj.propertyType}</span>
                        </div>
                        <h3 className="text-[24px] sm:text-[28px] font-bold leading-[1.2em] text-[var(--color-primary)] mb-2.5">
                          {proj.title}
                        </h3>
                        <p className="text-[16px] leading-[1.6em] text-[var(--color-text)]">
                          {proj.summary}
                        </p>
                      </div>

                      {/* Challenge & Solution Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-[16px] bg-[var(--color-bg-page)] p-4 border border-[var(--color-divider-light)]">
                          <div className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-[0.08em] text-[var(--color-primary)] mb-1.5">
                            <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                            <span>Site Challenge</span>
                          </div>
                          <p className="text-[14px] leading-[1.55em] text-[var(--color-text)]">
                            {proj.challenge}
                          </p>
                        </div>

                        <div className="rounded-[16px] bg-[var(--color-secondary)]/80 p-4 border border-[var(--color-divider-light)]">
                          <div className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-[0.08em] text-[var(--color-primary)] mb-1.5">
                            <Wrench className="h-4 w-4 text-[var(--color-accent)]" />
                            <span>ISMO Solution</span>
                          </div>
                          <p className="text-[14px] leading-[1.55em] text-[var(--color-primary)]/90">
                            {proj.solution}
                          </p>
                        </div>
                      </div>

                      {/* Included Services (linked to /services/[slug]) & Key Deliverables */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                        <div>
                          <h4 className="text-[15px] font-bold text-[var(--color-primary)] mb-2.5">
                            Included Services
                          </h4>
                          <ul className="space-y-2">
                            {proj.scope.map((line) => {
                              const slug = findServiceSlug(line);
                              return (
                                <li
                                  key={line}
                                  className="flex items-start gap-2 text-[14px] font-medium text-[var(--color-primary)]"
                                >
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-0.5" />
                                  {slug ? (
                                    <Link
                                      href={`/services/${slug}`}
                                      className="hover:text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-2 transition-colors"
                                    >
                                      {line}
                                    </Link>
                                  ) : (
                                    <span>{line}</span>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-[15px] font-bold text-[var(--color-primary)] mb-2.5">
                            Commissioning Deliverables
                          </h4>
                          <ul className="space-y-2">
                            {proj.deliverables.map((del) => (
                              <li
                                key={del}
                                className="flex items-start gap-2 text-[14px] text-[var(--color-text)]"
                              >
                                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-0.5" />
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="pt-4 border-t border-[var(--color-divider-light)] flex flex-wrap items-center gap-3">
                      <PillButton label="Request Similar Scope" href="/contact" />
                      <a
                        href={SITE_INFO.phoneHref}
                        className="inline-flex h-[50px] items-center gap-2 rounded-full bg-[var(--color-secondary)] px-5 text-[15px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
                      >
                        <Phone className="h-4 w-4 text-[var(--color-accent)]" />
                        <span>{SITE_INFO.phone}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DeepGuideSections guide={PROJECTS_DEEP_GUIDE} />
    </>
  );
}
