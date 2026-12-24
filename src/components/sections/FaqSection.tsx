"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Phone } from "lucide-react";
import { FAQ_ITEMS } from "@/data/content";
import { SITE_INFO } from "@/data/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/animations/motion";
import { cn } from "@/lib/cn";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[1]?.id ?? FAQ_ITEMS[0].id);

  return (
    <section className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px]">
      <div className="ismo-container flex flex-col gap-10 lg:gap-[60px]">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[650px]">
            <Reveal>
              <Eyebrow>FAQS</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">
                Common questions about LPG &amp; fire safety services
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <PillButton label="Ask an Expert" href="/contact" />
          </Reveal>
        </div>

        {/* 2-Column Body: Left 3-Photo Collage + Phone Box / Right Single-Active Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[40px] items-start">
          {/* Left 3-Image Collage matching reference FAQ layout */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-5 items-start">
            <div className="flex flex-col gap-5">
              <ImageReveal className="rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen">
                <div className="relative aspect-square w-full">
                  <Image
                    src="/images/faq-smoke-detector.jpg"
                    alt="Ceiling optical smoke and heat detector installation"
                    fill
                    sizes="(max-width: 1024px) 48vw, 290px"
                    className="object-cover"
                  />
                </div>
              </ImageReveal>

              <ImageReveal delay={0.1} className="rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen">
                <div className="relative aspect-square w-full">
                  <Image
                    src="/images/faq-sprinkler-suppression.jpg"
                    alt="Automatic fire sprinkler network and clean-agent suppression equipment"
                    fill
                    sizes="(max-width: 1024px) 48vw, 290px"
                    className="object-cover"
                  />
                </div>
              </ImageReveal>
            </div>

            <div className="flex flex-col gap-5">
              <ImageReveal delay={0.15} className="rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/feature-fire-safety.jpg"
                    alt="Addressable fire alarm control panel and sprinkler riser piping"
                    fill
                    sizes="(max-width: 1024px) 48vw, 290px"
                    className="object-cover"
                  />
                </div>
              </ImageReveal>

              {/* Floating Phone Box directly beneath tall right collage image */}
              <a
                href={SITE_INFO.phoneHref}
                className="group flex items-center gap-4 pt-2"
              >
                <span className="inline-flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-colors duration-300 group-hover:bg-[var(--color-primary)]">
                  <Phone className="h-6 w-6" />
                </span>
                <div>
                  <span className="block text-[16px] text-[var(--color-text)] leading-snug">
                    Have any Question ?
                  </span>
                  <span className="block text-[20px] font-bold text-[var(--color-primary)] leading-tight">
                    {SITE_INFO.phone}
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Interactive Single-Active Accordion */}
          <div className="lg:col-span-6 divide-y divide-[var(--color-divider-light)] border-b border-[var(--color-divider-light)]">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-5 first:pt-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : faq.id)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <h3 className="text-[20px] lg:text-[22px] font-semibold leading-[1.3em] text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                      {idx + 1}. {faq.question}
                    </h3>
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-transform duration-300",
                        isOpen && "rotate-180 bg-[var(--color-primary)]"
                      )}
                      aria-hidden="true"
                    >
                      <ArrowDown className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pb-1 text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
