"use client";

import { useState } from "react";
import Image from "next/image";
import { PROCESS_STEPS } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageReveal, Reveal } from "@/animations/motion";
import { cn } from "@/lib/cn";

export function HowWeWorkSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px]">
      <div className="ismo-container flex flex-col gap-10 lg:gap-[60px]">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <Reveal>
              <Eyebrow>HOW WE WORK</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">
                Structured LPG &amp; fire protection execution from assessment
                to AMC
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:pl-10">
            <Reveal delay={0.12}>
              <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                Every residential, commercial kitchen, and industrial system
                follows our six-stage engineering workflow to ensure safe
                commissioning and dependable maintenance.
              </p>
            </Reveal>
          </div>
        </div>

        {/* 2-Column Body: Tall Photo Left / 6 Interactive Pill Step Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[40px] items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-8">
            <ImageReveal className="rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen shadow-sm">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/hero-lpg-engineer.jpg"
                  alt="ISMO LPG gas engineer inspecting twin-gauge pressure regulator manifold"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover object-top"
                />
              </div>
            </ImageReveal>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4 lg:gap-5">
            {PROCESS_STEPS.map((step, index) => {
              const isActive = activeIndex === index;
              return (
                <Reveal key={step.number} delay={0.05 * index}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={cn(
                      "w-full text-left rounded-[var(--radius-process)] px-6 py-5 sm:px-8 sm:py-6 flex items-start sm:items-center gap-5 sm:gap-7 transition-all duration-300 cursor-pointer",
                      isActive
                        ? "bg-[var(--color-accent)] text-white shadow-md"
                        : "bg-transparent hover:bg-white/60 text-[var(--color-primary)]"
                    )}
                  >
                    <span
                      className={cn(
                        "text-[36px] sm:text-[48px] font-semibold leading-[1.1em] shrink-0 transition-colors duration-300",
                        isActive ? "text-white" : "text-[var(--color-accent)]"
                      )}
                    >
                      {step.number}
                    </span>

                    <div>
                      <h3
                        className={cn(
                          "ismo-h3 mb-1.5 transition-colors duration-300",
                          isActive ? "text-white" : "text-[var(--color-primary)]"
                        )}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={cn(
                          "text-[15px] lg:text-[17px] leading-[1.55em] transition-colors duration-300",
                          isActive ? "text-white/95" : "text-[var(--color-text)]"
                        )}
                      >
                        {step.description}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
