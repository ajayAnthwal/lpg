"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MessageSquareQuote } from "lucide-react";
import { TESTIMONIALS } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { Reveal } from "@/animations/motion";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="ismo-rounded-band ismo-dark-surface ismo-dark-dots ismo-section px-[10px]">
      <div className="ismo-container flex flex-col gap-10 lg:gap-[60px]">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[650px]">
            <Reveal>
              <Eyebrow>CLIENT FEEDBACK</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2 text-white">
                Verified project review space for UAE clients
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <PillButton label="View Projects" href="/projects" onDark />
          </Reveal>
        </div>

        {/* 66% / 34% Body Split matching reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Carousel Column (8 cols) */}
          <div className="lg:col-span-8">
            <div className="min-h-[210px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)] mb-5">
                    {current.divisionTag} &bull; Editable Placeholder
                  </span>

                  <blockquote className="text-[20px] lg:text-[22px] font-semibold leading-[1.6em] text-white mb-8 lg:mb-[50px]">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
                  <MessageSquareQuote className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[18px] font-semibold text-white leading-snug">
                    {current.author}
                  </p>
                  <p className="text-[15px] text-white/75">{current.role}</p>
                </div>
              </div>

              {/* Prev / Next 50x50px #FFFFFF1A circular arrows matching reference */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[var(--color-divider-dark)] text-white cursor-pointer transition-colors duration-300 hover:bg-[var(--color-accent)]"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[var(--color-divider-dark)] text-white cursor-pointer transition-colors duration-300 hover:bg-[var(--color-accent)]"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Summary Column (4 cols, padding-left matching reference) */}
          <div className="lg:col-span-4 lg:pl-12 xl:pl-20 flex flex-col gap-8 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0">
            <div>
              <p className="text-[42px] lg:text-[52px] font-semibold leading-[1.1em] tracking-[-0.02em] text-white mb-2">
                UAE / Dubai
              </p>
              <p className="text-[16px] leading-[1.6em] text-white/80">
                Dedicated regional field deployment for villas, commercial
                kitchens, and industrial sites.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10">
              <p className="text-[42px] lg:text-[52px] font-semibold leading-[1.1em] tracking-[-0.02em] text-[var(--color-accent)] mb-2">
                3 Divisions
              </p>
              <p className="text-[16px] leading-[1.6em] text-white/80">
                LPG Central Systems, Kitchen Appliances &amp; Fire Protection
                handled under transparent review placeholders until verified
                reviews are added.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
