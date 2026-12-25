"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { Reveal } from "@/animations/motion";
import { cn } from "@/lib/cn";

export interface GuideChapter {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface GuideTable {
  eyebrow: string;
  title: string;
  description: string;
  headers: string[];
  rows: string[][];
}

export interface GuideChecklist {
  eyebrow: string;
  title: string;
  description: string;
  groups: {
    title: string;
    items: string[];
  }[];
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface PageDeepGuide {
  chapters: GuideChapter[];
  table: GuideTable;
  checklist: GuideChecklist;
  faqs: GuideFaq[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaBody: string;
}

export function DeepGuideSections({ guide }: { guide: PageDeepGuide }) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      {/* Long-Form Engineering Chapters */}
      {guide.chapters.map((chapter, idx) => {
        const isSand = idx % 2 === 0;
        const isDark = idx === guide.chapters.length - 1 && guide.chapters.length >= 3;

        if (isDark) {
          return (
            <section
              key={chapter.title}
              className="ismo-rounded-band ismo-dark-surface ismo-dark-dots ismo-section px-[10px] my-6"
            >
              <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 flex flex-col gap-3">
                  <Reveal>
                    <Eyebrow>{chapter.eyebrow}</Eyebrow>
                  </Reveal>
                  <Reveal delay={0.06}>
                    <h2 className="ismo-h2 text-white">{chapter.title}</h2>
                  </Reveal>
                  {chapter.callout && (
                    <Reveal delay={0.12}>
                      <div className="mt-4 rounded-[20px] bg-white/[0.07] border border-white/15 p-6">
                        <div className="flex items-center gap-2 text-[15px] font-bold text-[var(--color-accent)] mb-2">
                          <ShieldCheck className="h-5 w-5" />
                          <span>{chapter.callout.title}</span>
                        </div>
                        <p className="text-[15px] leading-[1.6em] text-white/85">
                          {chapter.callout.body}
                        </p>
                      </div>
                    </Reveal>
                  )}
                </div>

                <div className="lg:col-span-7 flex flex-col gap-5">
                  {chapter.paragraphs.map((p, pIdx) => (
                    <Reveal key={pIdx} delay={0.05 * pIdx}>
                      <p className="text-[16px] lg:text-[17px] leading-[1.7em] text-white/85">
                        {p}
                      </p>
                    </Reveal>
                  ))}

                  {chapter.bullets && chapter.bullets.length > 0 && (
                    <Reveal delay={0.14}>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                        {chapter.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 rounded-[14px] bg-white/[0.06] border border-white/10 p-4 text-[15px] leading-[1.5em] text-white/90"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-1" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  )}
                </div>
              </div>
            </section>
          );
        }

        return (
          <section
            key={chapter.title}
            className={cn(
              isSand
                ? "ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px] my-6"
                : "ismo-section px-[10px]"
            )}
          >
            <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 flex flex-col gap-3">
                <Reveal>
                  <Eyebrow>{chapter.eyebrow}</Eyebrow>
                </Reveal>
                <Reveal delay={0.06}>
                  <h2 className="ismo-h2">{chapter.title}</h2>
                </Reveal>
                {chapter.callout && (
                  <Reveal delay={0.12}>
                    <div
                      className={cn(
                        "mt-4 rounded-[20px] p-6 border border-[var(--color-divider-light)]",
                        isSand ? "bg-white" : "bg-[var(--color-secondary)]"
                      )}
                    >
                      <div className="flex items-center gap-2 text-[15px] font-bold text-[var(--color-accent)] mb-2">
                        <BookOpen className="h-5 w-5" />
                        <span>{chapter.callout.title}</span>
                      </div>
                      <p className="text-[15px] leading-[1.6em] text-[var(--color-primary)]/90">
                        {chapter.callout.body}
                      </p>
                    </div>
                  </Reveal>
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col gap-5">
                {chapter.paragraphs.map((p, pIdx) => (
                  <Reveal key={pIdx} delay={0.05 * pIdx}>
                    <p className="text-[16px] lg:text-[17px] leading-[1.7em] text-[var(--color-text)]">
                      {p}
                    </p>
                  </Reveal>
                ))}

                {chapter.bullets && chapter.bullets.length > 0 && (
                  <Reveal delay={0.14}>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                      {chapter.bullets.map((b) => (
                        <li
                          key={b}
                          className={cn(
                            "flex items-start gap-2.5 rounded-[14px] p-4 border border-[var(--color-divider-light)] text-[15px] leading-[1.5em] text-[var(--color-primary)] font-medium",
                            isSand ? "bg-white" : "bg-[var(--color-secondary)]/70"
                          )}
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-1" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* Technical Comparison / Specification Matrix */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-8">
          <div className="max-w-[780px] flex flex-col gap-3">
            <Eyebrow>{guide.table.eyebrow}</Eyebrow>
            <h2 className="ismo-h2">{guide.table.title}</h2>
            <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
              {guide.table.description}
            </p>
          </div>

          <div className="overflow-x-auto rounded-[var(--radius-card)] border border-[var(--color-divider-light)] bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  {guide.table.headers.map((header) => (
                    <th
                      key={header}
                      className="px-6 py-4 text-[15px] font-semibold tracking-wide"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-divider-light)]">
                {guide.table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={rIdx % 2 === 1 ? "bg-[var(--color-bg-page)]/70" : "bg-white"}
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={cn(
                          "px-6 py-4 text-[15px] leading-[1.55em]",
                          cIdx === 0
                            ? "font-semibold text-[var(--color-primary)]"
                            : "text-[var(--color-text)]"
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Structured Field Checklist */}
      <section className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px] my-6">
        <div className="ismo-container flex flex-col gap-10">
          <div className="max-w-[780px] flex flex-col gap-3">
            <Eyebrow>{guide.checklist.eyebrow}</Eyebrow>
            <h2 className="ismo-h2">{guide.checklist.title}</h2>
            <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
              {guide.checklist.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guide.checklist.groups.map((grp, idx) => (
              <Reveal key={grp.title} delay={0.06 * idx} className="h-full">
                <div className="h-full rounded-[var(--radius-card)] bg-white p-7 border border-[var(--color-divider-light)] flex flex-col gap-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-[var(--color-divider-light)]">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-secondary)] text-[var(--color-accent)]">
                      {idx % 2 === 0 ? (
                        <ClipboardCheck className="h-5 w-5" />
                      ) : (
                        <Wrench className="h-5 w-5" />
                      )}
                    </span>
                    <h3 className="ismo-h3 text-[var(--color-primary)]">{grp.title}</h3>
                  </div>

                  <ul className="space-y-3">
                    {grp.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[15px] leading-[1.55em] text-[var(--color-text)]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deep FAQ Accordion */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Eyebrow>DETAILED FAQS</Eyebrow>
            <h2 className="ismo-h2">Technical answers for property owners &amp; facility managers</h2>
            <p className="text-[16px] leading-[1.65em] text-[var(--color-text)]">
              Practical guidance covering planning, installation safety, inspection readiness,
              and ongoing preventive servicing across Dubai and the UAE.
            </p>
            <div className="pt-2">
              <PillButton label="Ask Our Engineers" href="/contact" />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[var(--color-divider-light)] border-y border-[var(--color-divider-light)]">
            {guide.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <h3 className="text-[19px] lg:text-[21px] font-semibold leading-[1.3em] text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors">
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
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-[16px] leading-[1.68em] text-[var(--color-text)]">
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
      </section>

      {/* Closing CTA Banner */}
      <section className="pb-14 lg:pb-[80px] px-[10px]">
        <div className="ismo-container rounded-[var(--radius-section)] ismo-dark-surface ismo-dark-dots p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[680px] flex flex-col gap-3">
            <Eyebrow>{guide.ctaEyebrow}</Eyebrow>
            <h2 className="ismo-h2 text-white">{guide.ctaTitle}</h2>
            <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-white/85">
              {guide.ctaBody}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <PillButton label="Request Free Site Assessment" href="/contact" onDark />
          </div>
        </div>
      </section>
    </>
  );
}
